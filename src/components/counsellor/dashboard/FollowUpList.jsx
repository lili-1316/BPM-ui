import styles from './FollowUpList.module.css';

const followUps = [

  {
    student:'Aarav Sharma',
    task:'IELTS Discussion',
    time:'10:00 AM'
  },

  {
    student:'Emma Watson',
    task:'Collect Passport',
    time:'12:30 PM'
  },

  {
    student:'Sophia Lee',
    task:'University Discussion',
    time:'03:00 PM'
  }

];

const FollowUpList = () => {

  return (

    <div className={styles.card}>

      <h2>Today's Follow-ups</h2>

      {followUps.map((item,index)=>(

        <div
          key={index}
          className={styles.item}
        >

          <div>

            <h4>{item.student}</h4>

            <p>{item.task}</p>

          </div>

          <span>{item.time}</span>

        </div>

      ))}

    </div>

  );

};

export default FollowUpList;