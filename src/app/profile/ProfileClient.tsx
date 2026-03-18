"use client";

import {
  User,
  BookOpen,
  Sparkles,
  CreditCard,
  Play,
  ChevronRight,
  Settings,
  HelpCircle,
  LogOut,
} from "lucide-react";
import Link from "next/link";

interface UserData {
  id: string;
  name: string;
  email: string;
  avatarUrl: string | null;
}

interface StoryProgress {
  id: string;
  completedEpisodes: number;
  unlockedUpTo: number;
  hasPaid: boolean;
  story: {
    id: string;
    title: string;
    coverImage: string;
    type: string;
    totalEpisodes: number;
  };
}

interface PaymentRecord {
  id: string;
  amount: number;
  paymentType: string;
  createdAt: Date;
  story: {
    title: string;
  };
}

interface Props {
  user: UserData | null;
  progress: StoryProgress[];
  payments: PaymentRecord[];
  totalChoices: number;
}

export function ProfileClient({
  user,
  progress,
  payments,
  totalChoices,
}: Props) {
  const totalEpisodesWatched = progress.reduce(
    (sum, p) => sum + p.completedEpisodes,
    0
  );
  const totalSpent = payments.reduce((sum, p) => sum + p.amount, 0);

  return (
    <div className="min-h-screen bg-background pt-4">
      <header className="px-4 pb-6">
        <h1 className="text-2xl font-extrabold text-white">Profile</h1>
      </header>

      {/* User card */}
      <div className="mx-4 mb-6 rounded-2xl bg-card-bg p-5 border border-border">
        <div className="flex items-center gap-4">
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-accent/20">
            <User size={28} className="text-accent" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-white">
              {user?.name || "Guest User"}
            </h2>
            <p className="text-sm text-gray-400">
              {user?.email || "Sign in to save progress"}
            </p>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="mx-4 mb-6 grid grid-cols-3 gap-3">
        {[
          {
            icon: Play,
            value: totalEpisodesWatched,
            label: "Episodes",
            color: "text-blue-400",
          },
          {
            icon: Sparkles,
            value: totalChoices,
            label: "Choices Made",
            color: "text-accent",
          },
          {
            icon: BookOpen,
            value: progress.length,
            label: "Stories",
            color: "text-green-400",
          },
        ].map(({ icon: Icon, value, label, color }) => (
          <div
            key={label}
            className="rounded-xl bg-card-bg p-4 text-center border border-border"
          >
            <Icon size={20} className={`mx-auto mb-1 ${color}`} />
            <p className="text-lg font-bold text-white">{value}</p>
            <p className="text-[10px] text-gray-500">{label}</p>
          </div>
        ))}
      </div>

      {/* Continue watching */}
      {progress.length > 0 && (
        <div className="mx-4 mb-6">
          <h3 className="mb-3 text-sm font-bold text-white">
            Continue Watching
          </h3>
          <div className="space-y-2">
            {progress
              .filter((p) => p.completedEpisodes < p.story.totalEpisodes)
              .map((p) => (
                <Link
                  key={p.id}
                  href={`/story/${p.story.id}`}
                  className="flex items-center gap-3 rounded-xl bg-card-bg p-3 transition-all hover:bg-card-hover"
                >
                  <div
                    className="h-14 w-10 flex-shrink-0 rounded-lg bg-cover bg-center"
                    style={{
                      backgroundImage: `url(${p.story.coverImage})`,
                      backgroundColor: "#2a2a2a",
                    }}
                  />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-1.5">
                      <h4 className="text-sm font-semibold text-white truncate">
                        {p.story.title}
                      </h4>
                      {p.story.type === "INTERACTIVE" && (
                        <Sparkles
                          size={12}
                          className="text-accent flex-shrink-0"
                        />
                      )}
                    </div>
                    <p className="text-xs text-gray-500">
                      Ep {p.completedEpisodes + 1} of {p.story.totalEpisodes}
                    </p>
                    <div className="mt-1 h-1 rounded-full bg-white/10 overflow-hidden">
                      <div
                        className="h-full rounded-full bg-accent"
                        style={{
                          width: `${(p.completedEpisodes / p.story.totalEpisodes) * 100}%`,
                        }}
                      />
                    </div>
                  </div>
                  <ChevronRight size={18} className="text-gray-500" />
                </Link>
              ))}
          </div>
        </div>
      )}

      {/* Payment history */}
      {payments.length > 0 && (
        <div className="mx-4 mb-6">
          <h3 className="mb-3 flex items-center gap-2 text-sm font-bold text-white">
            <CreditCard size={16} className="text-green-400" />
            Purchase History
          </h3>
          <div className="space-y-2">
            {payments.map((payment) => (
              <div
                key={payment.id}
                className="flex items-center justify-between rounded-xl bg-card-bg p-3 border border-border"
              >
                <div>
                  <p className="text-sm font-medium text-white">
                    {payment.story.title}
                  </p>
                  <p className="text-xs text-gray-500">
                    {payment.paymentType === "FULL_ACCESS"
                      ? "Full Access"
                      : "Episode Pack"}
                  </p>
                </div>
                <span className="text-sm font-bold text-green-400">
                  ₹{payment.amount}
                </span>
              </div>
            ))}
            <div className="rounded-xl bg-card-bg p-3 border border-border text-center">
              <p className="text-xs text-gray-500">
                Total Spent:{" "}
                <span className="font-bold text-white">₹{totalSpent}</span>
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Menu items */}
      <div className="mx-4 mb-6">
        {[
          { icon: Settings, label: "Settings", href: "#" },
          { icon: HelpCircle, label: "Help & Support", href: "#" },
          { icon: LogOut, label: "Sign Out", href: "#" },
        ].map(({ icon: Icon, label, href }) => (
          <Link
            key={label}
            href={href}
            className="flex items-center gap-3 border-b border-border py-4 transition-colors hover:text-accent"
          >
            <Icon size={18} className="text-gray-400" />
            <span className="flex-1 text-sm text-gray-300">{label}</span>
            <ChevronRight size={16} className="text-gray-600" />
          </Link>
        ))}
      </div>

      <div className="px-4 pb-8 text-center">
        <p className="text-xs text-gray-600">
          Kissa<span className="text-accent">TV</span> v1.0 · Made with ❤️
        </p>
      </div>
    </div>
  );
}
