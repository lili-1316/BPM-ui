import Sidebar from '../components/layout/Sidebar';
import Navbar from '../components/layout/Navbar';

import styles from './MainLayout.module.css';

const MainLayout = ({
  children,
  role = 'admin',
}) => {

  return (
    <div className={styles.layout}>

      <Sidebar role={role} />

      <div className={styles.mainSection}>

        <Navbar />

        <div className={styles.pageContent}>
          {children}
        </div>

      </div>

    </div>
  );
};

export default MainLayout;