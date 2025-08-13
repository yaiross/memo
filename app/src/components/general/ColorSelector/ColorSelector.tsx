// import styles from './ColorSelector.module.scss';
// import { faPen } from '@fortawesome/free-solid-svg-icons';
// import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
// import useColorSelector from "./useColorSelector";

// interface ColorSelectorProps {
//   onChange: (color: string) => void;
// }

// function ColorSelector({ onChange }: ColorSelectorProps) {
//   const {
//     colors,
//     selectedColor,
//     handleSelectColorFromPalete
//   } = useColorSelector();

//   return (
//     <div className={styles.ColorSelector}>
//       <div className={styles.colorPalette}>
//         {colors.map((color, index) => (
//           <button
//             className={`${styles.colorIcon} ${color === selectedColor && styles.active}`}
//             style={{ color: color, background: color }}
//             key={index}
//             onClick={onChange(color)}>
//           </button>

//         ))}
//         <div className={styles.rgbColorSelectorContainer}>
//           {/* {<input type="color" id="colorPicker" name="colorPicker" className={styles.rgbSelector}
//             onChange={(e) => {
//               const color: string = e.target.value;
//               setSelectedColor(e.target.value);
//               onChange(color);
//             }}>
//           </input>} */}
//           <div className={styles.circle} style={{ background: selectedColor }} />
//           <label htmlFor="colorPicker" className={styles.pen}><FontAwesomeIcon icon={faPen} /></label>
//         </div>
//       </div>
//     </div>
//   );
// }

// export default ColorSelector;