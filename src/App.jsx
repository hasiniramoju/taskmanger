import { useState, useEffect } from 'react'
import './App.css';
import TaskItem from './Components/TaskItem';

function App() {

  
  const [newTask, setNewTask] = useState("");

  const [myTasks, setMyTasks] = useState(["Sleeping"]);

  const [completedTasks, setCompletedTasks] = useState(["Eating"]);

  useEffect(() => {
    document.title = `You have ${myTasks.length} pending task(s)`;
  }, [myTasks]);

  function handleInput(e) {
    setNewTask(e.target.value);
  }

  function addTask() {
    if (newTask.trim() === "") return; 
    setMyTasks(prev => [...prev, newTask]);
    setNewTask("");
  }

  function deleteTask(index) {
    let updatedTasks = myTasks.filter((task, i) => i !== index);
    setMyTasks(updatedTasks);
  }

  function completeTask(index) {
    let taskToComplete = myTasks[index];
    let updatedTasks = myTasks.filter((task, i) => i !== index);
    setMyTasks(updatedTasks);
    setCompletedTasks(prev => [...prev, taskToComplete]);
  }

  function deleteCompletedTask(index) {
    let updatedCompleted = completedTasks.filter((task, i) => i !== index);
    setCompletedTasks(updatedCompleted);
  }

  return (
    <div className='main-body d-flex justify-content-center align-items-center'>
      <div className='todo-list-main-div'>
        <h1 className='text-center'>My Task Manager</h1>

        <div className='todo-task-input-div'>
          <div className="form-floating w-75">
            <input
              type="text"
              className="form-control"
              id="floatingInput"
              placeholder="New task"
              onChange={handleInput}
              value={newTask}
            />
            <label htmlFor="floatingInput">Add task</label>
          </div>
          <button className='btn btn-primary' id='add-button' onClick={addTask}>+</button>
        </div>

        <h3 className='text-center'>Pending Tasks</h3>

        {myTasks.length === 0 ? (
          <p className='text-center'>No pending tasks </p>
        ) : (
          <ul className='tasks-list'>
            {myTasks.map((task, index) =>
              <TaskItem
                taskName={task}
                key={index}
                onComplete={() => completeTask(index)}
                onDelete={() => deleteTask(index)}
                showComplete={true}
                showDelete={true}
              />
            )}
          </ul>
        )}

        <hr />
        <h3 className='text-center'>Completed Tasks</h3>

        {completedTasks.length === 0 ? (
          <p className='text-center'>Nothing completed yet</p>
        ) : (
          <ul className='tasks-list'>
            {completedTasks.map((task, index) =>
              <TaskItem
                taskName={task}
                key={index}
                onDelete={() => deleteCompletedTask(index)}
                showComplete={false}
                showDelete={true}
              />
            )}
          </ul>
        )}
      </div>
    </div>
  )
}

export default App
