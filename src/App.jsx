import { useEffect, useState } from 'react';
import Button from './components/Button';
import Header from './components/Header';
import Footer from './components/Footer';
import InputBox from './components/InputBox';
import AttendanceTable from './components/AttendanceTable';
import Alert from './components/Alert';

import './App.css';

function App() {
  const [alertMsg, setAlertMsg] = useState('');
  const [subjectList, setSubjectList] = useState(() => {
    return JSON.parse(localStorage.getItem('subjectList')) || [];
  });
  const [editMode, setEditMode] = useState(false);
  const [editingSubject, setEditingSubject] = useState(null);
  const [formInput, setFormInput] = useState({
    subjectName: '',
    classesTaken: '',
    sessionsHeld: '',
  });

  useEffect(() => {
    localStorage.setItem('subjectList', JSON.stringify(subjectList));
  }, [subjectList]);

  const updateFormValues = (e) => {
    setFormInput({
      ...formInput,
      [e.target.name]: e.target.value,
    });
  };

  const showAlert = (msg) => {
    setAlertMsg(msg);
    setTimeout(() => {
      setAlertMsg('');
    }, 2000);
  };

  const clearInputFields = () => {
    setFormInput({
      subjectName: '',
      classesTaken: '',
      sessionsHeld: '',
    });
    setEditMode(false);
    setEditingSubject(null);
  };

  const addSubject = () => {
    const { subjectName, classesTaken, sessionsHeld } = formInput;

    if (!subjectName || !classesTaken || !sessionsHeld) {
      return showAlert('All values are required!!!');
    }

    if (parseInt(classesTaken) > parseInt(sessionsHeld)) {
      return showAlert(
        'Number of classes taken must be lesser than number of sessions held'
      );
    }

    if (subjectList.some((subject) => subject.subjectName === subjectName)) {
      return showAlert('This subject is already added. Try changing name.');
    }

    setSubjectList([...subjectList, formInput]);
    clearInputFields();
  };

  const editSubject = (subjectName) => {
    setEditMode(true);
    const subjectToEdit = subjectList.find(
      (subject) => subject.subjectName === subjectName
    );

    if (subjectToEdit) {
      setEditingSubject(subjectName);
      setFormInput({
        subjectName: subjectToEdit.subjectName,
        classesTaken: subjectToEdit.classesTaken,
        sessionsHeld: subjectToEdit.sessionsHeld,
      });
    }
  };

  const updateSubject = () => {
    if (
      !formInput.subjectName ||
      !formInput.classesTaken ||
      !formInput.sessionsHeld
    ) {
      return showAlert('All values are required!!!');
    }

    if (parseInt(formInput.classesTaken) > parseInt(formInput.sessionsHeld)) {
      return showAlert(
        'Number of classes taken must be lesser than number of sessions held'
      );
    }

    const updatedSubjectList = subjectList.map((subject) =>
      subject.subjectName === editingSubject
        ? { ...subject, ...formInput }
        : subject
    );

    setSubjectList(updatedSubjectList);
    clearInputFields();
  };

  const removeSubject = (subjectName) => {
    const updatedSubjectList = subjectList.filter(
      (subject) => subject.subjectName !== subjectName
    );
    setSubjectList(updatedSubjectList);
  };

  return (
    <div className='bg-gray-900 min-h-screen flex flex-col items-center justify-center text-white p-4'>
      <div className='w-full max-w-sm mx-auto'>
        {alertMsg !== '' && <Alert msg={alertMsg} />}
        <div className='bg-gray-800 rounded-lg shadow-xl p-6'>
          <Header />

          <div className='space-y-4'>
            <InputBox
              inputLabel='Enter Subject Name'
              inputName='subjectName'
              inputPlaceholder='Subject Name'
              inputValue={formInput.subjectName}
              onChangeHandler={updateFormValues}
            />
            <InputBox
              inputLabel='Enter Number of Classes Taken'
              inputName='classesTaken'
              inputType='number'
              inputPlaceholder='Classes Taken'
              inputValue={formInput.classesTaken}
              onChangeHandler={updateFormValues}
            />
            <InputBox
              inputLabel='Enter Number of Sessions Held'
              inputName='sessionsHeld'
              inputType='number'
              inputPlaceholder='Sessions Held'
              inputValue={formInput.sessionsHeld}
              onChangeHandler={updateFormValues}
            />

            {editMode ? (
              <Button text='Update Subject' onClickHandler={updateSubject} />
            ) : (
              <Button text='Add Subject' onClickHandler={addSubject} />
            )}
          </div>

          {subjectList.length > 0 && (
            <AttendanceTable
              subjectList={subjectList}
              editSubject={editSubject}
              removeSubject={removeSubject}
            />
          )}
        </div>
      </div>

      <Footer />
    </div>
  );
}

export default App;
