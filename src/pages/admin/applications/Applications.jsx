import MainLayout from '../../../layouts/MainLayout';

import styles from './Applications.module.css';

import StatusCard from
  '../../../components/cards/StatusCard';

const applications = [
  {
    student: 'Aarav Sharma',
    university: 'University of Melbourne',
    status: 'Offer Letter Received',
  },

  {
    student: 'Emma Watson',
    university: 'University of Toronto',
    status: 'Application Submitted',
  },

  {
    student: 'Sophia Lee',
    university: 'Oxford University',
    status: 'Visa Processing',
  },
];

const Applications = () => {
  return (
    <MainLayout>

      <div className={styles.page}>

        <div className={styles.header}>

          <h1>
            Application Tracking
          </h1>

          <p>
            Monitor all student applications.
          </p>

        </div>

        <div className={styles.statsGrid}>

          <StatusCard
            title="Applications"
            value="1,240"
            color="#3A4FA3"
          />

          <StatusCard
            title="Offer Letters"
            value="540"
            color="#7B4D9E"
          />

          <StatusCard
            title="Visa Processing"
            value="220"
            color="#F09332"
          />

        </div>

        <div className={styles.tableContainer}>

          <table>

            <thead>
              <tr>
                <th>Student</th>
                <th>University</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>

              {applications.map(
                (item, index) => (
                  <tr key={index}>

                    <td>{item.student}</td>

                    <td>{item.university}</td>

                    <td>
                      <span
                        className={styles.badge}
                      >
                        {item.status}
                      </span>
                    </td>

                  </tr>
                )
              )}

            </tbody>

          </table>

        </div>

      </div>

    </MainLayout>
  );
};

export default Applications;