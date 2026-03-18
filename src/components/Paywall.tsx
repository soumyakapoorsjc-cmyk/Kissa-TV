"use client";

import { X, Crown, Zap, Check } from "lucide-react";
import { useState } from "react";

interface PaywallProps {
  storyTitle: string;
  storyId: string;
  onClose: () => void;
  onPurchase: (paymentType: string) => void;
}

export function Paywall({
  storyTitle,
  storyId,
  onClose,
  onPurchase,
}: PaywallProps) {
  const [selectedPlan, setSelectedPlan] = useState<string>("FULL_ACCESS");
  const [processing, setProcessing] = useState(false);

  const handlePurchase = async () => {
    setProcessing(true);
    try {
      const res = await fetch("/api/payments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          storyId,
          paymentType: selectedPlan,
          userId: "demo-user",
        }),
      });
      if (res.ok) {
        onPurchase(selectedPlan);
      }
    } catch {
      // handle error
    } finally {
      setProcessing(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/70 backdrop-blur-sm sm:items-center">
      <div className="w-full max-w-md rounded-t-3xl bg-surface p-6 sm:rounded-3xl">
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-xl font-bold text-white">Unlock Full Story</h2>
          <button
            onClick={onClose}
            className="rounded-full bg-white/10 p-2 text-gray-400 hover:text-white transition-colors"
          >
            <X size={18} />
          </button>
        </div>

        <p className="mb-6 text-sm text-gray-400">
          You&apos;ve enjoyed the free episodes of{" "}
          <span className="font-semibold text-white">{storyTitle}</span>.
          Continue watching by choosing a plan:
        </p>

        <div className="mb-6 space-y-3">
          <button
            onClick={() => setSelectedPlan("EPISODE_PACK")}
            className={`w-full rounded-2xl border-2 p-4 text-left transition-all ${
              selectedPlan === "EPISODE_PACK"
                ? "border-accent bg-accent/10"
                : "border-border bg-card-bg hover:border-border/80"
            }`}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div
                  className={`rounded-xl p-2 ${selectedPlan === "EPISODE_PACK" ? "bg-accent/20" : "bg-white/10"}`}
                >
                  <Zap
                    size={20}
                    className={
                      selectedPlan === "EPISODE_PACK"
                        ? "text-accent"
                        : "text-gray-400"
                    }
                  />
                </div>
                <div>
                  <h3 className="font-bold text-white">Episode Pack</h3>
                  <p className="text-xs text-gray-400">
                    Unlock next batch of episodes
                  </p>
                </div>
              </div>
              <div className="text-right">
                <span className="text-2xl font-extrabold text-white">₹50</span>
                <p className="text-[10px] text-gray-500">one-time</p>
              </div>
            </div>
          </button>

          <button
            onClick={() => setSelectedPlan("FULL_ACCESS")}
            className={`relative w-full rounded-2xl border-2 p-4 text-left transition-all ${
              selectedPlan === "FULL_ACCESS"
                ? "border-accent bg-accent/10"
                : "border-border bg-card-bg hover:border-border/80"
            }`}
          >
            <div className="absolute -top-2.5 right-4 rounded-full bg-accent px-3 py-0.5 text-[10px] font-bold text-white">
              BEST VALUE
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div
                  className={`rounded-xl p-2 ${selectedPlan === "FULL_ACCESS" ? "bg-accent/20" : "bg-white/10"}`}
                >
                  <Crown
                    size={20}
                    className={
                      selectedPlan === "FULL_ACCESS"
                        ? "text-accent"
                        : "text-gray-400"
                    }
                  />
                </div>
                <div>
                  <h3 className="font-bold text-white">Full Access</h3>
                  <p className="text-xs text-gray-400">
                    All episodes, unlimited replay
                  </p>
                </div>
              </div>
              <div className="text-right">
                <span className="text-2xl font-extrabold text-white">
                  ₹300
                </span>
                <p className="text-[10px] text-gray-500">one-time</p>
              </div>
            </div>
            <div className="mt-3 space-y-1.5">
              {[
                "All episodes unlocked",
                "No interruptions",
                "Replay any episode",
              ].map((feature) => (
                <div
                  key={feature}
                  className="flex items-center gap-2 text-xs text-gray-300"
                >
                  <Check size={12} className="text-green-400" />
                  {feature}
                </div>
              ))}
            </div>
          </button>
        </div>

        <button
          onClick={handlePurchase}
          disabled={processing}
          className="w-full rounded-2xl bg-accent py-4 text-sm font-bold text-white transition-all hover:bg-accent-light disabled:opacity-50 shadow-lg shadow-accent/30"
        >
          {processing
            ? "Processing..."
            : `Pay ₹${selectedPlan === "FULL_ACCESS" ? "300" : "50"} & Continue Watching`}
        </button>

        <p className="mt-3 text-center text-[10px] text-gray-500">
          Secure payment · Instant access · No subscription
        </p>
      </div>
    </div>
  );
}
