import styles from "./RecentActivities.module.css";

import {
  FileCheck,
  Upload,
  MessageSquare,
  CheckCircle
} from "lucide-react";

const activities = [
  {
    icon: <Upload size={18} />,
    title: "Emma Watson uploaded Passport",
    time: "10 min ago"
  },
  {
    icon: <MessageSquare size={18} />,
    title: "Counselling completed for Aarav Sharma",
    time: "35 min ago"
  },
  {
    icon: <FileCheck size={18} />,
    title: "Application submitted to University of Windsor",
    time: "1 hour ago"
  },
  {
    icon: <CheckCircle size={18} />,
    title: "Visa Approved for John Smith",
    time: "2 hours ago"
  }
];

const RecentActivities = () => {

  return (

    <div className={styles.card}>

      <h2>Recent Activities</h2>

      <div className={styles.list}>

        {activities.map((item,index)=>(

          <div
            key={index}
            className={styles.activity}
          >

            <div className={styles.icon}>
              {item.icon}
            </div>

            <div>

              <h4>{item.title}</h4>

              <p>{item.time}</p>

            </div>

          </div>

        ))}

      </div>

    </div>

  );

};

export default RecentActivities;