import styles from "../style.module.css";

export default function Button({ label, onClick }) {
  return (
    <button className={styles.button} onClick={() => onClick(label)}>
      {label}
    </button>
  );
}
