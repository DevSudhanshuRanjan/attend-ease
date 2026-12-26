import Button from './Button';
import generatePDF from '../utils/generatePDF';
import SubjectRow from './SubjectRow';

const AttendanceTable = ({ subjectList, editSubject, removeSubject }) => {
  return (
    <>
      <div className='mt-6'>
        <table className='w-full border-collapse border border-gray-600 mt-4'>
          <thead className='bg-gray-700'>
            <tr>
              <th className='border border-gray-600 px-4 py-2'>Subject</th>
              <th className='border border-gray-600 px-4 py-2'>
                Classes Taken
              </th>
              <th className='border border-gray-600 px-4 py-2'>
                Sessions Held
              </th>
            </tr>
          </thead>
          <tbody className='text-center'>
            {subjectList.map((subject) => (
              <SubjectRow
                key={subject.subjectName}
                subject={subject}
                editSubject={editSubject}
                removeSubject={removeSubject}
              />
            ))}
          </tbody>
        </table>
      </div>
      <Button
        text='Generate PDF'
        type='secondary'
        onClickHandler={() => generatePDF(subjectList)}
      />
    </>
  );
};

export default AttendanceTable;
