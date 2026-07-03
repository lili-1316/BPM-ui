import MainLayout from '../../../layouts/MainLayout';
import styles from './StudentProfile.module.css';

const StudentProfile = ({
  role = 'admin',
}) => {
  return (
    <MainLayout role={role}>

      <div className={styles.profilePage}>

        <div className={styles.topCard}>

          <div className={styles.leftSection}>
            <img
              src="https://i.pravatar.cc/120"
              alt="student"
            />

            <div>
              <h1>Aarav Sharma</h1>

              <p>Student ID: STU003</p>

              <span className={styles.status}>
                Interview Pending
              </span>
            </div>
          </div>

          <button className={styles.editBtn}>
            Edit Profile
          </button>

        </div>

        <div className={styles.infoGrid}>

          <div className={styles.infoCard}>
            <h3>Personal Information</h3>

            <p>
              <strong>Email:</strong>
              aarav@example.com
            </p>

            <p>
              <strong>Phone:</strong>
              +91 9876543210
            </p>

            <p>
              <strong>Country:</strong>
              Australia
            </p>
          </div>

          <div className={styles.infoCard}>
            <h3>Application Details</h3>

            <p>
              <strong>University:</strong>
              University of Melbourne
            </p>

            <p>
              <strong>Course:</strong>
              MBA
            </p>

            <p>
              <strong>Status:</strong>
              Interview Scheduled
            </p>
          </div>

          <div className={styles.infoCard}>
            <h3>Financial Details</h3>

            <p>
              <strong>Tuition Fee:</strong>
              $18,000
            </p>

            <p>
              <strong>Visa Fee:</strong>
              Paid
            </p>

            <p>
              <strong>Loan Status:</strong>
              Approved
            </p>
          </div>

        </div>

      </div>

    </MainLayout>
  );
};

export default StudentProfile;