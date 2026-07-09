import styles from "./StudentFilters.module.css";
import { RotateCcw, Download } from "lucide-react";

const StudentFilters = () => {
  return (
    <div className={styles.toolbar}>

      <div className={styles.filters}>

        <select>
          <option>All Countries</option>
          <option>Canada</option>
          <option>Australia</option>
          <option>UK</option>
          <option>USA</option>
        </select>

        <select>
          <option>All Intakes</option>
          <option>Jan 2027</option>
          <option>May 2027</option>
          <option>Sep 2027</option>
        </select>

        <select>
          <option>All Stages</option>
          <option>Application</option>
          <option>Offer Letter</option>
          <option>Visa</option>
        </select>

        <select>
          <option>Priority</option>
          <option>High</option>
          <option>Medium</option>
          <option>Low</option>
        </select>

      </div>

      <div className={styles.actions}>

        <button className={styles.reset}>
          <RotateCcw size={16}/>
          Reset
        </button>

        <button className={styles.export}>
          <Download size={16}/>
          Export Excel
        </button>

      </div>

    </div>
  );
};

export default StudentFilters;