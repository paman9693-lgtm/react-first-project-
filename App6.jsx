const App = () => {
  const display = (e) => {
    const nm = e.target.name;
    const val = e.target.value;
    console.log("Name : " + nm + " Value : " + val);
  };

  return (
    <>
      <h1>Welcome !!!</h1>
      <button name="mybtn1" value="btnval1" onClick={display}>
        Click here!
      </button>
    </>
  );
};

export default App;