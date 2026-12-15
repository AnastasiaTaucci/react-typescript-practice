type TimerControlsProps = {
    isRunning: boolean;
    onToggle: () => void;
    onReset: () => void;
}

function TimerControls ({isRunning, onToggle, onReset} : TimerControlsProps) {
    return (
        <div>
            <button onClick={onToggle}>
                { isRunning ? "Pause" : "Start"}
            </button>
            <button onClick={onReset}>Reset</button>
        </div>
    )
}

export default TimerControls;