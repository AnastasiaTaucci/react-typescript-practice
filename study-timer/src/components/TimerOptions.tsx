type TimerOptionsProps = {
  onDurationChange: (newDuration: number) => void;
};

function TimerOptions({ onDurationChange }: TimerOptionsProps) {
  return (
    <div>
      <button onClick={() => onDurationChange(5)}>5 min</button>
      <button onClick={() => onDurationChange(15)}>15 min</button>
      <button onClick={() => onDurationChange(25)}>25 min</button>
    </div>
  );
}

export default TimerOptions;
