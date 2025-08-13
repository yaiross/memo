import { Children } from "generics/types/global-types";
import styles from './Carousel.module.scss';
import { MouseEvent, useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faChevronLeft, faChevronRight } from "@fortawesome/free-solid-svg-icons";

interface CarouselProps {
  children: Children[];
}

function Carousel({ children }: CarouselProps) {
  const [currentChildId, setCurrentChildId] = useState<number>(0);

  const numChildren: number = children.length;
  const currentChild: Children = children.find((child: Children) => (child as any).key === String(currentChildId));

  const handleLeftClick = (e: MouseEvent): void => {
    e.stopPropagation();
    setCurrentChildId((prevState: number) => {
      if (prevState === 0) {
        return numChildren - 1;
      } else {
        return prevState - 1;
      }
    });
  };

  const handleRightClick = (e: MouseEvent): void => {
    e.stopPropagation();
    setCurrentChildId((prevState: number) => {
      if (prevState === numChildren - 1) {
        return 0;
      } else {
        return prevState + 1;
      }
    });
  };

  return (
    <div className={styles.carousel}>
      <FontAwesomeIcon className={styles.leftButton} icon={faChevronLeft} onClick={handleLeftClick} />
      {currentChild}
      <FontAwesomeIcon className={styles.rightButton} icon={faChevronRight} onClick={handleRightClick} />
    </div>
  );
}

export default Carousel;