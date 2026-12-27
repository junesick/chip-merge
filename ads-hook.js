/**
 * Chip Merge — Capacitor AdMob Adapter (Banner + Rewarded)
 *
 * AdMob App ID (AndroidManifest.xml용):
 *   ca-app-pub-2216723679537409~8785324952
 *
 * Ad Unit IDs:
 *   - Banner (실제 발급됨):   ca-app-pub-2216723679537409/9140548177
 *   - Rewarded (실제 발급됨): ca-app-pub-2216723679537409/7041356269
 *
 * 주의: 앱 출시·테스트 중에는 IS_TESTING = true로 두어 본인 광고 클릭 정지를 방지하세요.
 */
(function () {
  const ADMOB_APP_ID = 'ca-app-pub-2216723679537409~8785324952';
  const TEST_BANNER_AD_ID = 'ca-app-pub-3940256099942544/6300978111';
  const TEST_REWARDED_AD_ID = 'ca-app-pub-3940256099942544/5224354917';

  const REAL_BANNER_AD_ID = 'ca-app-pub-2216723679537409/9140548177';
  const REAL_REWARDED_AD_ID = 'ca-app-pub-2216723679537409/7041356269';

  const IS_TESTING_BANNER = true; // 프로덕션 릴리스 때 false로 전환
  const IS_TESTING_REWARDED = true; // 프로덕션 릴리스 때 false로 전환

  let initialized = false;

  function getPlugin() {
    return window.Capacitor && window.Capacitor.Plugins && window.Capacitor.Plugins.AdMob
      ? window.Capacitor.Plugins.AdMob
      : null;
  }

  async function ensureInit() {
    if (initialized) return true;
    const AdMob = getPlugin();
    if (!AdMob) return false;
    try {
      await AdMob.initialize({
        requestTrackingAuthorization: false,
        testingDevices: [],
        initializeForTesting: IS_TESTING_BANNER || IS_TESTING_REWARDED
      });
      initialized = true;
      return true;
    } catch (e) {
      console.warn('AdMob init failed', e);
      return false;
    }
  }

  window.ChipMergeAds = {
    appId: ADMOB_APP_ID,
    bannerAdUnitId: REAL_BANNER_AD_ID,
    rewardedAdUnitId: REAL_REWARDED_AD_ID || TEST_REWARDED_AD_ID,
    get isNative() {
      return !!getPlugin();
    },
    async showBanner() {
      const ok = await ensureInit();
      if (!ok) return { shown: false, mode: 'web_stub' };
      const AdMob = getPlugin();
      try {
        await AdMob.showBanner({
          adId: IS_TESTING_BANNER ? TEST_BANNER_AD_ID : REAL_BANNER_AD_ID,
          isTesting: IS_TESTING_BANNER,
          position: 'BOTTOM_CENTER',
          margin: 0
        });
        return { shown: true, mode: IS_TESTING_BANNER ? 'test' : 'live' };
      } catch (e) {
        console.warn('Banner error', e);
        return { shown: false, mode: 'error' };
      }
    },
    async showRewardedAd(reason) {
      const ok = await ensureInit();
      if (!ok) return { rewarded: false, mode: 'web_stub', reason };
      const AdMob = getPlugin();
      try {
        await AdMob.prepareRewardVideoAd({
          adId: IS_TESTING_REWARDED ? TEST_REWARDED_AD_ID : REAL_REWARDED_AD_ID,
          isTesting: IS_TESTING_REWARDED
        });
        const reward = await AdMob.showRewardVideoAd();
        return { rewarded: !!reward, mode: IS_TESTING_REWARDED ? 'test' : 'live', reason };
      } catch (e) {
        console.warn('Rewarded ad error', e);
        return { rewarded: false, mode: 'error', reason };
      }
    }
  };
})();
