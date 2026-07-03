import styles from './StudentDetailsDrawer.module.css';

import {
  X,
  Mail,
  Phone,
  Globe,
  GraduationCap,
  FileText,
} from 'lucide-react';

const StudentDetailsDrawer = ({
  isOpen,
  onClose,
  student,
}) => {

  if (!isOpen || !student) {
    return null;
  }

  return (

    <>
    
      <div
        className={styles.overlay}
        onClick={onClose}
      />

      <div className={styles.drawer}>

        <div className={styles.header}>

          <div>

            <h2>{student.name}</h2>

            <p>Student Profile</p>

          </div>

          <button
            className={styles.closeBtn}
            onClick={onClose}
          >
            <X size={20} />
          </button>

        </div>

        <div className={styles.profileCard}>

          <div className={styles.avatar}>
            {student.name[0]}
          </div>

          <div>

            <h3>{student.name}</h3>

            <span>{student.country}</span>

          </div>

        </div>

        <div className={styles.section}>

          <h4>Contact Information</h4>

          <div className={styles.infoGrid}>

            <div className={styles.infoItem}>
              <Mail size={18} />
              <span>
                student@email.com
              </span>
            </div>

            <div className={styles.infoItem}>
              <Phone size={18} />
              <span>
                +91 9876543210
              </span>
            </div>

          </div>

        </div>

        <div className={styles.section}>

          <h4>Study Preferences</h4>

          <div className={styles.tags}>

            <div className={styles.tag}>
              <Globe size={16} />
              Canada
            </div>

            <div className={styles.tag}>
              <GraduationCap size={16} />
              Sep 2027
            </div>

            <div className={styles.tag}>
              <FileText size={16} />
              IELTS: 7.0
            </div>

          </div>

        </div>

      </div>

    </>
  );
};

export default StudentDetailsDrawer;