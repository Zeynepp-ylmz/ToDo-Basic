import React from 'react'
import Todo from './Todo'

function Todolist({ todos, onremoveTodo, updateTodo1 }) {
    return (
        <div style={{
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center'
        }}>
            {
                todos && todos.map((todo) => (
                    <Todo key={todo.id} todo={todo} oonremoveTodo={onremoveTodo} updateTodo2={updateTodo1} />

                ))

            }


        </div>
    )
}

export default Todolist