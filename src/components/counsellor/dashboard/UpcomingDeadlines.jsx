import styles from './UpcomingDeadlines.module.css';

const deadlines = [
  {
    country: '🇨🇦 Canada Intake',
    days: '3 Days'
  },
  {
    country: '🇦🇺 Australia Intake',
    days: '7 Days'
  },
  {
    country: '🇬🇧 UK Applications',
    days: '12 Days'
  }
];

const UpcomingDeadlines = () => {

  return (

    <div className={styles.card}>

      <h2>Upcoming Deadlines</h2>

      {deadlines.map((item, index) => (

        <div
          key={index}
          className={styles.item}
        >

          <span>{item.country}</span>

          <strong>{item.days}</strong>

        </div>

      ))}

    </div>

  );

};

export default UpcomingDeadlines;