import {
  X,
  Phone,
  Mail,
  Globe,
  GraduationCap,
  Calendar,
  MessageSquare
} from "lucide-react";

import styles from "./StudentDetailsDrawer.module.css";

const StudentDetailsDrawer = ({ open, onClose, student }) => {

  if (!open || !student) return null;

  return (

    <>

      <div
        className={styles.overlay}
        onClick={onClose}
      />

      <div className={styles.drawer}>

        <div className={styles.header}>

          <h2>Student Details</h2>

          <button onClick={onClose}>
            <X size={22}/>
          </button>

        </div>

        <div className={styles.profile}>

          <div className={styles.avatar}>
            {student.name.charAt(0)}
          </div>

          <h3>{student.name}</h3>

          <span>{student.id}</span>

        </div>

        <div className={styles.section}>

          <div className={styles.item}>
            <Phone size={18}/>
            +91 9876543210
          </div>

          <div className={styles.item}>
            <Mail size={18}/>
            student@email.com
          </div>

          <div className={styles.item}>
            <Globe size={18}/>
            {student.country}
          </div>

          <div className={styles.item}>
            <GraduationCap size={18}/>
            {student.university}
          </div>

          <div className={styles.item}>
            <Calendar size={18}/>
            {student.intake}
          </div>

        </div>

        <div className={styles.notes}>

          <h4>Latest Note</h4>

          <p>
            Student has submitted IELTS score.
            Waiting for university response.
          </p>

        </div>

        <div className={styles.actions}>

          <button>
            <Phone size={18}/>
            Call
          </button>

          <button>
            <MessageSquare size={18}/>
            WhatsApp
          </button>

        </div>

      </div>

    </>

  );

};

export default StudentDetailsDrawer;