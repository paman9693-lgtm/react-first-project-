const App = () => {
  const display = (nm, e) => {
    console.log("Hi i am " + nm + " from Bhopal" + " Event : " + e.type);
  };

  return (
    <>
      <h1>Welcome !!!</h1>
      <button onClick={(e) => { display("Nida", e); }}>Click here!</button>
    </>
  );
};

export default App;