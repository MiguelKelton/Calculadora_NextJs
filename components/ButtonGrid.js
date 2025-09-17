import Button from "./Button";
import styles from "../style.module.css";

export default function ButtonGrid({ onButtonClick }) {
  const buttons = [
    "7","8","9","/",
    "4","5","6","*",
    "1","2","3","-",
    "0",".","=","+",
    "C"
  ];

  return (
    <div className={styles.grid}>
      {buttons.map((btn, index) => (
        <Button key={index} label={btn} onClick={onButtonClick} />
      ))}
    </div>
  );
}
