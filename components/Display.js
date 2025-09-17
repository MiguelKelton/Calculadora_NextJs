import styles from "../style.module.css";

export default function Display({ value }) {
  return (
    <div className={styles.display}>
      {value}
    </div>
  );
}
