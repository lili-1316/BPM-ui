import MainLayout from '../../../layouts/MainLayout';
import styles from './CounsellorDashboard.module.css';
import DashboardHeader from '../../../components/counsellor/dashboard/DashboardHeader';
import DashboardStats from '../../../components/counsellor/dashboard/DashboardStats';
import DashboardCharts from '../../../components/counsellor/dashboard/DashboardCharts';
import StudentPipeline from '../../../components/counsellor/dashboard/StudentPipeline';
import TodayFollowups from '../../../components/counsellor/dashboard/TodayFollowups';
import UpcomingDeadlines from '../../../components/counsellor/dashboard/UpcomingDeadlines';
import QuickActions from '../../../components/counsellor/dashboard/QuickActions';
import RecentActivities from '../../../components/counsellor/dashboard/RecentActivities';
import FollowUpList from '../../../components/counsellor/dashboard/FollowUpList';
import StudentSearch from '../../../components/counsellor/students/StudentSearch';
import StudentFilters from '../../../components/counsellor/students/StudentFilters';
import StudentTable from '../../../components/counsellor/students/StudentTable';
import StudentPagination from '../../../components/counsellor/students/StudentPagination';
import StudentDetailsDrawer from '../../../components/counsellor/students/StudentDetailsDrawer';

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

import DashboardCharts from '../../../components/counsellor/dashboard/DashboardCharts';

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

        {/* STUDENT PIPELINE */}

          <StudentPipeline />

        {/* BOTTOM */}

        <div className={styles.bottomGrid}>

          <FollowUpList />

          <UpcomingDeadlines />

         </div>

        <div className={styles.bottomGrid}>

          <RecentActivities />

          <QuickActions />

        </div>

      </div>

    </MainLayout>

  );

};

export default CounsellorDashboard;