import { X } from "lucide-react";

import styles from "./StudentDetailsDrawer.module.css";
import StudentWorkspace from "../studentWorkspace/StudentWorkspace";

const StudentDetailsDrawer = ({ open, onClose, student }) => {

  if (!open || !student) return null;

  return (

    <>

      <div
        className={styles.overlay}
        onClick={onClose}
      />

      <div className={styles.drawer}>

        <button
            className={styles.closeBtn}
            onClick={onClose}
        >
              <X size={22}/>
          </button>

          <StudentWorkspace student={student}/>

      </div>

    </>

  );

};

export default StudentDetailsDrawer;