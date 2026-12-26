const Alert = ({ msg }) => {
  return (
    <>
      <div
        className='mb-2 bg-orange-100 border-l-4 border-orange-500 text-orange-700 p-4'
        role='alert'
      >
        {/* <p className='font-bold'>{alertHeading}</p> */}
        <p>{msg}</p>
      </div>
    </>
  );
};

export default Alert;
