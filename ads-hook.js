/**
 * Chip Merge Rewarded Ad / Monetization Hook
 *
 * Replace `showRewardedAd(reason)` with your real SDK when shipping:
 * - Google AdMob (via Capacitor @capacitor-community/admob)
 * - Google AdSense / H5 Games Ads (web)
 * - Unity Ads / AppLovin MAX
 *
 * Recommended placements:
 *   1. 'undo_refill'  — 되돌리기 0개일 때 광고 보고 +1
 *   2. 'laser_charge' — 레이저 100% 즉시 충전
 *   3. 'continue_run' — 게임 오버 시 광고 보고 하위 칩 2개 제거 후 이어하기
 */
window.ChipMergeAds = {
  enabled: false, // Set to true after attaching your real ad unit ID
  async showRewardedAd(reason) {
    if (!this.enabled) {
      return { rewarded: false, reason, mode: 'stub' };
    }
    // TODO: integrate AdMob / H5 Games Ads SDK here
    return { rewarded: true, reason, mode: 'live' };
  }
};
