import { create } from "zustand";

export type SubscriptionStatus = "active" | "trialing" | "past_due" | "canceled" | "none";
export type PlanId = "starter" | "pro" | "lifetime" | null;

interface DiscordConnection {
  id: string;
  username: string;
  avatar: string;
  connectedAt: string;
}

interface UserState {
  // Subscription
  planId: PlanId;
  subscriptionStatus: SubscriptionStatus;
  currentPeriodEnd: string | null;
  // Discord
  discord: DiscordConnection | null;
  // UI
  sidebarCollapsed: boolean;
  // Actions
  setSubscription: (planId: PlanId, status: SubscriptionStatus, periodEnd: string | null) => void;
  setDiscord: (discord: DiscordConnection | null) => void;
  toggleSidebar: () => void;
}

export const useUserStore = create<UserState>((set) => ({
  planId: null,
  subscriptionStatus: "none",
  currentPeriodEnd: null,
  discord: null,
  sidebarCollapsed: false,

  setSubscription: (planId, subscriptionStatus, currentPeriodEnd) =>
    set({ planId, subscriptionStatus, currentPeriodEnd }),

  setDiscord: (discord) => set({ discord }),

  toggleSidebar: () =>
    set((s) => ({ sidebarCollapsed: !s.sidebarCollapsed })),
}));
