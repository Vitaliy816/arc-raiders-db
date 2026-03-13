import styles from "./Spinner.module.css";

export default function Spinner({ message = "Loading..." }) {
  return (
    <div className={styles.wrap}>
      <div className={styles.ring}></div>
      <p className={styles.msg}>{message}</p>
    </div>
  );
}
