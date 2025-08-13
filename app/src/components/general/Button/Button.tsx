import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faSpinner } from '@fortawesome/free-solid-svg-icons';
import { Children } from "generics/types/global-types";
import buttonClasses from 'components/general/Button/Button.module.scss';
import { ButtonTypes } from "generics/enums/button-enums";
import useButton from "components/general/Button/useButton";
import { MouseEvent } from "react";

export interface ButtonStyles {
  capitalize: boolean;
  stretch: boolean;
  delete: boolean;
  secondary: boolean;
  error: boolean;
  round: boolean;
  small: boolean;
  mid: boolean;
}

export interface ButtonProps extends Partial<ButtonStyles> {
  href?: string;
  type?: ButtonTypes;
  children?: Children;
  disabled?: boolean;
  loading?: boolean;
  className?: string;
  tooltip?: string;
  onClick?: (e: MouseEvent) => void;
  onMouseOver?: (e: MouseEvent) => void;
}

function Button({
  href,
  type,
  loading,
  tooltip,
  children,
  disabled,
  className,
  onClick,
  onMouseOver,
  ...buttonStyles
}: ButtonProps) {
  const {
    classes,
    handleClick,
    handleMouseOver
  } = useButton({ className, disabled, onClick, onMouseOver, ...buttonStyles });

  const buttonContent = (
    <>
      {loading && <FontAwesomeIcon className={buttonClasses.loading} icon={faSpinner} spin />}
      {!loading && children}
    </>
  );

  if (href) {
    return (
      <a
        className={classes}
        href={disabled ? '' : href}
      >
        {buttonContent}
      </a>
    );
  }

  return (
    <button
      type={type}
      // tooltip={tooltip}
      disabled={loading || disabled}
      className={classes}
      onClick={handleClick}
      onMouseOver={handleMouseOver}
    >
      {buttonContent}
    </button>
  );
}

Button.defaultProps = {
  type: ButtonTypes.SUBMIT,
  loading: false,
  disabled: false
};

export default Button;