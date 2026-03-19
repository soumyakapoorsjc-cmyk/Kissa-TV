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
    <>
      <div
        className="fixed inset-0 bg-background/80 z-40"
        onClick={onClose}
      />

      <div className="fixed bottom-0 left-0 right-0 z-50 glass-effect rounded-t-2xl p-6 max-w-lg mx-auto">
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-display font-extrabold text-foreground text-xl">
            Unlock Full Story
          </h2>
          <button
            onClick={onClose}
            className="p-2 glass-effect rounded-full text-muted-foreground hover:text-foreground"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <p className="text-muted-foreground font-body text-sm mb-4">
          You&apos;ve enjoyed the free episodes of{" "}
          <span className="text-foreground font-display font-semibold">
            {storyTitle}
          </span>
          . Choose a plan to continue:
        </p>

        <div className="space-y-3 mb-4">
          <button
            onClick={() => setSelectedPlan("EPISODE_PACK")}
            className={`w-full rounded-xl p-4 text-left bg-secondary border border-border transition-all hover:scale-[1.02] active:scale-[0.98] hover:border-primary/50 ${
              selectedPlan === "EPISODE_PACK"
                ? "!border-primary bg-primary/10"
                : ""
            }`}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div
                  className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                    selectedPlan === "EPISODE_PACK"
                      ? "bg-primary/20"
                      : "bg-muted"
                  }`}
                >
                  <Zap
                    className={`w-5 h-5 ${selectedPlan === "EPISODE_PACK" ? "text-primary" : "text-muted-foreground"}`}
                  />
                </div>
                <div>
                  <h3 className="font-display font-bold text-foreground text-sm">
                    Episode Pack
                  </h3>
                  <p className="text-muted-foreground text-[10px] font-body">
                    Unlock next batch of episodes
                  </p>
                </div>
              </div>
              <div className="text-right">
                <span className="font-display font-extrabold text-foreground text-2xl">
                  ₹50
                </span>
              </div>
            </div>
          </button>

          <button
            onClick={() => setSelectedPlan("FULL_ACCESS")}
            className={`w-full relative rounded-xl p-4 text-left transition-all hover:scale-[1.02] active:scale-[0.98] ${
              selectedPlan === "FULL_ACCESS"
                ? "bg-primary/10 border border-primary"
                : "bg-secondary border border-border hover:border-primary/50"
            }`}
          >
            <span className="absolute -top-2 right-3 bg-primary text-primary-foreground text-[10px] font-display font-bold px-2 py-0.5 rounded-full">
              BEST VALUE
            </span>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div
                  className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                    selectedPlan === "FULL_ACCESS"
                      ? "bg-primary/20"
                      : "bg-muted"
                  }`}
                >
                  <Crown
                    className={`w-5 h-5 ${selectedPlan === "FULL_ACCESS" ? "text-primary" : "text-muted-foreground"}`}
                  />
                </div>
                <div>
                  <h3 className="font-display font-bold text-foreground text-sm">
                    Full Access
                  </h3>
                  <p className="text-muted-foreground text-[10px] font-body">
                    All episodes, unlimited replay
                  </p>
                </div>
              </div>
              <div className="text-right">
                <span className="font-display font-extrabold text-foreground text-2xl">
                  ₹300
                </span>
              </div>
            </div>
            <div className="mt-3 grid gap-1">
              {[
                "All episodes unlocked",
                "No interruptions",
                "Replay any episode",
              ].map((feature) => (
                <div
                  key={feature}
                  className="flex items-center gap-2 text-muted-foreground text-xs font-body"
                >
                  <Check className="w-3 h-3 text-green-400" />
                  {feature}
                </div>
              ))}
            </div>
          </button>
        </div>

        <button
          onClick={handlePurchase}
          disabled={processing}
          className="w-full py-3.5 rounded-xl bg-primary text-primary-foreground font-display font-bold text-base flex items-center justify-center gap-2 animate-pulse-glow disabled:opacity-50"
        >
          {processing
            ? "Processing..."
            : `Pay ₹${selectedPlan === "FULL_ACCESS" ? "300" : "50"} & Continue`}
        </button>

        <p className="text-center text-muted-foreground/50 text-xs font-body mt-4">
          Secure payment · Instant access · No subscription
        </p>
      </div>
    </>
  );
}
