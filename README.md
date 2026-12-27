# 칩 머지 — 웹·앱스토어 출시 패키지

현재 피클 미니앱 스토어에 올라간 **칩 머지 v2**의 독립 배포용 패키지입니다.

## 포함된 파일
- `index.html` — 게임 본체 (그린 PCB / 클린룸 블루 / 네온 아케이드 스킨 3종, 칩 도감·통계, 공유 카드, PWA 등록 포함)
- `manifest.json` — 홈 화면 설치용 PWA 설정
- `sw.js` — 오프라인 캐시 서비스 워커
- `ads-hook.js` — 보상형 광고 연결 자리 (`window.ChipMergeAds`)

---

## 1단계: 웹 무료 배포 (0원)
가장 빠른 방법은 **Cloudflare Pages** 또는 **GitHub Pages**입니다.
1. 이 폴더(`index.html`, `manifest.json`, `sw.js`, `ads-hook.js`)를 새 GitHub 저장소에 올립니다.
2. Cloudflare Pages(무료, 트래픽 무제한) 또는 GitHub Pages에서 해당 저장소를 연결하면 바로 `https://...` 주소가 생깁니다.
3. 폰 Safari/Chrome에서 접속해 "홈 화면에 추가"하면 앱처럼 전체 화면으로 실행됩니다.

## 2단계: Google Play 출시 ($25 평생 1회)
1. [Google Play Console](https://play.google.com/console) 개발자 등록 ($25).
   - *신규 개인 계정은 비공개 테스터 12명 · 14일 연속 테스트 조건이 있습니다.*
2. Capacitor로 패키징:
   ```bash
   npm init -y
   npm install @capacitor/core @capacitor/cli @capacitor/android
   npx cap init "칩 머지" "com.junesick.chipmerge" --web-dir .
   npx cap add android
   npx cap sync
   ```
3. 보상형 광고(AdMob) 연결: `@capacitor-community/admob` 설치 후 `ads-hook.js`의 `showRewardedAd`에 실제 광고 단위 ID를 넣으면 됩니다.
   - 추천 광고 자리: ① 되돌리기 충전 ② 레이저 100% 즉시 충전 ③ 게임 오버 시 이어하기

## 3단계: Apple App Store 출시 ($99/년)
- 구글 플레이 반응이 확인되면 Apple Developer Program($99/년) 등록 후 `@capacitor/ios`로 빌드합니다(Mac + Xcode 필요).
