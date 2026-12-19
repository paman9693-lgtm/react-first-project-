import { useEffect, useState } from "react";
import axios from "axios";

const App = () => {
  const [mydata, setMydata] = useState([]);

  const loaddata = async () => {
    const response = await axios.get(
      "https://jsonplaceholder.typicode.com/posts",
    );
    setMydata(response.data);
  };

  useEffect(() => {
    loaddata();
  }, []);

  const ans = mydata.map((index) => (
    <tr key={index.id}>
      <td>{index.userId}</td>
      <td>{index.id}</td>
      <td>{index.title}</td>
      <td>{index.body}</td>
    </tr>
  ));

  return (
    <>
      <h1>Welcome To My App</h1>
      <hr size="4" color="red" />
      <table align="center" width="900" bgcolor="pink">
        <thead>
          <tr bgcolor="orange">
            <th>User ID</th>
            <th>ID</th>
            <th>Title</th>
            <th>Body</th>
          </tr>
        </thead>
        <tbody>{ans}</tbody>
      </table>
    </>
  );
};

export default App;