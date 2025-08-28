// Mock leaderboard data
const leaderboardData = [
  { rank: 1, address: "0x1234...5678", streak: 42 },
  { rank: 2, address: "0xabcd...efgh", streak: 37 },
  { rank: 3, address: "0x9876...5432", streak: 35 },
  { rank: 4, address: "0x1a2b...3c4d", streak: 28 },
  { rank: 5, address: "0x5e6f...7g8h", streak: 25 },
];

export default function Leaderboard() {
  return (
    <div className="space-y-2">
      {leaderboardData.map((user) => (
        <div key={user.rank} className="flex items-center justify-between p-3 bg-[var(--app-background)] rounded-lg border">
          <div className="flex items-center space-x-3">
            <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold
              ${user.rank === 1 ? 'bg-yellow-100 text-yellow-800' : 
                user.rank === 2 ? 'bg-gray-100 text-gray-800' : 
                user.rank === 3 ? 'bg-orange-100 text-orange-800' : 'bg-blue-100 text-blue-800'}`}>
              {user.rank}
            </div>
            <span className="text-sm">{user.address}</span>
          </div>
          <div className="text-sm font-semibold">{user.streak} days</div>
        </div>
      ))}
    </div>
  );
}