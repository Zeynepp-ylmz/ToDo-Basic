import React, { useState } from 'react'
import '../App.css'
import { IoIosRemoveCircleOutline } from "react-icons/io";
import { GoPencil } from "react-icons/go";
import { FaCheck } from "react-icons/fa";

function Todo({ todo, oonremoveTodo, updateTodo2 }) {
    const { id, content } = todo;
    const [design, SetDesign] = useState(false)
    const [newContent, SetNewContent] = useState(content)

    const removeTodo = () => {
        oonremoveTodo(id);
    }

    const updateTodo = () => {
        const request = {
            id: id,
            content: newContent
        }
        updateTodo2(request)
        SetDesign(false)

    }

    return (
        <div className='todo'>
            <div >
                {
                    design ? <input
                        value={newContent} onChange={(e) => SetNewContent(e.target.value)} className='text' type='text'
                        style={{ width: "380px" }} />
                        : content
                }
            </div>
            <div style={{
                fontSize: "25px",
                display: "flex",
                gap: "10px",
                cursor: "pointer"
            }}>
                <IoIosRemoveCircleOutline onClick={removeTodo} />
                {
                    design ? <FaCheck onClick={updateTodo} /> : <GoPencil onClick={() => SetDesign(true)} />
                }


            </div>

        </div >
    )
}

export default Todo




