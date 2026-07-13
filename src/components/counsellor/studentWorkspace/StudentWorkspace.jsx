import { useState } from "react";

import styles from "./StudentWorkspace.module.css";

import StudentHeader from "./StudentHeader";
import StudentTabs from "./StudentTabs";
import StudentOverview from "./StudentOverview";

const StudentWorkspace = ({ student }) => {

  const [activeTab, setActiveTab] = useState("overview");

  return (

    <div className={styles.workspace}>

      <StudentHeader student={student} />

      <StudentTabs
        activeTab={activeTab}
        setActiveTab={setActiveTab}
      />

      <div className={styles.content}>

        {activeTab === "overview" && (
          <StudentOverview student={student} />
        )}

      </div>

    </div>

  );

};

export default StudentWorkspace;