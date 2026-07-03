import styles from './StatusCard.module.css';

const StatusCard = ({
  title,
  value,
  color,
}) => {
  return (
    <div
      className={styles.card}
      style={{
        borderTop: `5px solid ${color}`,
      }}
    >

      <h3>{title}</h3>

      <h2>{value}</h2>

    </div>
  );
};

export default StatusCard;