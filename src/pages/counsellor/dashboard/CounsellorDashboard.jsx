import MainLayout from '../../../layouts/MainLayout';
import styles from './CounsellorDashboard.module.css';
import DashboardHeader from "../../../components/counsellor/DashboardHeader";
import DashboardStats from "../../../components/counsellor/DashboardStats";
import TodayFollowups from "../../../components/counsellor/TodayFollowups";

import {
  Users,
  FileText,
  Clock3,
  CheckCircle2,
  Plus,
  CalendarClock,
  FilePlus,
  BarChart3
} from 'lucide-react';

import DashboardCharts from '../../../components/counsellor/DashboardCharts';

const stats = [
  {
    title: 'Assigned Students',
    value: 48,
    icon: <Users size={28} />
  },
  {
    title: 'Pending Follow-ups',
    value: 13,
    icon: <Clock3 size={28} />
  },
  {
    title: 'Applications',
    value: 21,
    icon: <FileText size={28} />
  },
  {
    title: 'Offer Letters',
    value: 9,
    icon: <CheckCircle2 size={28} />
  }
];

const followUps = [
  {
    id: 1,
    student: 'Aarav Sharma',
    task: 'IELTS Discussion',
    time: '10:00 AM'
  },
  {
    id: 2,
    student: 'Emma Watson',
    task: 'Collect Passport',
    time: '12:30 PM'
  },
  {
    id: 3,
    student: 'Sophia Lee',
    task: 'University Discussion',
    time: '03:00 PM'
  }
];

const CounsellorDashboard = () => {

  return (

    <MainLayout role="counsellor">

      <div className={styles.page}>

        {/* HEADER */}

        <DashboardHeader />

        {/* STATS */}

        <DashboardStats />

        {/* CHARTS */}

        <DashboardCharts />

        {/* Performance Overview */}

        <div className={styles.performanceGrid}>

          <div className={styles.performanceCard}>

            <h3>Monthly Progress</h3>

            <div className={styles.progressCircle}>
              72%
            </div>

            <p>
              Students moved to next stage
            </p>

          </div>

          <div className={styles.performanceCard}>

            <h3>Student Conversion</h3>

            <div className={styles.progressBar}>

              <div
                className={styles.progressFill}
                style={{ width: '68%' }}
              ></div>

            </div>

            <span>68% Success Rate</span>

          </div>

          <div className={styles.performanceCard}>

            <h3>Upcoming Deadlines</h3>

            <div className={styles.deadlineItem}>
              🇨🇦 Canada Intake
              <span>3 Days</span>
            </div>

            <div className={styles.deadlineItem}>
              🇦🇺 Australia Intake
              <span>7 Days</span>
            </div>

            <div className={styles.deadlineItem}>
              🇬🇧 UK Applications
              <span>12 Days</span>
            </div>

          </div>

        </div>

        {/* BOTTOM */}

        <div className={styles.bottomGrid}>


          {/* FOLLOWUPS */}

          <TodayFollowups />

          {/* QUICK ACTIONS */}

          <div className={styles.actionCard}>

            <h2>Quick Actions</h2>

            <button>

              <Plus size={18}/>

              Add Student Note

            </button>

            <button>

              <CalendarClock size={18}/>

              Schedule Follow-up

            </button>

            <button>

              <FilePlus size={18}/>

              Create Application

            </button>

            <button>

              <BarChart3 size={18}/>

              View Reports

            </button>

          </div>

        </div>

      </div>

    </MainLayout>

  );

};

export default CounsellorDashboard;