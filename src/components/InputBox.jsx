const InputBox = ({
  inputLabel,
  inputName,
  inputType = 'text',
  inputPlaceholder,
  inputValue,
  onChangeHandler,
}) => {
  return (
    <div>
      <label className='block text-sm font-medium'>{inputLabel}</label>
      <input
        className='w-full p-2 mt-1 rounded-md bg-gray-700 text-white border border-gray-600 focus:ring-2 focus:ring-blue-500 outline-none'
        name={inputName}
        type={inputType}
        placeholder={inputPlaceholder}
        value={inputValue}
        onChange={onChangeHandler}
      />
    </div>
  );
};

export default InputBox;
