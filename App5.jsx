const App = () => {
  const display = (e) => {
    alert(`Hello - ${e.type}`);
  };

  return (
    <>
      <h1>Welcome !!!</h1>
      <button onClick={display}>Click here!</button>
    </>
  );
};

export default App;