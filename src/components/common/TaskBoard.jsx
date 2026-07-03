import styles from './TaskBoard.module.css';

const tasks = [
  {
    title: 'Verify Student Documents',
    assigned: 'Visa Team',
    priority: 'High',
  },

  {
    title: 'Schedule Counselling Session',
    assigned: 'Counsellor',
    priority: 'Medium',
  },

  {
    title: 'Review Financial Documents',
    assigned: 'Finance Team',
    priority: 'Low',
  },
];

const TaskBoard = () => {
  return (
    <div className={styles.board}>

      <div className={styles.header}>
        <h2>Task Assignments</h2>

        <button>
          + New Task
        </button>
      </div>

      <div className={styles.taskList}>

        {tasks.map((task, index) => (
          <div
            key={index}
            className={styles.taskCard}
          >

            <div className={styles.topRow}>

              <h3>{task.title}</h3>

              <span
                className={`${styles.priority} ${
                  styles[
                    task.priority.toLowerCase()
                  ]
                }`}
              >
                {task.priority}
              </span>

            </div>

            <p>{task.assigned}</p>

          </div>
        ))}

      </div>

    </div>
  );
};

export default TaskBoard;