type TimerDisplayProps = {
  remainingTime: number;
};

function TimerDisplay({ remainingTime }: TimerDisplayProps) {
  const minutes = Math.trunc(remainingTime / 60);
  const seconds = remainingTime - minutes * 60;

  const formattedRemainingTime = `${String(minutes).padStart(2, "0")} : ${String(seconds).padStart(2, "0")}`;

  return <h2>{formattedRemainingTime}</h2>;
}

export default TimerDisplay;
