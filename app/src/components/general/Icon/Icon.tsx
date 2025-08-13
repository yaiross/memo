import styles from './Icon.module.scss';

interface IconProps {
  id: number;
  text: string;
  color?: string;
  dynamic?: boolean;
  className?: string;
  onClick?: (id: number) => void;
}

function Icon({ id, text, color, dynamic, className, onClick }: IconProps) {
  return (
    <div
      style={{ backgroundColor: color ?? 'rgb(32, 170, 221)' }}
      className={`${styles.icon} ${className} ${dynamic && styles.dynamic}`}
      onClick={() => onClick && onClick(id)}
    >
      <span>{text}</span>
    </div>
  );
}

Icon.defaultProps = {
  dynamic: true
};

export default Icon;