import styles from "./StudentStats.module.css";
import {
  Users,
  FileText,
  CheckCircle2,
  Clock3,
  TrendingUp
} from "lucide-react";

const cards = [
  {
    title: "Assigned Students",
    value: 48,
    icon: <Users size={24} />,
    growth: "+5%"
  },
  {
    title: "Applications",
    value: 21,
    icon: <FileText size={24} />,
    growth: "+3%"
  },
  {
    title: "Visa Cases",
    value: 8,
    icon: <CheckCircle2 size={24} />,
    growth: "+2%"
  },
  {
    title: "Pending Follow-ups",
    value: 13,
    icon: <Clock3 size={24} />,
    growth: "-1%"
  }
];

const StudentStats = () => {
  return (
    <div className={styles.grid}>
      {cards.map((card, index) => (
        <div
          key={index}
          className={styles.card}
        >
          <div className={styles.icon}>
            {card.icon}
          </div>

          <div className={styles.content}>
            <h2>{card.value}</h2>
            <p>{card.title}</p>
          </div>

          <div className={styles.growth}>
            <TrendingUp size={14} />
            {card.growth}
          </div>
        </div>
      ))}
    </div>
  );
};

export default StudentStats;