import './components.css'

function TodoCard(props) {
  const {input} = props.todo

  return (
    <div className='p-5 bg-teal-600 rounded-md border-2 border-teal-800 todo-card'>
       {
        input
       }
       <div className='mt-4'>
          <button className='bg-teal-900 px-4 py-2 rounded mr-2 border-2 border-teal-500 done-btn' onClick={()=>{

            props.setCompleted(props.taskNumber-1)
            
          }}>Done</button>
          <button className='bg-teal-200 px-4 py-2 rounded mr-2 delete-btn border-2 ' onClick={()=>{
            
            props.setDelete(props.taskNumber-1)
            
          }}>Delete</button>
       </div>
    </div>
  )
}

export default TodoCard
