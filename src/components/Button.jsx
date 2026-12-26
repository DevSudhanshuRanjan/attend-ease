const Button = ({ text, type = 'primary', onClickHandler }) => {
  const getButtonClasses = () => {
    if (type === 'primary') {
      return 'bg-blue-600 hover:bg-blue-700';
    }
    return 'bg-green-600 hover:bg-green-700';
  };

  return (
    <button
      className={`w-full mt-4 ${getButtonClasses()} text-white font-bold py-2 rounded-md`}
      onClick={onClickHandler}
    >
      {text}
    </button>
  );
};

export default Button;
