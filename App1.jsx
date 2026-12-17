const App = () => {
  const student = [
    {
      rollno: 121,
      name: "raju",
      city: "Bhopal",
    },
    {
      rollno: 122,
      name: "sanju",
      city: "Indore",
    },
    {
      rollno: 123,
      name: "rohan",
      city: "Satna",
    },
    {
      rollno: 124,
      name: "Mohnosh",
      city: "Jabalpur",
    },
    {
      rollno: 125,
      name: "Chatur",
      city: "Rewa",
    },
    {
      rollno: 126,
      name: "Neeraj",
      city: "Bhopal", // update city if needed
    },
  ];

  const ans = student.map((stu) => (
    <tr key={stu.rollno}>
      <td>{stu.rollno}</td>
      <td>{stu.name}</td>
      <td>{stu.city}</td>
    </tr>
  ));

  return (
    <>
      <h1 style={{ textAlign: "center" }}>Welcome To My App</h1>
      <table
        border="1"
        style={{
          margin: "0 auto",
          width: "700px",
          backgroundColor: "pink",
          borderCollapse: "collapse",
        }}
      >
        <thead>
          <tr style={{ backgroundColor: "orange" }}>
            <th>Rollno</th>
            <th>Name</th>
            <th>City</th>
          </tr>
        </thead>
        <tbody>{ans}</tbody>
      </table>
    </>
  );
};

export default App;