import { useState, useEffect } from "react";
import TimerDisplay from "./components/TimerDisplay";
import TimerOptions from "./components/TimerOptions";
import TimerControls from "./components/TimerControls";

function App() {
  const [duration, setDuration] = useState(25);
  const [remainingTime, setRemainingTime] = useState(duration * 60);
  const [isRunning, setIsRunning] = useState(false);

  function handleDurationChange(newDuration: number) {
    setDuration(newDuration);
    setRemainingTime(newDuration * 60);
    setIsRunning(false);
  }

  function handleToggle () {
    if (remainingTime === 0) return;

    setIsRunning((prev) => !prev);
  }

  function handleReset() {
    setIsRunning(false);
    setRemainingTime(duration * 60);
  }

  useEffect(() => {
    if (!isRunning || remainingTime === 0) return;

    const timeout = setTimeout(() => {
      setRemainingTime((prev) => prev-1);

      if (remainingTime === 1) {
        setIsRunning(false);
      } 
    }, 1000)

    return () => clearTimeout(timeout);
  }, [isRunning, remainingTime])

  return (
    <>
      <h1>Study Timer</h1>
      <TimerDisplay remainingTime={remainingTime} />
      <TimerOptions onDurationChange={handleDurationChange} />
      <TimerControls isRunning={isRunning} onToggle={handleToggle} onReset={handleReset}/>
    </>
  );
}

export default App;
