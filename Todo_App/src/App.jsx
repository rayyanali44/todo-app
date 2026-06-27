import { useState, useEffect } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import Navbar from './components/Navbar'
import { v4 as uuidv4 } from 'uuid';
import { FaEdit } from "react-icons/fa";
import { MdDelete } from "react-icons/md";

function App() {
  const [todo, setTodo] = useState("")
  const [todos, setTodos] = useState(() => {
    const data = localStorage.getItem("todos")
    return data ? JSON.parse(data) : []
  })

  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos))
  }, [todos])

  const handleChange = (e) => {
    setTodo(e.target.value)
  }

  const handleCheck = (e) => {
    const id = e.target.name
    let index = todos.findIndex(item => {
      return item.id === id
    })
    let Todos = [...todos]
    Todos[index].isCompleted = !Todos[index].isCompleted
    setTodos(Todos)
  }

  const handleAdd = () => {
    if(todo.trim() === ""){
      alert("You cannot add an empty todo hehe")
      return
    }
    setTodos([...todos, { id: uuidv4(), todo, isCompleted: false }])
    setTodo("")
  }
  const handleEdit = (e) => {
    const id = e.target.name
    let t = todos.filter(item => {
      return item.id === id
    })
    setTodo(t[0].todo)
    let Todos = todos.filter(item => {
      return item.id !== id
    })
    setTodos(Todos)
  }
  const handleDelete = (e) => {
    let choice = confirm("Are you sure you want to delete?")
    if (choice) {

      const id = e.target.name

      let Todos = todos.filter(item => {
        return item.id !== id
      })
      setTodos(Todos)
    }
  }

  return (
    <>
      <Navbar />
      <div className="container p-5 m-3 flex flex-col items-center gap-3  rounded-2xl bg-slate-500 text-white mx-auto min-h-[80vh]">
        <h1 className='text-lg font-bold'>Add a Todo</h1>
        <div className="addtodo flex gap-10">
          <input onChange={handleChange} className='bg-white w-60 sm:w-75 md:w-150 rounded-md text-black p-1' type="text" value={todo} />
          <button onClick={handleAdd} className='bg-purple-600 px-2 py-1 text-lg font-bold rounded-md cursor-pointer'>Save</button>
        </div>
        <div className="todos flex flex-col items-center gap-5 md:gap-2 mt-5">
          <h1 className='text-lg font-bold'>Your Todos</h1>
          {todos.map(item => {
            return <div className="todo flex gap-10 items-center">
              <input onChange={handleCheck} type="checkbox" name={item.id} checked={item.isCompleted} />
              <div className={`w-40 sm:w-xs md:w-sm ${item.isCompleted ? "line-through" : ""}`}>{item.todo}</div>
              <div className="buttons flex gap-2 max-h-[5vh]">
                <button onClick={handleEdit} name={item.id} className='bg-purple-600 px-2 py-1 text-sm font-bold rounded-md cursor-pointer flex items-center gap-1'><FaEdit/>Edit</button>
                <button onClick={handleDelete} name={item.id} className='bg-purple-600 px-2 py-1 text-sm font-bold rounded-md cursor-pointer flex items-center gap-1'><MdDelete/>Delete</button>
              </div>
            </div>
          })}
        </div>
      </div>
    </>
  )
}

export default App
