import MainLayout from "../../../layouts/MainLayout";
import styles from "./CounsellorStudents.module.css";

import StudentSearch from "../../../components/counsellor/students/StudentSearch";
import StudentFilters from "../../../components/counsellor/students/StudentFilters";
import StudentTable from "../../../components/counsellor/students/StudentTable";
import StudentPagination from "../../../components/counsellor/students/StudentPagination";
import StudentStats from "../../../components/counsellor/students/StudentStats";

const CounsellorStudents = () => {

  return (

    <MainLayout role="counsellor">

      <div className={styles.page}>

        <div className={styles.header}>

          <div>

            <h1>My Students</h1>

            <p>
              Manage your assigned students
            </p>

          </div>

          <button className={styles.addBtn}>
            + Add Notes
          </button>

        </div>

        <StudentStats />

        <StudentSearch />

        <StudentFilters />

        <StudentTable />

        <StudentPagination />

      </div>

    </MainLayout>

  );

};

export default CounsellorStudents;