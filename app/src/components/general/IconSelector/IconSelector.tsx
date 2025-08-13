import { useEffect, useState } from "react";
import Icon from "components/general/Icon/Icon";
import styles from './IconSelector.module.scss';
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faChevronDown, faChevronUp } from '@fortawesome/free-solid-svg-icons';
import { Directions } from "generics/enums/direction-enums";

export interface Item {
  id: number;
  text: string;
  color?: string;
  className?: string;
}

interface IconSelectorProps {
  className?: string;
  itemList: Item[];
  selected: number;
  direction?: Directions;
  onChange: (id: number) => void;
}

const SELECTOR_MAX_HEIGHT = 400;

function IconSelector({ className, itemList, direction, selected, onChange }: IconSelectorProps) {
  const [showArrow, setShowArrow] = useState<boolean>(false);
  const [arrowDown, setArrowDown] = useState<boolean>(true);

  useEffect(() => {
    const selector: HTMLElement | null = document.getElementById('iconContainer');
    if (selector) {
      if (selector.clientHeight === SELECTOR_MAX_HEIGHT) {
        setShowArrow(true);
      }
    }
  }, []);

  const handleIconClick = (id: number): void => {
    onChange(id);
  };

  const handleScroll = (e: any): void => {
    const scrollHeight: number = e.target.scrollHeight / 2;
    const scrollPosition: number = e.target.scrollTop;

    if (scrollPosition > scrollHeight / 2) {
      setArrowDown(false);
    } else {
      setArrowDown(true);
    }
  };

  return (
    <div className={`${styles.iconSelector} ${styles[direction as Directions]} ${className}`}>
      <div
        className={`${styles.iconContainer} ${styles[direction as Directions]}`}
        id={'iconContainer'}
        style={{ maxHeight: `${SELECTOR_MAX_HEIGHT}px` }}
        onScroll={handleScroll}
      >
        {itemList.map((item: Item) => (
          <Icon
            key={item.id}
            id={item.id}
            text={item.text}
            color={item.color}
            className={`${item.id === selected && styles.active} ${item.className}`}
            onClick={handleIconClick}
          />
        ))}
      </div>
      {showArrow && <FontAwesomeIcon className={styles.downIcon} icon={arrowDown ? faChevronDown : faChevronUp} />}
    </div>
  );
}

IconSelector.defaultProps = {
  itemList: [],
  direction: Directions.BOTTOM
};

export default IconSelector;