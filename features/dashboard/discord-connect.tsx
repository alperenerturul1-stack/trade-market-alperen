"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { MessageSquare, CheckCircle, Loader2, ExternalLink } from "lucide-react";
import Image from "next/image";

interface DiscordConnection {
  id: string;
  username: string;
  avatar: string;
  connectedAt: string;
}

interface DiscordConnectProps {
  connection: DiscordConnection | null;
}

export function DiscordConnect({ connection }: DiscordConnectProps) {
  const [connecting, setConnecting] = useState(false);

  async function handleConnect() {
    setConnecting(true);
    // OAuth redirect placeholder — replace with real Discord OAuth URL
    // window.location.href = `/api/auth/discord`
    await new Promise((r) => setTimeout(r, 800));
    setConnecting(false);
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.1 }}
      className="flex flex-col gap-4 p-5 rounded-xl border border-border bg-bg-elevated"
    >
      <div className="flex items-center gap-3">
        <div className="flex items-center justify-center w-9 h-9 rounded-lg bg-[#5865F2]/10 border border-[#5865F2]/20">
          <MessageSquare size={16} className="text-[#5865F2]" />
        </div>
        <div className="flex flex-col gap-0.5">
          <span className="text-xs text-text-muted font-mono">Discord</span>
          <span className="text-sm font-semibold text-text-primary font-display">
            {connection ? "Connected" : "Not connected"}
          </span>
        </div>
        {connection && <CheckCircle size={15} className="ml-auto text-accent-green" />}
      </div>

      {connection ? (
        <div className="flex items-center gap-3 p-3 rounded-lg bg-bg-overlay border border-border">
          <div className="relative w-8 h-8 rounded-full overflow-hidden border border-border">
            <Image
              src={`https://cdn.discordapp.com/avatars/${connection.id}/${connection.avatar}.png`}
              alt={connection.username}
              fill
              className="object-cover"
            />
          </div>
          <div className="flex flex-col gap-0.5">
            <span className="text-xs font-medium text-text-primary">{connection.username}</span>
            <span className="text-2xs text-text-muted font-mono">
              Connected {new Date(connection.connectedAt).toLocaleDateString()}
            </span>
          </div>
          <a
            href="https://discord.gg/trademarket"
            target="_blank"
            rel="noopener noreferrer"
            className="ml-auto flex items-center gap-1 text-2xs text-[#5865F2] hover:underline"
          >
            Open <ExternalLink size={9} />
          </a>
        </div>
      ) : (
        <button
          onClick={handleConnect}
          disabled={connecting}
          className="flex items-center justify-center gap-2 py-2 rounded-lg bg-[#5865F2]/10 border border-[#5865F2]/25 text-xs font-semibold text-[#5865F2] hover:bg-[#5865F2]/15 transition-colors duration-200 disabled:opacity-60 disabled:cursor-not-allowed"
        >
          {connecting ? (
            <Loader2 size={13} className="animate-spin" />
          ) : (
            <MessageSquare size={13} />
          )}
          {connecting ? "Redirecting…" : "Connect Discord"}
        </button>
      )}
    </motion.div>
  );
}
