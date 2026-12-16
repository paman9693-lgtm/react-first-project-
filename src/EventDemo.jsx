const EventDemo = () => {
  const display = (e) => {
    console.log("hi i am " + "from bhopal " + "event :" + e.type);
    alert(`Hello - ${e.type}`);

    const nm = e.target.name;
    const val = e.target.value;
    console.log("Name :" + nm + " value :" + val);
  };

  return (
    <>
      <h1>Welcome !!!</h1>
      <input
        type="text"
        name="city"
        onChange={display}
        placeholder="Enter city"
      />
    </>
  );
};

export default EventDemo;
