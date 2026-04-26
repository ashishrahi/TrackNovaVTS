import { useMemo } from "react";
import { useSelector } from "react-redux";
import { RootState } from "../redux/store";

/** Ordered tiers: higher index = more features */
export const PLAN_ORDER = ["free", "starter", "standard", "professional", "enterprise"] as const;
export type SubscriptionPlan = (typeof PLAN_ORDER)[number] | string;

function normalizePlan(p: string | null | undefined): string {
  return (p || "free").toLowerCase().trim();
}

/**
 * Resolves the current org subscription plan from user / auth payload.
 */
export function useSubscriptionPlan(): string {
  return useSelector((s: RootState) => {
    const u: Record<string, unknown> | undefined = s.authSlice?.loggedInUser as
      | Record<string, unknown>
      | undefined;
    const sub = u?.subscription as { plan?: string } | undefined;
    if (sub?.plan) return normalizePlan(sub.plan);
    const auth = s.authSlice?.authUserData?.data as Record<string, unknown> | undefined;
    const c = auth?.company as { subscription?: { plan?: string } } | undefined;
    if (c?.subscription?.plan) return normalizePlan(c.subscription.plan);
    return "free";
  });
}

/**
 * `true` if the active plan is at least `minPlan` in the tier list.
 */
export function useHasPlanAtLeast(minPlan: SubscriptionPlan): boolean {
  const plan = useSubscriptionPlan();
  return useMemo(() => {
    const i = PLAN_ORDER.indexOf(normalizePlan(plan) as (typeof PLAN_ORDER)[number]);
    const j = PLAN_ORDER.indexOf(normalizePlan(String(minPlan)) as (typeof PLAN_ORDER)[number]);
    if (i < 0 || j < 0) return i >= 0; // unknown plans: don't lock everything
    return i >= j;
  }, [plan, minPlan]);
}

/** Feature → minimum plan name */
const FEATURE_MIN_PLAN: Record<string, SubscriptionPlan> = {
  advanced_reports: "professional",
  email_campaigns: "standard",
  api_access: "enterprise",
  helpdesk: "starter",
  live_pickups: "standard",
  admin_security: "professional",
};

/**
 * `true` if the subscription allows this feature.
 */
export function useFeature(featureKey: keyof typeof FEATURE_MIN_PLAN | string): boolean {
  const min = FEATURE_MIN_PLAN[featureKey] ?? "free";
  return useHasPlanAtLeast(min);
}
