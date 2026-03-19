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
    <div className="min-h-screen bg-background pb-20">
      <header className="px-4 pt-4 pb-4">
        <h1 className="font-display font-extrabold text-foreground text-2xl">
          Profile
        </h1>
      </header>

      {/* User card */}
      <div className="mx-4 mb-6 rounded-xl bg-secondary border border-border p-5">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center">
            <User className="w-8 h-8 text-primary" />
          </div>
          <div>
            <h2 className="font-display font-bold text-foreground text-lg">
              {user?.name || "Guest User"}
            </h2>
            <p className="text-muted-foreground font-body text-sm">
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
            color: "text-primary",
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
            className="rounded-xl bg-secondary border border-border p-4 text-center"
          >
            <Icon className={`w-5 h-5 mx-auto mb-1 ${color}`} />
            <p className="font-display font-extrabold text-foreground text-lg">
              {value}
            </p>
            <p className="text-muted-foreground text-[10px] font-body">
              {label}
            </p>
          </div>
        ))}
      </div>

      {/* Continue watching */}
      {progress.length > 0 && (
        <div className="mx-4 mb-6">
          <h3 className="font-display font-bold text-foreground text-base mb-3">
            Continue Watching
          </h3>
          <div className="space-y-2">
            {progress
              .filter((p) => p.completedEpisodes < p.story.totalEpisodes)
              .map((p) => (
                <Link
                  key={p.id}
                  href={`/story/${p.story.id}`}
                  className="w-full flex items-center gap-3 p-3 rounded-lg transition-colors bg-secondary hover:bg-muted"
                >
                  <div
                    className="h-14 w-10 flex-shrink-0 rounded-lg bg-cover bg-center overflow-hidden"
                    style={{
                      backgroundImage: `url(${p.story.coverImage})`,
                      backgroundColor: "hsl(var(--muted))",
                    }}
                  />
                  <div className="text-left flex-1 min-w-0">
                    <div className="flex items-center gap-1.5">
                      <h4 className="font-display font-bold text-foreground text-sm truncate">
                        {p.story.title}
                      </h4>
                      {p.story.type === "INTERACTIVE" && (
                        <Sparkles className="w-3 h-3 text-primary flex-shrink-0" />
                      )}
                    </div>
                    <p className="text-muted-foreground text-[10px] font-body">
                      Ep {p.completedEpisodes + 1} of {p.story.totalEpisodes}
                    </p>
                    <div className="w-full h-1 bg-foreground/10 rounded-full mt-1 overflow-hidden">
                      <div
                        className="h-full bg-primary rounded-full"
                        style={{
                          width: `${(p.completedEpisodes / p.story.totalEpisodes) * 100}%`,
                        }}
                      />
                    </div>
                  </div>
                  <ChevronRight className="w-4 h-4 text-muted-foreground" />
                </Link>
              ))}
          </div>
        </div>
      )}

      {/* Payment history */}
      {payments.length > 0 && (
        <div className="mx-4 mb-6">
          <h3 className="font-display font-bold text-foreground text-base mb-3 flex items-center gap-2">
            <CreditCard className="w-4 h-4 text-green-400" />
            Purchase History
          </h3>
          <div className="space-y-2">
            {payments.map((payment) => (
              <div
                key={payment.id}
                className="flex items-center justify-between rounded-xl bg-secondary border border-border p-3"
              >
                <div>
                  <p className="font-display font-semibold text-foreground text-sm">
                    {payment.story.title}
                  </p>
                  <p className="text-muted-foreground text-[10px] font-body">
                    {payment.paymentType === "FULL_ACCESS"
                      ? "Full Access"
                      : "Episode Pack"}
                  </p>
                </div>
                <span className="font-display font-bold text-green-400 text-sm">
                  ₹{payment.amount}
                </span>
              </div>
            ))}
            <div className="rounded-xl bg-secondary border border-border p-3 text-center">
              <p className="text-muted-foreground text-xs font-body">
                Total Spent:{" "}
                <span className="font-display font-bold text-foreground">
                  ₹{totalSpent}
                </span>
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
            className="flex items-center gap-3 border-b border-border py-4 transition-colors hover:text-primary"
          >
            <Icon className="w-5 h-5 text-muted-foreground" />
            <span className="flex-1 text-foreground font-body text-sm">
              {label}
            </span>
            <ChevronRight className="w-4 h-4 text-muted-foreground" />
          </Link>
        ))}
      </div>

      <div className="text-center text-muted-foreground/50 text-xs font-body mt-4 pb-4">
        Kissa<span className="text-primary">TV</span> v1.0 · Made with ❤️
      </div>
    </div>
  );
}
