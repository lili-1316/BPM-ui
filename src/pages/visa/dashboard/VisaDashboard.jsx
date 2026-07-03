import MainLayout from '../../../layouts/MainLayout';
import styles from './VisaDashboard.module.css';

const visaCases = [
  {
    student: 'Aarav Sharma',
    embassy: 'Australia Embassy',
    status: 'Interview Scheduled',
  },
  {
    student: 'Emma Watson',
    embassy: 'Canada Embassy',
    status: 'Visa Approved',
  },
];

const VisaDashboard = () => {
  return (
    <MainLayout>
      <div className={styles.page}>

        <div className={styles.header}>
          <h1>Visa Team</h1>

          <p>
            Manage visa processing workflow.
          </p>
        </div>

        <div className={styles.caseGrid}>

          {visaCases.map((item, index) => (
            <div
              key={index}
              className={styles.caseCard}
            >
              <h3>{item.student}</h3>

              <p>{item.embassy}</p>

              <span>{item.status}</span>
            </div>
          ))}

        </div>

      </div>
    </MainLayout>
  );
};

export default VisaDashboard;