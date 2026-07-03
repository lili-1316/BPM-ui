import styles from './ActivityTimeline.module.css';

const activities = [
  {
    title: 'Visa Approved',
    description:
      'Emma Watson visa approved for Canada.',
    time: '2 hours ago',
  },

  {
    title: 'New Application',
    description:
      'Aarav Sharma submitted university application.',
    time: '5 hours ago',
  },

  {
    title: 'Payment Received',
    description:
      'Sophia Lee paid tuition fees.',
    time: 'Yesterday',
  },

  {
    title: 'Interview Scheduled',
    description:
      'Interview scheduled for Melbourne University.',
    time: '2 days ago',
  },
];

const ActivityTimeline = () => {
  return (
    <div className={styles.timelineCard}>

      <div className={styles.header}>
        <h2>Activity Timeline</h2>
      </div>

      <div className={styles.timeline}>

        {activities.map((item, index) => (
          <div
            key={index}
            className={styles.timelineItem}
          >

            <div className={styles.dot}></div>

            <div className={styles.content}>
              <h3>{item.title}</h3>

              <p>{item.description}</p>

              <span>{item.time}</span>
            </div>

          </div>
        ))}

      </div>

    </div>
  );
};

export default ActivityTimeline;