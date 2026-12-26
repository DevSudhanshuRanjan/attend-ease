const SubjectRow = ({ subject, editSubject, removeSubject }) => {
  const { subjectName, classesTaken, sessionsHeld } = subject;

  return (
    <tr key={subjectName}>
      <td>{subjectName}</td>
      <td>{classesTaken}</td>
      <td>{sessionsHeld}</td>
      <div className='mt-3 flex justify-center items-center space-x-2'>
        <button
          onClick={(e) => editSubject(subjectName)}
          className='rounded hover:bg-gray-300'
        >
          <i className='ri-edit-line'></i>
        </button>
        <button
          onClick={(e) => removeSubject(subjectName)}
          className='hover:bg-red-300'
        >
          <i className='ri-close-line'></i>
        </button>
      </div>
    </tr>
  );
};

export default SubjectRow;
