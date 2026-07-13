import {
  Phone,
  Mail,
  Globe,
  GraduationCap,
  CalendarDays
} from "lucide-react";

import styles from "./StudentHeader.module.css";

const StudentHeader = ({ student }) => {

  return (

    <div className={styles.header}>

      <div className={styles.left}>

        <div className={styles.avatar}>
          {student.name.charAt(0)}
        </div>

        <div>

          <h1>{student.name}</h1>

          <p>{student.id}</p>

          <div className={styles.badges}>

            <span>{student.country}</span>

            <span>{student.intake}</span>

            <span>{student.stage}</span>

          </div>

        </div>

      </div>

      <div className={styles.right}>

        <div className={styles.info}>
          <Phone size={16}/>
          +91 9876543210
        </div>

        <div className={styles.info}>
          <Mail size={16}/>
          student@email.com
        </div>

        <div className={styles.info}>
          <Globe size={16}/>
          {student.country}
        </div>

        <div className={styles.info}>
          <GraduationCap size={16}/>
          {student.university}
        </div>

        <div className={styles.info}>
          <CalendarDays size={16}/>
          {student.intake}
        </div>

      </div>

    </div>

  );

};

export default StudentHeader;