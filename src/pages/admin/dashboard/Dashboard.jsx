import MainLayout from '../../../layouts/MainLayout';
import ActivityTimeline from '../../../components/common/ActivityTimeline';
import TaskBoard from '../../../components/common/TaskBoard';
import styles from './Dashboard.module.css';

const cards = [
  {
    title: 'Total Students',
    value: '2,540',
    growth: '+12%',
    color: '#3A4FA3',
  },

  {
    title: 'Applications',
    value: '1,240',
    growth: '+8%',
    color: '#7B4D9E',
  },

  {
    title: 'Visa Approved',
    value: '890',
    growth: '+18%',
    color: '#2CB67D',
  },

  {
    title: 'Revenue',
    value: '$58K',
    growth: '+22%',
    color: '#F09332',
  },
];

const Dashboard = () => {
  return (
    <MainLayout>
      <div className={styles.dashboard}>
        <div className={styles.headerSection}>
          <h1>Welcome Back 👋</h1>
          <p>
            Manage your study abroad business operations.
          </p>
        </div>

        <div className={styles.cardGrid}>
          {cards.map((card, index) => (
            <div
              key={index}
              className={styles.card}
              style={{ borderTop: `5px solid ${card.color}` }}
            >
              <div className={styles.cardTop}>
  <h3>{card.title}</h3>

  <span
    className={styles.growth}
    style={{ color: card.color }}
  >
    {card.growth}
  </span>
</div>

<h2>{card.value}</h2>
            </div>
          ))}

          <div className={styles.notificationSection}>

            <h2>Recent Activities</h2>

            <div className={styles.activityItem}>
              Student Aarav Sharma updated IELTS score.
            </div>

            <div className={styles.activityItem}>
              Visa approved for Emma Watson.
            </div>

            <div className={styles.activityItem}>
              New university application submitted.
            </div>

          </div>

          <div className={styles.sprintSection}>

        <div className={styles.sprintTop}>
          <h2>Current Sprint</h2>

          <span>Sprint 12</span>
        </div>

        <div className={styles.progressBar}>
          <div className={styles.progress}></div>
        </div>

        <div className={styles.sprintStats}>

          <div>
            <h3>24</h3>
            <p>Completed Tasks</p>
          </div>

          <div>
            <h3>8</h3>
            <p>Pending Tasks</p>
          </div>

          <div>
            <h3>5 Days</h3>
            <p>Remaining</p>
          </div>

        </div>

      </div>

        <ActivityTimeline />          
       <TaskBoard />

        </div>
      </div>
    </MainLayout>
  );
};

export default Dashboard;