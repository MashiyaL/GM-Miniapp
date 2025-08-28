import { useState } from "react";
import { Button } from "./DemoComponents";

interface PostGMProps {
  onPost: (message: string) => void;
}

export default function PostGM({ onPost }: PostGMProps) {
  const [message, setMessage] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (message.trim()) {
      onPost(message.trim());
      setMessage("");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white p-4 rounded-lg border">
      <h3 className="font-semibold mb-2">Post your GM</h3>
      <textarea
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        placeholder="Share your daily GM..."
        className="w-full p-2 border rounded-md text-sm mb-2"
        rows={2}
        maxLength={140}
      />
      <div className="flex justify-between items-center">
        <span className="text-xs text-[var(--app-foreground-muted)]">
          {message.length}/140
        </span>
        <Button type="submit" variant="primary" size="sm">
          Post GM
        </Button>
      </div>
    </form>
  );
}