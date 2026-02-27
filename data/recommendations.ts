import type { RecommendationsByVertical } from "@/lib/types";

export const recommendations: RecommendationsByVertical = {
  ecommerce: [
    {
      action: "Switch fraud threshold from Strict → Balanced",
      impact: "Recover ~$8,200/mo in false declines",
      effort: "Low",
      why:
        "Strict thresholds block marginal transactions that are overwhelmingly legitimate. Balanced mode uses real-time risk scoring to approve more without increasing fraud.",
    },
    {
      action: "Enable smart retries for soft declines",
      impact: "Lift auth rate by ~2.3 percentage points",
      effort: "Low",
      why:
        "Soft declines like 'insufficient funds' or 'try again' are often temporary. Retrying through alternative networks within milliseconds recovers ~60% of these.",
    },
    {
      action: "Add local acquiring for top 3 international markets",
      impact: "Reduce cross-border decline rate by ~15%",
      effort: "Medium",
      why:
        "Cross-border transactions decline at 2-3x the rate of domestic. Routing through local acquirers in your top markets treats the payment as domestic.",
    },
  ],
  saas: [
    {
      action: "Implement smart dunning for failed subscription renewals",
      impact: "Recover ~$14,500/mo in involuntary churn",
      effort: "Low",
      why:
        "Most failed renewals are card-related, not cancellations. Retrying at optimal times with updated card details through network tokenization recovers the majority.",
    },
    {
      action: "Switch to adaptive fraud scoring",
      impact: "Reduce false declines by ~63%",
      effort: "Low",
      why:
        "Subscription businesses have predictable patterns. Adaptive scoring learns your customer base and stops flagging legitimate renewals from known users.",
    },
    {
      action: "Enable account updater for stored credentials",
      impact: "Prevent ~4.2% of involuntary churn",
      effort: "Medium",
      why:
        "When cards expire or get reissued, account updater automatically fetches new details from the network - no customer action needed.",
    },
  ],
  marketplace: [
    {
      action: "Segment fraud rules by seller risk tier",
      impact: "Reduce false declines by ~41% for trusted sellers",
      effort: "Medium",
      why:
        "One-size-fits-all fraud rules over-block on your established sellers. Tiered risk scoring applies stricter rules only where they're needed.",
    },
    {
      action: "Enable smart retries with network-level optimization",
      impact: "Lift auth rate by ~3.1 percentage points",
      effort: "Low",
      why:
        "Marketplace transactions often span regions and card types. Network-level retry routing finds the optimal path for each transaction in real time.",
    },
    {
      action: "Implement buyer trust scoring",
      impact: "Recover ~$22,000/mo from returning buyer declines",
      effort: "Medium",
      why:
        "Returning buyers with successful purchase history are extremely low risk. Trust scoring fast-tracks their transactions and eliminates unnecessary friction.",
    },
  ],
};
