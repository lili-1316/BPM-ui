import MainLayout from '../../../layouts/MainLayout';
import ReceptionLeadTable from '../../../components/reception/ReceptionLeadTable';
import styles from
  './ReceptionDashboard.module.css';

import {
  Users,
  UserPlus,
  Clock3,
  GraduationCap,
} from 'lucide-react';

const stats = [
  {
    title: 'Fresh Leads',
    value: 42,
    icon: <UserPlus size={24} />,
  },

  {
    title: 'Walk-in Leads',
    value: 18,
    icon: <Users size={24} />,
  },

  {
    title: 'Follow-up Visits',
    value: 26,
    icon: <Clock3 size={24} />,
  },

  {
    title: 'Registered Students',
    value: 310,
    icon: <GraduationCap size={24} />,
  },
];

const leads = [
  {
    name: 'Aarav Sharma',
    type: 'Walk-in',
    counsellor: 'Neha Patel',
    status: 'Counselling',
  },

  {
    name: 'Emma Watson',
    type: 'Fresh Lead',
    counsellor: 'Rahul Shah',
    status: 'Application',
  },

  {
    name: 'John Smith',
    type: 'Follow-up',
    counsellor: 'Priya Mehta',
    status: 'Visa',
  },
];

const pipeline = [
  {
    stage: 'Counselling',
    count: 82,
  },

  {
    stage: 'Applications',
    count: 56,
  },

  {
    stage: 'Offer Letters',
    count: 38,
  },

  {
    stage: 'Visa Process',
    count: 24,
  },

  {
    stage: 'Enrolled',
    count: 17,
  },
];

const visitors = [
  {
    title: 'Waiting',
    value: 12,
  },

  {
    title: 'In Counselling',
    value: 8,
  },

  {
    title: 'Completed',
    value: 24,
  },

  {
    title: 'No Show',
    value: 3,
  },
];

const activities = [
  'New walk-in lead registered',
  'Visa documents submitted',
  'Counselling session completed',
  'Offer letter received',
];

const ReceptionDashboard = () => {
  return (
    <MainLayout>

      <div className={styles.page}>

        <div className={styles.header}>
          <h1>Reception Dashboard</h1>

          <p>
            Monitor daily branch activity
            and lead flow.
          </p>
        </div>

        <div className={styles.statsGrid}>

          {stats.map((item, index) => (
            <div
              key={index}
              className={styles.statCard}
            >

              <div>
                <h3>{item.value}</h3>
                <p>{item.title}</p>
              </div>

              <span>{item.icon}</span>

            </div>
          ))}

        </div>

        <ReceptionLeadTable />

        <div className={styles.middleGrid}>

          <div className={styles.tableCard}>

            <div className={styles.cardHeader}>
              <h2>Lead Activity</h2>
            </div>

            <table>

              <thead>
                <tr>
                  <th>Name</th>
                  <th>Type</th>
                  <th>Counsellor</th>
                  <th>Status</th>
                </tr>
              </thead>

              <tbody>

                {leads.map((lead, index) => (
                  <tr key={index}>
                    <td>{lead.name}</td>
                    <td>{lead.type}</td>
                    <td>{lead.counsellor}</td>
                    <td>
                      <span
                        className={`
                            ${styles.status}
                            ${
                            styles[
                                lead.status
                                .toLowerCase()
                                .replace(' ', '')
                            ]
                            }
                        `}
                        >
                        {lead.status}
                        </span>
                    </td>
                  </tr>
                ))}

              </tbody>

            </table>

          </div>

          <div className={styles.pipelineCard}>

            <div className={styles.cardHeader}>
              <h2>Student Pipeline</h2>
            </div>

            <div className={styles.pipelineList}>

              {pipeline.map((item, index) => (
                <div
                  key={index}
                  className={styles.pipelineItem}
                >

                  <span>{item.stage}</span>

                  <strong>{item.count}</strong>

                </div>
              ))}

            </div>

          </div>

        </div>

        <div className={styles.bottomGrid}>

            <div className={styles.visitorCard}>

                <div className={styles.cardHeader}>
                    <h2>Today's Visitors</h2>
                </div>

                <div className={styles.visitorGrid}>

                    {visitors.map((item, index) => (
                    <div
                        key={index}
                        className={styles.visitorItem}
                    >

                        <h3>{item.value}</h3>

                        <p>{item.title}</p>

                    </div>
                    ))}

                </div>

                </div>

          <div className={styles.activityCard}>

            <div className={styles.cardHeader}>
              <h2>Recent Activity</h2>
            </div>

            <div className={styles.activityList}>

              {activities.map((item, index) => (
                <div
                  key={index}
                  className={styles.activityItem}
                >
                  {item}
                </div>
              ))}

            </div>

          </div>

        </div>

      </div>

    </MainLayout>
  );
};

export default ReceptionDashboard;