import type { MerchantProfile } from "@/lib/types";

/**
 * Revenue lost to false declines (monthly)
 * falseDeclineRevenue = monthlyVolume × falseDeclineRate
 */
export function falseDeclineRevenue(profile: MerchantProfile): number {
  return profile.monthlyVolume * profile.falseDeclineRate;
}

/**
 * Revenue recovered from authorization boost
 * recoveredRevenueBoost = monthlyVolume × (optimizedAuthRate - currentAuthRate)
 */
export function recoveredRevenueBoost(profile: MerchantProfile): number {
  return (
    profile.monthlyVolume *
    (profile.optimized.authRateWithBoost - profile.currentAuthRate)
  );
}

/**
 * Additional revenue recovered from retries (on top of boost)
 * recoveredRevenueRetries = monthlyVolume × (retriedAuthRate - optimizedAuthRate)
 */
export function recoveredRevenueRetries(profile: MerchantProfile): number {
  return (
    profile.monthlyVolume *
    (profile.optimized.authRateWithRetries - profile.optimized.authRateWithBoost)
  );
}

/**
 * Approximate number of lost transactions per month (false declines)
 * lostTransactions = (monthlyVolume / avgTransactionValue) × falseDeclineRate
 */
export function lostTransactions(profile: MerchantProfile): number {
  return (
    (profile.monthlyVolume / profile.avgTransactionValue) *
    profile.falseDeclineRate
  );
}

/**
 * Total recoverable revenue per month (boost + retries)
 */
export function totalRecoverableMonthly(profile: MerchantProfile): number {
  return recoveredRevenueBoost(profile) + recoveredRevenueRetries(profile);
}

/**
 * Revenue recovered from fraud calibration (fewer false declines)
 * recoveredRevenueFraudCalibration = monthlyVolume × (currentFalseDeclineRate - optimizedFalseDeclineRate)
 */
export function recoveredRevenueFraudCalibration(
  profile: MerchantProfile
): number {
  return (
    profile.monthlyVolume *
    (profile.falseDeclineRate - profile.optimized.falseDeclineRateOptimized)
  );
}
