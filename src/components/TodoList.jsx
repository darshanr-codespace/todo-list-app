import TodoCard from "./TodoCard.jsx";
import "./components.css";

function TodoList(props) {

  const filteredTodos = props.activeTab ==='All' ? 
                              props.todos : 
                        props.activeTab === 'Completed' ?
                                props.todos.filter(todo=>todo.completed) 
                                : props.todos.filter(todo=>!todo.completed)
                        
  return (
    <div className="flex flex-col todo-list ">
      {filteredTodos.map((todo, todoIndex) => {
        return (
          <TodoCard key={todoIndex} todo={todo} onDelete={props.onDelete} setCompleted={props.setCompleted} setDelete={props.setDelete} taskNumber={todoIndex+1}/>
        );
      })}
    </div>
  );
}

export default TodoList;
