import styles from "./Result.module.css";
import { IconRock, IconPaper, IconScissors } from "../icons";

const icons = {
  rock: <IconRock />,
  paper: <IconPaper />,
  scissors: <IconScissors />
};

const Result = ({ resultData, setScreen }) => {
  if (!resultData) return null;

  const { userChoice, compChoice, result } = resultData;

  return (
    <div className={styles.container}>

      {/* LEFT - USER */}
      <div className={styles.side}>
        <p>YOU PICKED</p>
        <div className={`${styles.circleWrapper} ${result === "win" ? styles.winner : ""}`}>
          <div className={`${styles.circle} ${styles[userChoice]}`}>
            {icons[userChoice]}
          </div>
        </div>
      </div>

      {/* CENTER */}
      <div className={styles.center}>
        <h1>
          {result === "win" && "YOU WIN"}
          {result === "lose" && "YOU LOST"}
          {result === "tie" && "TIE UP"}
        </h1>

        {result !== "tie" && <p>AGAINST PC</p>}

        <button onClick={() => setScreen("game")}>
          {result === "tie" ? "REPLAY" : "PLAY AGAIN"}
        </button>
      </div>

      {/* RIGHT - PC */}
      <div className={styles.side}>
        <p>PC PICKED</p>
        <div className={`${styles.circleWrapper} ${result === "lose" ? styles.winner : ""}`}>
          <div className={`${styles.circle} ${styles[compChoice]}`}>
            {icons[compChoice]}
          </div>
        </div>
      </div>

    </div>
  );
};

export default Result;