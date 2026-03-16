import React, { useState } from 'react';
import '../App.css'

function TodoCreate({ onCreateTodo }) {

    const [newTodo, setNewTodo] = useState('');

    const clearİnput = () => {
        setNewTodo('');
    }

    const createTodo = () => {
        if (!newTodo) return;

        const request = {
            id: Math.floor(Math.random() * 444444444),
            content: newTodo
        }

        onCreateTodo(request)
        clearİnput();
    }


    return (
        <div className='main'>
            <div className='todo-create'>
                <input
                    value={newTodo}
                    onChange={(e) => setNewTodo(e.target.value)}
                    className='text' type='text' placeholder='Add a new task.' />
                <button onClick={createTodo} className='button'>Add</button>
            </div>
        </div>


    )
}

export default TodoCreate