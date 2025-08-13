import styles from './NotificationCounter.module.scss';

interface NotificationCounterProps {
  count: number;
  className?: string;
}

function NotificationCounter({ count, className }: NotificationCounterProps) {
  return (
    <div className={`${styles.notificationCounter} ${className}`}>
      <div className={styles.inner}>
        {count}
      </div>
    </div>
  );
}

export default NotificationCounter;