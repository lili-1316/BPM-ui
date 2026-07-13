import SearchOverlay from '../common/SearchOverlay';
import ProfileDropdown from '../common/ProfileDropdown';
import styles from './Navbar.module.css';

import {
  Bell,
  Search,
  Menu,
} from 'lucide-react';

import { useState } from 'react';

import NotificationDrawer from
  '../common/NotificationDrawer';

const Navbar = ({ toggleSidebar }) => {

  const [openDrawer, setOpenDrawer] = useState(false);

  const [openSearch, setOpenSearch] =  useState(false);
  const [openProfile, setOpenProfile] = useState(false);
  
  return (
    <>
      <div className={styles.navbar}>
        <button
          className={styles.mobileMenu}
          onClick={toggleSidebar}
        >
          <Menu size={22} />
        </button>
        <div
          className={styles.searchBox}
          onClick={() => setOpenSearch(true)}
        >
          <Search size={18} />

          <input
            type="text"
            placeholder="Search students..."
          />
        </div>

        <div className={styles.rightSection}>

          <div
            className={styles.notification}
            onClick={() =>
              setOpenDrawer(true)
            }
          >
            <Bell size={20} />
          </div>

          <div
  className={styles.profileWrapper}
>
  <div
    className={styles.profile}
    onClick={() =>
      setOpenProfile(!openProfile)
    }
  >

    <img
      src="https://i.pravatar.cc/40"
      alt="user"
    />

    <div>
      <h4>Admin User</h4>
      <p>Super Admin</p>
    </div>

  </div>

  <ProfileDropdown
    isOpen={openProfile}
  />

</div>
        </div>
      </div>

      
      <NotificationDrawer
        isOpen={openDrawer}
        onClose={() =>
          setOpenDrawer(false)
        }
      />

      <SearchOverlay
        isOpen={openSearch}
        onClose={() => setOpenSearch(false)}
      />
    </>
  );
};

export default Navbar;