import { useState, useEffect } from "react";
const App=()=>{
  const [count, setCount] = useState(0);
  useEffect(()=>{
    setTimeout(()=>{
      setCount(count+1)
    }, 5000);
  
  }, [])

  return(
    <>
      <h1>my Count : {count}</h1>
    </>
  )
  
}
export default App;