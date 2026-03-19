import { useState, useEffect } from "react";
import Header from "./components/Header/Header";
import GameBoard from "./components/GameBoard/GameBoard";
import Result from "./components/Result/Result";
import Celebration from "./components/Celebration/Celebration";
import Rules from "./components/Rules/Rules";

function App() {
  const [userScore, setUserScore] = useState(0);
  const [computerScore, setComputerScore] = useState(0);
  const [screen, setScreen] = useState("game");
  const [resultData, setResultData] = useState(null);
  const [showRules, setShowRules] = useState(false);

  // load from localStorage
  useEffect(() => {
    setUserScore(Number(localStorage.getItem("userScore")) || 0);
    setComputerScore(Number(localStorage.getItem("computerScore")) || 0);
  }, []);

  // save to localStorage
  useEffect(() => {
    localStorage.setItem("userScore", userScore);
    localStorage.setItem("computerScore", computerScore);
  }, [userScore, computerScore]);

  return (
    <div>
      <Header userScore={userScore} computerScore={computerScore} />

      {screen === "game" && (
        <GameBoard
          setUserScore={setUserScore}
          setComputerScore={setComputerScore}
          setScreen={setScreen}
          setResultData={setResultData}
        />
      )}

      {/* ✅ SAFE RENDER */}
      {screen === "result" && resultData && (
        <Result resultData={resultData} setScreen={setScreen} />
      )}

      {screen === "celebration" && (
        <Celebration setScreen={setScreen} />
      )}

      {showRules && <Rules onClose={() => setShowRules(false)} />}
      <div className="bottom-right-container">
        {screen === "result" && resultData?.result === "win" && (
          <button
            className="next-global-btn"
            onClick={() => setScreen("celebration")}
          >
            NEXT
          </button>
        )}
        <button 
          className="rules-global-btn" 
          onClick={() => setShowRules(true)}
        >
          RULES
        </button>
      </div>
    </div>
  );
}

export default App;