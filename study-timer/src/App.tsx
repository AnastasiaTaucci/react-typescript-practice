import { useState } from "react";
import TimerDisplay from "./components/TimerDisplay";
import TimerOptions from "./components/TimerOptions";

function App() {
  const [duration, setDuration] = useState(25);
  const [remainingTime, setRemainingTime] = useState(duration * 60);
  const [isRunning, setIsRunning] = useState(false);

  function handleDurationChange(newDuration: number) {
    setDuration(newDuration);
    setRemainingTime(newDuration * 60);
    setIsRunning(false);
  }

  return (
    <>
      <h1>Study Timer</h1>
      <TimerDisplay remainingTime={remainingTime} />
      <TimerOptions onDurationChange={handleDurationChange} />
    </>
  );
}

export default App;
