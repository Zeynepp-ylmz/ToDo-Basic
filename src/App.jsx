import { useState } from 'react'
import './App.css'
import TodoCreate from './components/TodoCreate'
import Todolist from './components/Todolist'

function App() {
  const [todos, setTodos] = useState([]);

  const createTodo = (newTodo) => {
    setTodos([...todos, newTodo]);

  }
  const removeTodo = (todoId) => {
    setTodos([...todos.filter((todo) => todo.id !== todoId)])
  }

  const updateTodo = (newtodo) => {
    const updateTodos = todos.map((todo) => {
      if (todo.id !== newtodo.id) {
        return todo
      }
      return newtodo
    })
    setTodos([...updateTodos]);

  }


  return (
    <div className='app'>
      <div className='container'>
        <TodoCreate onCreateTodo={createTodo} />
        <Todolist todos={todos} onremoveTodo={removeTodo} updateTodo1={updateTodo} />
      </div>



    </div>
  )
}

export default App
