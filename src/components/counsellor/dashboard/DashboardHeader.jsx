import styles from "./DashboardHeader.module.css";
import { Plus } from "lucide-react";

const DashboardHeader = () => {
  return (
    <div className={styles.header}>

      <div>

        <h1>Good Morning 👋</h1>

        <h2>Welcome back, Admin User</h2>

        <p>
          You have <strong>13</strong> follow-ups,
          <strong> 5</strong> pending applications and
          <strong> 2</strong> upcoming deadlines today.
        </p>

      </div>

      <button className={styles.button}>

        <Plus size={18} />

        Add Follow-up

      </button>

    </div>
  );
};

export default DashboardHeader;