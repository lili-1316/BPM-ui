import styles from "./StudentPipeline.module.css";

const stages = [
  {
    title: "Lead",
    count: 12,
    color: "#3B82F6"
  },
  {
    title: "Counselling",
    count: 18,
    color: "#8B5CF6"
  },
  {
    title: "Application",
    count: 15,
    color: "#10B981"
  },
  {
    title: "Offer Letter",
    count: 9,
    color: "#F59E0B"
  },
  {
    title: "Visa",
    count: 6,
    color: "#EF4444"
  },
  {
    title: "Enrolled",
    count: 4,
    color: "#06B6D4"
  }
];

const StudentPipeline = () => {

  return (

    <div className={styles.card}>

      <h2>Student Pipeline</h2>

      <div className={styles.pipeline}>

        {stages.map((item,index)=>(

          <div
            key={index}
            className={styles.stage}
          >

            <div
              className={styles.circle}
              style={{
                background:item.color
              }}
            >
              {item.count}
            </div>

            <h4>{item.title}</h4>

            {index !== stages.length-1 &&

              <div className={styles.line}></div>

            }

          </div>

        ))}

      </div>

    </div>

  );

};

export default StudentPipeline;