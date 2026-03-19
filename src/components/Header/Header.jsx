import styles from "./Header.module.css";

const Header = ({ userScore, computerScore }) => {
  return (
    <div className={styles.header}>
      <div className={styles.title}>
        ROCK <br /> PAPER <br /> SCISSORS
      </div>

      <div className={styles.scoreContainer}>
        <div className={styles.scoreBox}>
          <p>COMPUTER SCORE</p>
          <h2>{computerScore}</h2>
        </div>

        <div className={styles.scoreBox}>
          <p>YOUR SCORE</p>
          <h2>{userScore}</h2>
        </div>
      </div>
    </div>
  );
};

export default Header;