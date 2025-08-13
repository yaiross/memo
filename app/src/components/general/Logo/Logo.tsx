import { useNavigate } from "react-router-dom";
import styles from './Logo.module.scss';

interface LogoProps {
  src: string;
  className?: string;
  innerUrl?: string;
  outerUrl?: string;
}

function Logo({ src, className, innerUrl, outerUrl }: LogoProps) {
  const navigate = useNavigate();

  const handleLogoClick = (): void => {
    if (innerUrl) {
      navigate(innerUrl);
    }
    if (outerUrl) {
      window.open(outerUrl);
    }
  };

  return (
    <img
      className={`${styles.logo} ${className}`}
      src={src}
      onClick={handleLogoClick}
    />
  );
}

export default Logo;