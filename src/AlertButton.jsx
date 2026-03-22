function AlertButton({ message, children }) {
  const handleClick = () => {
    // This triggers the browser's native alert dialog
    alert(message);
  };

  return (
    <button onClick={handleClick}>
      {children}
    </button>
  );
}
//1 prop for the data and 1 prop for the children
export default AlertButton;