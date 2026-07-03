import MainLayout from '../../../layouts/MainLayout';

import styles from './FinanceDashboard.module.css';

import StatusCard from '../../../components/cards/StatusCard';

const payments = [
  {
    student: 'Aarav Sharma',
    amount: '$4,500',
    status: 'Paid',
  },

  {
    student: 'Emma Watson',
    amount: '$2,200',
    status: 'Pending',
  },

  {
    student: 'Sophia Lee',
    amount: '$6,800',
    status: 'Partial',
  },
];

const FinanceDashboard = () => {
  return (
    <MainLayout>

      <div className={styles.page}>

        <div className={styles.header}>
          <h1>Finance Dashboard</h1>

          <p>
            Monitor student payments and revenue.
          </p>
        </div>

        <div className={styles.statsGrid}>

          <StatusCard
            title="Total Revenue"
            value="$128K"
            color="#2CB67D"
          />

          <StatusCard
            title="Pending Payments"
            value="$18K"
            color="#F09332"
          />

          <StatusCard
            title="Loans Approved"
            value="86"
            color="#3A4FA3"
          />

        </div>

        <div className={styles.tableContainer}>

          <div className={styles.tableTop}>
            <h2>Recent Payments</h2>

            <button>
              Export Report
            </button>
          </div>

          <table>

            <thead>
              <tr>
                <th>Student</th>
                <th>Amount</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>

              {payments.map((item, index) => (
                <tr key={index}>

                  <td>{item.student}</td>

                  <td>{item.amount}</td>

                  <td>
                    <span
                      className={`${styles.badge} ${
                        item.status === 'Paid'
                          ? styles.paid
                          : item.status === 'Pending'
                          ? styles.pending
                          : styles.partial
                      }`}
                    >
                      {item.status}
                    </span>
                  </td>

                </tr>
              ))}

            </tbody>

          </table>

        </div>

      </div>

    </MainLayout>
  );
};

export default FinanceDashboard;