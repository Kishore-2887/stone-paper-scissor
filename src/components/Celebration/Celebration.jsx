import styles from "./Celebration.module.css";

const Celebration = ({ setScreen }) => {
  return (
    <div className={styles.container}>
      <div className={styles.trophyWrapper}>
        <p className={styles.trophy}>🏆</p>
        <span className={`${styles.star} ${styles.star1}`}>⭐</span>
        <span className={`${styles.star} ${styles.star2}`}>⭐</span>
        <span className={`${styles.star} ${styles.star3}`}>⭐</span>
        <span className={`${styles.star} ${styles.star4}`}>⭐</span>
        <span className={`${styles.star} ${styles.star5}`}>⭐</span>
      </div>
      <h1>HURRAY!!</h1>
      <p>YOU WON THE GAME</p>
      <button onClick={() => setScreen("game")}>PLAY AGAIN</button>
    </div>
  );
};

export default Celebration;