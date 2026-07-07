import styles from "./QuickActions.module.css";

import {
  UserPlus,
  CalendarClock,
  FilePlus2,
  BarChart3,
  GraduationCap,
  Bell
} from "lucide-react";

const actions = [
  {
    title: "Add Student Note",
    icon: <UserPlus size={22} />,
    color: "purple"
  },
  {
    title: "Schedule Follow-up",
    icon: <CalendarClock size={22} />,
    color: "blue"
  },
  {
    title: "Create Application",
    icon: <FilePlus2 size={22} />,
    color: "green"
  },
  {
    title: "View Reports",
    icon: <BarChart3 size={22} />,
    color: "orange"
  },
  {
    title: "University Search",
    icon: <GraduationCap size={22} />,
    color: "pink"
  },
  {
    title: "Send Reminder",
    icon: <Bell size={22} />,
    color: "red"
  }
];

const QuickActions = () => {

  return (

    <div className={styles.card}>

      <h2>Quick Actions</h2>

      <div className={styles.grid}>

        {actions.map((item,index)=>(

          <div
            key={index}
            className={`${styles.action} ${styles[item.color]}`}
          >

            <div className={styles.icon}>
              {item.icon}
            </div>

            <p>{item.title}</p>

          </div>

        ))}

      </div>

    </div>

  );

};

export default QuickActions;