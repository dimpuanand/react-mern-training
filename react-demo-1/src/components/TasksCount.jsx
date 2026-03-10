import React from 'react'

function TasksCount({tasks}) {
    console.log(tasks)
    return (
    <div className='text-4xl text-amber-400'>
        <h3 className='text-center'>Tasks count</h3>
        <p>{tasks.length}</p>
    </div>
    )
}

export default TasksCount;
