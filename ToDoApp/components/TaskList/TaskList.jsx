import TaskItem from '../TaskItem/TaskItem';
import './TaskList.css';

function TaskList({ tasks, onUpdateStatus, onDeleteTask, filter }) {
  if (tasks.length === 0) {
    return (
      <div className="task-list-container empty">
        <div className="empty-state">
          <div className="empty-icon">
            {filter === 'Completed' ? '🎉' : 
             filter === 'Cancelled' ? '📝' : '📋'}
          </div>
          <h3 className="empty-title">
            {filter === 'All' ? 'No tasks yet' :
             filter === 'Completed' ? 'No completed tasks' :
             filter === 'Pending' ? 'No pending tasks' :
             'No cancelled tasks'}
          </h3>
          <p className="empty-message">
            {filter === 'All' ? 'Add your first task above!' :
             filter === 'Completed' ? 'Complete some tasks to see them here' :
             filter === 'Pending' ? 'All tasks are done or cancelled!' :
             'No tasks have been cancelled'}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="task-list-container">
      <div className="task-count">
        <span className="count-number">{tasks.length}</span>
        <span className="count-text">
          {tasks.length === 1 ? 'task' : 'tasks'} found
        </span>
      </div>
      <div className="tasks">
        {tasks.map(task => (
          <TaskItem
            key={task.id}
            task={task}
            onUpdateStatus={onUpdateStatus}
            onDeleteTask={onDeleteTask}
          />
        ))}
      </div>
    </div>
  );
}

export default TaskList;