import styles from './Sidebar.module.css';

import {
  LayoutDashboard,
  Users,
  FileText,
  GraduationCap,
  BadgeDollarSign,
  ShieldCheck,
  Building2,
  BarChart3,
  Settings,
  Menu,
} from 'lucide-react';

import { NavLink } from 'react-router-dom';
import { useState } from 'react';

const menuItems = [
  {
    title: 'Dashboard',
    path: '/',
    icon: <LayoutDashboard size={20} />,
  },

  {
  title: 'Reception',
  path: '/reception',
  icon: <Users size={20} />,
  },

  {
    title: 'Students',
    path: '/students',
    icon: <Users size={20} />,
  },

  {
    title: 'Applications',
    path: '/applications',
    icon: <FileText size={20} />,
  },

  {
    title: 'Counsellors',
    path: '/counsellors',
    icon: <GraduationCap size={20} />,
  },

  {
    title: 'Finance',
    path: '/finance',
    icon: <BadgeDollarSign size={20} />,
  },

  {
    title: 'Visa Team',
    path: '/visa',
    icon: <ShieldCheck size={20} />,
  },

  {
    title: 'Universities',
    path: '/universities',
    icon: <Building2 size={20} />,
  },

  {
    title: 'Reports',
    path: '/reports',
    icon: <BarChart3 size={20} />,
  },

  {
    title: 'Settings',
    path: '/settings',
    icon: <Settings size={20} />,
  },
];

const Sidebar = () => {

  const [collapsed, setCollapsed] = useState(false);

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
          onClick={() => setCollapsed(!collapsed)}
        >
          <Menu size={20} />
        </button>

      </div>

      <div className={styles.menuContainer}>

        {menuItems.map((item, index) => (
          <NavLink
            key={index}
            to={item.path}
            className={({ isActive }) =>
              `${styles.menuItem} ${
                isActive ? styles.active : ''
              }`
            }
          >
            <span>{item.icon}</span>

            {!collapsed && (
              <span>{item.title}</span>
            )}
          </NavLink>
        ))}

      </div>
    </div>
  );
};

export default Sidebar;