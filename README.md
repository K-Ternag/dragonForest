# 드래곤의 숲 · Dragon Forest

별도 빌드 없이 배포하는 한·영 정적 사이트입니다. 한국어가 기본이며 영어는 `en/`에 있습니다. 한국어와 영어 페이지는 각각 앱 프로젝트의 marketing/website와 marketing/website-en 사진 13장에 해당하는 WebP 파일을 사용합니다. 한국어 사진은 assets/, 영어 사진은 assets/en/에 있습니다.

## GitHub Pages 배포

1. 이 폴더 안의 파일과 하위 폴더를 저장소 루트에 올립니다. `.nojekyll`도 포함합니다.
2. Settings → Pages에서 Deploy from a branch와 배포 브랜치의 /(root)를 선택합니다.
## Google Play Console 등록 주소 (체크리스트 13번)

| Play 등록 정보 | 한국어 | English |
| --- | --- | --- |
| 개발자 웹사이트 | https://k-ternag.github.io/dragonForest/ | https://k-ternag.github.io/dragonForest/en/ |
| 개인정보처리방침 | https://k-ternag.github.io/dragonForest/privacy.html | https://k-ternag.github.io/dragonForest/en/privacy.html |
| 이용약관 | https://k-ternag.github.io/dragonForest/terms.html | https://k-ternag.github.io/dragonForest/en/terms.html |
| 지원 | https://k-ternag.github.io/dragonForest/support.html | https://k-ternag.github.io/dragonForest/en/support.html |
| 계정 삭제 요청 | https://k-ternag.github.io/dragonForest/delete-account.html | https://k-ternag.github.io/dragonForest/en/delete-account.html |
| 연락처 | greatryuhg@gmail.com | greatryuhg@gmail.com |

## 공개 전 점검

- Google 로그인과 Firebase 계정의 실제 수집 항목, 서버 기록, 보관 기간을 두 언어의 안내와 대조합니다. 홈페이지는 이메일 작성만 지원합니다. 운영자는 요청자의 계정 소유 여부를 확인하고 해당 사용자의 서버 기록과 관련 개인정보, Firebase 인증 계정을 삭제해야 합니다. 테스트 계정으로 앱 내 탈퇴 경로와 이메일 요청 처리 결과를 각각 확인합니다.
- 시크릿 창에서 공개 주소와 개인정보처리방침을 열어 봅니다. [Google Play 사용자 데이터 정책](https://support.google.com/googleplay/android-developer/answer/10144311?hl=ko)에 따라 앱 내부에도 방침 링크나 본문을 제공하고 Play Console에 공개 URL을 입력합니다.
- 배포용 앱의 광고 사용, 광고 ID, 데이터 보안, 대상 연령과 콘텐츠 등급을 Play Console에서 확인합니다. [Google Mobile Ads SDK 공개 항목](https://developers.google.com/admob/android/privacy/play-data-disclosure)에 따라 대략적 위치, 앱 상호작용, 진단 정보, 기기 식별자의 수집과 공유를 실제 설정과 대조합니다. 출시 지역에 따라 광고 동의 흐름도 점검합니다.
- AdMob을 사용하는 경우 [공식 절차](https://support.google.com/admob/answer/9363762?hl=ko)에 따라 AdMob의 맞춤 판매자 행을 app-ads.txt에 넣습니다. 현재는 주석만 있습니다. 개발자 웹사이트가 프로젝트 경로여도 이 파일은 도메인 루트인 `https://계정명.github.io/app-ads.txt`에서 열려야 합니다. 기존 루트 파일이 있으면 판매자 행만 추가합니다.
- 스토어가 공개되면 [패키지 주소](https://play.google.com/store/apps/details?id=com.dragonia.forest)를 확인하고 site.js의 playListingIsLive를 true로 바꿉니다. 두 언어의 설치 링크가 표시됩니다.
- 한·영 SNS 공유 이미지는 각각 `assets/share-ko.jpg`, `assets/share-en.jpg`입니다. 배포 도메인이나 저장소 경로가 바뀌면 모든 HTML의 `og:image`, `twitter:image` 절대 주소를 함께 변경합니다.
