const App = () => {
  const display = (e) => {
    const nm = e.target.name;
    const val = e.target.value;
    console.log("Name : " + nm + " Value : " + val);
  };

  return (
    <>
      <h1>Welcome !!!</h1>
      <input type="text" name="city" onChange={display} />
    </>
  );
};

export default App;