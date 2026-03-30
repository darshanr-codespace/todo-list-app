

function Header(props) {

  let todosLength = props.todos.length
  let taskOrTasks = todosLength===1?'task':'tasks'

  return (
    <header>
      <h1 className='text-4xl mt-10'>You have {props.todos.length} open {taskOrTasks}.</h1>
    </header>
  )
}

export default Header
