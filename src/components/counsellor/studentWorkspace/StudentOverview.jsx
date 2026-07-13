import styles from "./StudentOverview.module.css";

const StudentOverview = ({ student }) => {

  return (

    <div className={styles.grid}>

      <div>

        <span>Email</span>

        <strong>{student.email}</strong>

      </div>

      <div>

        <span>Phone</span>

        <strong>{student.phone}</strong>

      </div>

      <div>

        <span>Qualification</span>

        <strong>{student.qualification}</strong>

      </div>

      <div>

        <span>IELTS</span>

        <strong>{student.ielts}</strong>

      </div>

      <div>

        <span>University</span>

        <strong>{student.university}</strong>

      </div>

      <div>

        <span>Counsellor</span>

        <strong>{student.counsellor}</strong>

      </div>

    </div>

  );

};

export default StudentOverview;