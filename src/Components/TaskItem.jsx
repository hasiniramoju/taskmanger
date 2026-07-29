import React from "react";

function TaskItem({ taskName, onComplete, onDelete, showComplete, showDelete }) {
    return (
        <li className='task d-flex justify-content-between'>
            <b>{taskName}</b>

            <div className='task-buttons w-50 mr-5 d-flex justify-content-end'>
            
                {showComplete &&
                    <button className='btn btn-sm btn-success' onClick={onComplete}>Complete</button>
                }
                {showDelete &&
                    <button className='btn btn-sm btn-danger' onClick={onDelete}>Delete</button>
                }
            </div>
        </li>
    )
}

export default TaskItem;
