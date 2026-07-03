import styles from './NotificationDrawer.module.css';
import useAppStore from '../../store/useAppStore';

const NotificationDrawer = ({
  isOpen,
  onClose,
}) => {

  const notifications =
    useAppStore((state) => state.notifications);

  return (
    <div
      className={`${styles.drawer} ${
        isOpen ? styles.open : ''
      }`}
    >

      <div className={styles.topBar}>

        <h2>Notifications</h2>

        <button onClick={onClose}>
          ×
        </button>

      </div>

      <div className={styles.notificationList}>

        {notifications.map((item, index) => (
          <div
            key={index}
            className={styles.notificationCard}
          >
            {item}
          </div>
        ))}

      </div>

    </div>
  );
};

export default NotificationDrawer;