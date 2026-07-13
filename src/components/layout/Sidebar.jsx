import { roleMenus } from '../../config/roleMenus';

import styles from './Sidebar.module.css';

import { Menu } from 'lucide-react';

import { NavLink } from 'react-router-dom';

import { useState } from 'react';

const Sidebar = ({
  role,
  mobileOpen,
  closeSidebar,
}) => {

  const [collapsed, setCollapsed] = useState(false);

  const menuItems = roleMenus[role];

  return (
    

     <>

        {mobileOpen && (
          <div
            className={styles.overlay}
            onClick={closeSidebar}
          />
        )}

    <div
      className={`${styles.sidebar}
      ${collapsed ? styles.collapsed : ""}
      ${mobileOpen ? styles.open : ""}
      `}
    >

      <div className={styles.topSection}>

        <div className={styles.logoSection}>

          <img
            src="/logo1.png"
            alt="Career Craft"
            className={styles.logo}
          />

        </div>

        <button
          className={styles.collapseBtn}
          onClick={() => setCollapsed(!collapsed)}
        >
          <Menu size={20} />
        </button>

      </div>

      <div className={styles.menuContainer}>

        {menuItems.map((item, index) => {

          const Icon = item.icon;

          return (

            <NavLink  
              key={index}
              to={item.path}
              onClick={closeSidebar}
              className={({ isActive }) =>
                `${styles.menuItem} ${
                  isActive
                    ? styles.active
                    : ''
                }`
              }
            >

              <span>
                <Icon size={20} />
              </span>

              {!collapsed && (
                <span>{item.title}</span>
              )}

            </NavLink>
          );
        })}

      </div>

       </div>

      </>

    );
};

export default Sidebar;