"use client";

import {
  useMiniKit,
  useAddFrame,
  useOpenUrl,
} from "@coinbase/onchainkit/minikit";
import {
  Name,
  Identity,
  Address,
  Avatar,
  EthBalance,
} from "@coinbase/onchainkit/identity";
import {
  ConnectWallet,
  Wallet,
  WalletDropdown,
  WalletDropdownDisconnect,
} from "@coinbase/onchainkit/wallet";
import { useEffect, useMemo, useState, useCallback } from "react";
import { useAccount } from "wagmi"; // Import useAccount from wagmi
import { Button } from "./components/DemoComponents";
import { Icon } from "./components/DemoComponents";
import { Features } from "./components/DemoComponents";

import GMFeed from "./components/GMFeed";
import PostGM from "./components/PostGM";
import Leaderboard from "./components/Leaderboard";
import StreakCounter from "./components/StreakCounter";

// Define the GMMessage type
interface GMMessage {
  id: number;
  sender: string;
  message: string;
  timestamp: number;
  address: `0x${string}`;
}

export default function App() {
  const { setFrameReady, isFrameReady, context } = useMiniKit();
  // Use useAccount hook to get the connected wallet address
  const { address } = useAccount();
  const walletAddress = address || "";

  const [frameAdded, setFrameAdded] = useState(false);
  const [activeTab, setActiveTab] = useState("home");
  const [gmMessages, setGmMessages] = useState<GMMessage[]>([]);
  const [userStreak, setUserStreak] = useState(0);

  const addFrame = useAddFrame();
  const openUrl = useOpenUrl();

  useEffect(() => {
    if (!isFrameReady) {
      setFrameReady();
    }
  }, [setFrameReady, isFrameReady]);

  const handleAddFrame = useCallback(async () => {
    const frameAdded = await addFrame();
    setFrameAdded(Boolean(frameAdded));
  }, [addFrame]);

  // Prototype: handle posting a GM
  const handlePostGM = (message: string) => {
    if (!walletAddress) {
      console.error("No wallet connected");
      return;
    }
    if (!message.trim()) return;

    const newGM: GMMessage = {
      id: gmMessages.length + 1,
      sender: `${walletAddress.substring(0, 6)}...${walletAddress.substring(38)}`,
      message,
      timestamp: Date.now(),
      address: walletAddress as `0x${string}`,
    };

    setGmMessages([newGM, ...gmMessages]);
    setUserStreak((prev) => prev + 1);
  };

  const saveFrameButton = useMemo(() => {
    if (context && !context.client.added) {
      return (
        <Button
          variant="ghost"
          size="sm"
          onClick={handleAddFrame}
          className="text-[var(--app-accent)] p-4"
          icon={<Icon name="plus" size="sm" />}
        >
          Save Frame
        </Button>
      );
    }

    if (frameAdded) {
      return (
        <div className="flex items-center space-x-1 text-sm font-medium text-[#0052FF] animate-fade-out">
          <Icon name="check" size="sm" className="text-[#0052FF]" />
          <span>Saved</span>
        </div>
      );
    }

    return null;
  }, [context, frameAdded, handleAddFrame]);

  return (
    <div className="flex flex-col min-h-screen font-sans text-[var(--app-foreground)] mini-app-theme from-[var(--app-background)] to-[var(--app-gray)]">
      <div className="w-full max-w-md mx-auto px-4 py-3">
        <header className="flex justify-between items-center mb-3 h-11">
          <div>
            <div className="flex items-center space-x-2">
              <Wallet className="z-10">
                <ConnectWallet>
                  <Name className="text-inherit" />
                </ConnectWallet>
                <WalletDropdown>
                  <Identity className="px-4 pt-3 pb-2" hasCopyAddressOnClick>
                    <Avatar />
                    <Name />
                    <Address />
                    <EthBalance />
                  </Identity>
                  <WalletDropdownDisconnect />
                </WalletDropdown>
              </Wallet>
            </div>
          </div>
          <div>{saveFrameButton}</div>
        </header>

        <div className="flex justify-around mb-4 border-b">
          <Button
            variant={activeTab === "home" ? "primary" : "ghost"}
            size="sm"
            onClick={() => setActiveTab("home")}
          >
            Home
          </Button>
          <Button
            variant={activeTab === "feed" ? "primary" : "ghost"}
            size="sm"
            onClick={() => setActiveTab("feed")}
          >
            GM Feed
          </Button>
          <Button
            variant={activeTab === "leaderboard" ? "primary" : "ghost"}
            size="sm"
            onClick={() => setActiveTab("leaderboard")}
          >
            Leaderboard
          </Button>
        </div>

        <main className="flex-1">
          {activeTab === "home" && (
            <div className="space-y-4">
              <div className="text-center py-4">
                <h1 className="text-2xl font-bold text-[var(--primary)]">GM Board</h1>
                <p className="text-[var(--app-foreground-muted)]">Share your daily GM with the world</p>
              </div>

              <StreakCounter streak={userStreak} />

              <PostGM onPost={handlePostGM} />

              <div className="mt-6">
                <h2 className="text-lg font-semibold mb-3">Recent GMs</h2>
                <GMFeed messages={gmMessages.slice(0, 3)} />
                <div className="text-center mt-3">
                  <Button 
                    variant="ghost" 
                    size="sm" 
                    onClick={() => setActiveTab("feed")}
                  >
                    View All
                  </Button>
                </div>
              </div>
            </div>
          )}

          {activeTab === "feed" && (
            <div>
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-lg font-semibold">GM Feed</h2>
                <Button 
                  variant="primary" 
                  size="sm"
                  onClick={() => setActiveTab("home")}
                  icon={<Icon name="plus" size="sm" />}
                >
                  Post GM
                </Button>
              </div>
              <GMFeed messages={gmMessages} />
            </div>
          )}

          {activeTab === "leaderboard" && (
            <div>
              <h2 className="text-lg font-semibold mb-4">GM Leaderboard</h2>
              <Leaderboard />
            </div>
          )}

          {activeTab === "features" && <Features setActiveTab={setActiveTab} />}
        </main>

        <footer className="mt-2 pt-4 flex justify-center">
          <Button
            variant="ghost"
            size="sm"
            className="text-[var(--ock-text-foreground-muted)] text-xs"
            onClick={() => openUrl("https://base.org/builders/minikit")}
          >
            Built on Base with MiniKit
          </Button>
        </footer>
      </div>
    </div>
  );
}