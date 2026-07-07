import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  Tooltip,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
} from 'recharts';

import styles from './DashboardCharts.module.css';

const applicationData = [
  {
    month: 'Jan',
    applications: 12,
  },

  {
    month: 'Feb',
    applications: 19,
  },

  {
    month: 'Mar',
    applications: 25,
  },

  {
    month: 'Apr',
    applications: 18,
  },

  {
    month: 'May',
    applications: 30,
  },
];

const countryData = [
  {
    name: 'Canada',
    value: 45,
  },

  {
    name: 'Australia',
    value: 25,
  },

  {
    name: 'UK',
    value: 20,
  },

  {
    name: 'USA',
    value: 10,
  },
];

const followupData = [
  {
    day: 'Mon',
    completed: 5,
  },

  {
    day: 'Tue',
    completed: 8,
  },

  {
    day: 'Wed',
    completed: 6,
  },

  {
    day: 'Thu',
    completed: 10,
  },

  {
    day: 'Fri',
    completed: 7,
  },
];

const COLORS = [
  '#2563EB',
  '#1E40AF',
  '#60A5FA',
  '#93C5FD',
];

const DashboardCharts = () => {
  return (
    <div className={styles.grid}>

      <div className={styles.chartCard}>

        <div className={styles.header}>
          <h3>
            Monthly Applications
          </h3>
        </div>

        <ResponsiveContainer
          width="100%"
          height={300}
        >

          <BarChart data={applicationData}>

            <XAxis dataKey="month" />

            <Tooltip />

            <Bar
              dataKey="applications"
              radius={[8, 8, 0, 0]}
            />

          </BarChart>

        </ResponsiveContainer>

      </div>

      <div className={styles.chartCard}>

        <div className={styles.header}>
          <h3>
            Preferred Countries
          </h3>
        </div>

        <ResponsiveContainer
          width="100%"
          height={300}
        >

          <PieChart>

            <Pie
              data={countryData}
              dataKey="value"
              outerRadius={100}
            >

              {countryData.map(
                (entry, index) => (
                  <Cell
                    key={index}
                    fill={
                      COLORS[index]
                    }
                  />
                )
              )}

            </Pie>

            <Tooltip />

          </PieChart>

        </ResponsiveContainer>

      </div>

      <div
        className={`${styles.chartCard}
        ${styles.fullWidth}`}
      >

        <div className={styles.header}>
          <h3>
            Follow-up Performance
          </h3>
        </div>

        <ResponsiveContainer
          width="100%"
          height={320}
        >

          <LineChart data={followupData}>

            <XAxis dataKey="day" />

            <Tooltip />

            <Line
              type="monotone"
              dataKey="completed"
              stroke="#2563EB"
              strokeWidth={3}
            />

          </LineChart>

        </ResponsiveContainer>

      </div>

    </div>
  );
};

export default DashboardCharts;