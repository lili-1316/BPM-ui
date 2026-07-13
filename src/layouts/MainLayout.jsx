import { useState } from "react";

import Sidebar from "../components/layout/Sidebar";
import Navbar from "../components/layout/Navbar";

import styles from "./MainLayout.module.css";

const MainLayout = ({
  children,
  role = 'admin',
}) => {

  const [mobileOpen, setMobileOpen] = useState(false);

    const toggleSidebar = () => {
      setMobileOpen(prev => !prev);
    };

    const closeSidebar = () => {
      setMobileOpen(false);
    };

  return (
    <div className={styles.layout}>

      <Sidebar
        role={role}
        mobileOpen={mobileOpen}
        closeSidebar={closeSidebar}
      />

      <div className={styles.mainSection}>

        <Navbar toggleSidebar={toggleSidebar} />

        <div className={styles.pageContent}>
          {children}
        </div>

      </div>

    </div>
  );
};

export default MainLayout;