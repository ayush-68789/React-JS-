import { useState } from "react";

const App = () => {

  const [res , setRes] = useState([]) ; 
  const getData = async () => {
    let response = await fetch("https://picsum.photos/v2/list"); 
    let data = await response.json() ;
    setRes(data) ;  
  }

// const App = () => {

//   const getData = async () => {
//     let response = await fetch("https://jsonplaceholder.typicode.com/todos/1");
//     // console.log(response); //  Response {type: 'cors', url: 'https://jsonplaceholder.typicode.com/todos/1', redirected: false, status: 200, ok: true, …}
//     // console.log(response.json()); // Promise {<pending>}   we should also wait as it is asynchronous
//     let data = await response.json(); // {userId: 1, id: 1, title: 'delectus aut autem', completed: false}
//     console.log(data);
//   }

  return (
    <div>
      <button onClick={getData}>Get Data</button>
      {res.map((elem, idx) => {
        return <div className="display">{idx+1} Hello, {elem.author}</div>
      })}
    </div>
  )
}
export default App ;