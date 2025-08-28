import { Avatar } from "@coinbase/onchainkit/identity";

interface GMMessage {
  id: number;
  sender: string;
  message: string;
  timestamp: number;
  address: `0x${string}`; // Enforce the correct address format
}

interface GMFeedProps {
  messages: GMMessage[];
}

export default function GMFeed({ messages }: GMFeedProps) {
  return (
    <div className="space-y-3">
      {messages.map((msg) => (
        <div key={msg.id} className="p-3 bg-[var(--app-background)] rounded-lg border">
          <div className="flex items-start space-x-2">
            <Avatar address={msg.address} className="h-8 w-8" />
            <div className="flex-1">
              <div className="flex justify-between items-start">
                <span className="font-medium text-sm">{msg.sender}</span>
                <span className="text-xs text-[var(--app-foreground-muted)]">
                  {new Date(msg.timestamp).toLocaleTimeString()}
                </span>
              </div>
              <p className="mt-1 text-sm">{msg.message}</p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}