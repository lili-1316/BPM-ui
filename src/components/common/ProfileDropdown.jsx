import useThemeStore from '../../store/useThemeStore';
import styles from './ProfileDropdown.module.css';

import {
  User,
  Settings,
  LogOut,
  Moon,
} from 'lucide-react';

const ProfileDropdown = ({
  isOpen,
}) => {

    const toggleTheme =
  useThemeStore(
    (state) => state.toggleTheme
  );

  if (!isOpen) return null;

  return (
    <div className={styles.dropdown}>

      <div className={styles.userInfo}>

        <img
          src="https://i.pravatar.cc/60"
          alt="user"
        />

        <div>
          <h3>Admin User</h3>
          <p>Super Admin</p>
        </div>

      </div>

      <div className={styles.menu}>

        <button>
          <User size={18} />
          My Profile
        </button>

        <button>
          <Settings size={18} />
          Settings
        </button>

        <button onClick={toggleTheme}>
          <Moon size={18} />
          Dark Mode
        </button>

        <button className={styles.logout}>
          <LogOut size={18} />
          Logout
        </button>

      </div>

    </div>
  );
};

export default ProfileDropdown;