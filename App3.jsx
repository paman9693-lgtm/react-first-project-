const App =()=>{
  const myName=(fnm)=>{
    alert(`Hi i am ${fnm} from Bhopal`)
  }
  return(
    <>
      <h1>Welcome !!!</h1>
      <button onClick={ ()=>{myName("Nida")} }>Click here!</button>
    </>
  )
}
export default App;