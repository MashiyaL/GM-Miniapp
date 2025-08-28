interface StreakCounterProps {
  streak: number;
}

export default function StreakCounter({ streak }: StreakCounterProps) {
  return (
    <div className="bg-gradient-to-r from-[var(--primary)] to-[var(--secondary)] text-white p-3 rounded-lg text-center">
      <h3 className="text-sm font-medium">Your GM Streak</h3>
      <div className="text-3xl font-bold my-2">{streak} days</div>
      <p className="text-xs opacity-80">Keep it going!</p>
    </div>
  );
}