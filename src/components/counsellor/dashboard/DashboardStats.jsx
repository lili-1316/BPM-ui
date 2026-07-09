import styles from "./DashboardStats.module.css";

import {
  Users,
  Clock3,
  FileText,
  CheckCircle2,
  TrendingUp
} from "lucide-react";

const stats = [
  {
    title: "Assigned Students",
    value: 48,
    growth: "+12%",
    icon: <Users size={26} />
  },
  {
    title: "Pending Follow-ups",
    value: 13,
    growth: "+5%",
    icon: <Clock3 size={26} />
  },
  {
    title: "Applications",
    value: 21,
    growth: "+18%",
    icon: <FileText size={26} />
  },
  {
    title: "Offer Letters",
    value: 9,
    growth: "+8%",
    icon: <CheckCircle2 size={26} />
  }
];

const DashboardStats = () => {

  return (

    <div className={styles.grid}>

      {stats.map((item,index)=>(

        <div className={styles.card}>

        <div className={styles.top}>

            <div className={styles.icon}>
                {item.icon}
            </div>

            <div className={styles.content}>
                <h2>{item.value}</h2>
                <p>{item.title}</p>
            </div>

            <div className={styles.growth}>
                +12%
            </div>

        </div>

    </div>

      ))}

    </div>

  );

};

export default DashboardStats;