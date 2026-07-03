import { roleMenus } from '../../config/roleMenus';

import styles from './Sidebar.module.css';

import { Menu } from 'lucide-react';

import { NavLink } from 'react-router-dom';

import { useState } from 'react';

const Sidebar = ({ role }) => {

  const [collapsed, setCollapsed] =
    useState(false);

  const menuItems = roleMenus[role];

  return (
    <div
      className={`${styles.sidebar} ${
        collapsed ? styles.collapsed : ''
      }`}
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
          onClick={() =>
            setCollapsed(!collapsed)
          }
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
  );
};

export default Sidebar;