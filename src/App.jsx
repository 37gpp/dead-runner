import { useState } from "react";
import StartScreen from "./components/StartScreen";
import GamePage from "./components/GamePage";

function App() {
  const [screen, setScreen] = useState("start");

  return (
    <>
      {screen === "start" && <StartScreen onStart={() => setScreen("game")} />}
      {screen === "game" && <GamePage />}
    </>
  );
}

export default App;
