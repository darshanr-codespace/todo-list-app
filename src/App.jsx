import Header from "./components/Header.jsx";
import Tabs from "./components/Tabs.jsx";
import TodoList from "./components/TodoList.jsx";
import TodoInput from "./components/TodoInput.jsx";
import { useState ,useEffect} from "react";

function App() {
  
  const [todos,setTodos] = useState([])
  const [selectedTab,setSelectedTab] = useState('All')


  function handleTodosInput(newTodo){
     setTodos([...todos,{input:newTodo,completed:false}])
     handleSaveData([...todos,{input:newTodo,completed:false}])
  }
  
  function handleDelete(index){
      setTodos([...todos.filter((_todo,todoIndex)=>index!==todoIndex)])
      handleSaveData([...todos.filter((_todo,todoIndex)=>index!==todoIndex)])
  }

  function handleCompleted(index){
     let todo = todos[index]
     todo.completed = true

     let otherTodos = todos.filter((_todo,todoIndex)=>index!==todoIndex)
     setTodos([...otherTodos,todo])
    handleSaveData([...otherTodos,todo])
  }

  function handleSelectTab(tab){
    setSelectedTab(tab)
  }


  useEffect(()=>{
    if(!localStorage || !localStorage.getItem('todos')) return
    let data = JSON.parse(localStorage.getItem('todos'))
    setTodos(data.todos)  
  },[])


  function handleSaveData(currentTodos){
    if(!localStorage)      return
    localStorage.setItem('todos',JSON.stringify({todos:currentTodos}))
  }

  return (
    <>
      <Header todos={todos} />
      <Tabs todos={todos} setTab={handleSelectTab} activeTab={selectedTab}/>
      <TodoList todos={todos} onDelete={handleDelete} activeTab={selectedTab}  setCompleted={handleCompleted} setDelete={handleDelete}/>
      <TodoInput handleInput={handleTodosInput} />
    </>
  );
}

export default App;
