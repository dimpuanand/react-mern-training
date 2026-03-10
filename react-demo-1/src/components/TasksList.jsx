import React from 'react'

function TasksList({tasks}) {
    //if(tasks.length==0)
    return (
    <div>
        <h3 className='text-4xl text-amber-400'>List of Tasks </h3>
        {
           tasks.length
        }
    </div>
    )
}

export default TasksList