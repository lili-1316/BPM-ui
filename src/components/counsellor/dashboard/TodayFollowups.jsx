import styles from "./TodayFollowups.module.css";
import { Clock3, CheckCircle2 } from "lucide-react";

const followUps = [
  {
    id: 1,
    student: "Aarav Sharma",
    task: "IELTS Discussion",
    time: "10:00 AM",
    priority: "High"
  },
  {
    id: 2,
    student: "Emma Watson",
    task: "Collect Passport",
    time: "12:30 PM",
    priority: "Medium"
  },
  {
    id: 3,
    student: "Sophia Lee",
    task: "University Discussion",
    time: "03:00 PM",
    priority: "Low"
  }
];

const TodayFollowups = () => {

  return (

    <div className={styles.card}>

      <div className={styles.header}>

        <div>

          <h2>Today's Follow-ups</h2>

          <p>3 Pending Tasks</p>

        </div>

        <button>View All</button>

      </div>

      <div className={styles.list}>

        {followUps.map(item => (

          <div
            key={item.id}
            className={styles.item}
          >

            <div className={styles.left}>

              <div className={styles.icon}>

                <Clock3 size={18}/>

              </div>

              <div>

                <h4>{item.student}</h4>

                <p>{item.task}</p>

              </div>

            </div>

            <div className={styles.right}>

              <span className={styles.priority}>
                {item.priority}
              </span>

              <small>{item.time}</small>

              <button>

                <CheckCircle2 size={16}/>

                Complete

              </button>

            </div>

          </div>

        ))}

      </div>

    </div>

  );

};

export default TodayFollowups;