import styles from "./GameBoard.module.css";
import { IconRock, IconPaper, IconScissors } from "../icons";

const GameBoard = ({ setUserScore, setComputerScore, setScreen, setResultData }) => {

  const choices = ["rock", "paper", "scissors"];

  const random = () => choices[Math.floor(Math.random() * 3)];

  const winner = (u, c) => {
    if (u === c) return "tie";
    if (
      (u === "rock" && c === "scissors") ||
      (u === "paper" && c === "rock") ||
      (u === "scissors" && c === "paper")
    ) return "win";
    return "lose";
  };

  const play = (choice) => {
    const comp = random();
    const result = winner(choice, comp);

    if (result === "win") setUserScore(p => p + 1);
    else if (result === "lose") setComputerScore(p => p + 1);

    setResultData({ userChoice: choice, compChoice: comp, result });

    setTimeout(() => setScreen("result"), 300);
  };

  return (
    <div className={styles.container}>

      {/* TRIANGLE */}
      <svg className={styles.triangleLine} width="400" height="350">
        <line x1="65" y1="65" x2="335" y2="65" />
        <line x1="65" y1="65" x2="200" y2="285" />
        <line x1="335" y1="65" x2="200" y2="285" />
      </svg>

      {/* BUTTONS */}
      <button onClick={() => play("rock")} className={`${styles.circle} ${styles.rock}`}>
        <IconRock />
      </button>

      <button onClick={() => play("scissors")} className={`${styles.circle} ${styles.scissors}`}>
        <IconScissors />
      </button>

      <button onClick={() => play("paper")} className={`${styles.circle} ${styles.paper}`}>
        <IconPaper />
      </button>

    </div>
  );
};

export default GameBoard;