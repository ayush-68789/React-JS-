const App = () => {
  // localStorage.setItem('user' ,'Ayush') ; // sets local storage which can never be destroyed
  // const user = localStorage.getItem('user') ;
  // console.log(user) ;
  // localStorage.removeItem('user') ;
  // localStorage.clear() ;

  const user = {
    name: "Ayush",
    age: 18,
    year: 3,
  };

  localStorage.setItem("user", user); // this does not sets the key value as localstorage expects only string values so e will use Json.stringify
  localStorage.setItem("user", JSON.stringify(user)); // this will work

  let getUser = localStorage.getItem("user");
  // console.log(getUser); // {"name":"Ayush","age":18,"year":3}
  getUser = JSON.parse(localStorage.getItem("user"));
  console.log(getUser); 
  // {name: 'Ayush', age: 18, year: 3}
  // age: 18
  // name: "Ayush"
  // year: 3
  // [[Prototype]]: Object   // gives object so use JSON.parse

  return <div>App</div>;
};

export default App;