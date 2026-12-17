const App = () => {
  const display = () => {
    alert("Welcome to My Event!");
  };

  return (
    <>
      <h1>Welcome !!!</h1>
      <button onClick={display}>Click here!</button>
    </>
  );
};

export default App;