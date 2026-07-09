import { Search } from "lucide-react";
import styles from "./StudentSearch.module.css";

const StudentSearch = () => {
  return (
    <div className={styles.searchBox}>
      <Search size={20} />

      <input
        type="text"
        placeholder="Search by Student Name, ID, Phone or Email..."
      />
    </div>
  );
};

export default StudentSearch;