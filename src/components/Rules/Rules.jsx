import styles from "./Rules.module.css";

const Rules = ({ onClose }) => {
  return (
    <div className={styles.overlay}>
      <div className={styles.modal}>
        <button className={styles.closeBtn} onClick={onClose}>
          X
        </button>
        <h2>Game Rules</h2>
        <ul>
          <li>Rock beats scissors, scissors beat paper, and paper beats rock.</li>
          <li>Agree ahead of time whether you'll count off "rock, paper, scissors, shoot" or just "rock, paper, scissors."</li>
          <li>Use rock, paper, scissors to settle minor decisions or simply play to pass the time</li>
          <li>If both players lay down the same hand, each player lays down another hand</li>
        </ul>
      </div>
    </div>
  );
};

export default Rules;
