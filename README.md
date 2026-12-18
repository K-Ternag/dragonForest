# 드래곤의 숲 · Dragon Forest

별도 빌드 없이 배포하는 한·영 정적 사이트입니다. 한국어가 기본이며 영어는 `en/`에 있습니다. 한국어와 영어 페이지는 각각 앱 프로젝트의 marketing/website와 marketing/website-en 사진 13장에 해당하는 WebP 파일을 사용합니다. 한국어 사진은 assets/, 영어 사진은 assets/en/에 있습니다.

## GitHub Pages 배포

1. 이 폴더 안의 파일과 하위 폴더를 저장소 루트에 올립니다. `.nojekyll`도 포함합니다.
2. Settings → Pages에서 Deploy from a branch와 배포 브랜치의 /(root)를 선택합니다.
3. 아래 BASE를 실제 공개 주소로 바꿉니다. 프로젝트 저장소는 `https://계정명.github.io/저장소명/`, 사용자 사이트는 `https://계정명.github.io/` 형식입니다.

| Play 등록 정보 | 한국어 | English |
| --- | --- | --- |
| 개발자 웹사이트 | BASE | BASEen/ |
| 개인정보처리방침 | BASEprivacy.html | BASEen/privacy.html |
| 이용약관 | BASEterms.html | BASEen/terms.html |
| 지원 | BASEsupport.html | BASEen/support.html |
| 데이터 삭제 안내 | BASEdelete.html | BASEen/delete.html |
| 연락처 | greatryuhg@gmail.com | greatryuhg@gmail.com |

## 공개 전 점검

- 개발자 이름 Dan Ryu, 지원 주소, 문의 해결 후 삭제하는 절차와 적용일이 실제 운영과 맞는지 두 언어에서 확인합니다. 계정 가입이 없는 게임으로 작성했습니다. 데이터 삭제 페이지는 로컬 저장 기록과 이메일 문의 삭제 방법을 안내합니다.
- 시크릿 창에서 공개 주소와 개인정보처리방침을 열어 봅니다. [Google Play 사용자 데이터 정책](https://support.google.com/googleplay/android-developer/answer/10144311?hl=ko)에 따라 앱 내부에도 방침 링크나 본문을 제공하고 Play Console에 공개 URL을 입력합니다.
- 배포용 앱의 광고 사용, 광고 ID, 데이터 보안, 대상 연령과 콘텐츠 등급을 Play Console에서 확인합니다. [Google Mobile Ads SDK 공개 항목](https://developers.google.com/admob/android/privacy/play-data-disclosure)에 따라 대략적 위치, 앱 상호작용, 진단 정보, 기기 식별자의 수집과 공유를 실제 설정과 대조합니다. 출시 지역에 따라 광고 동의 흐름도 점검합니다.
- AdMob을 사용하는 경우 [공식 절차](https://support.google.com/admob/answer/9363762?hl=ko)에 따라 AdMob의 맞춤 판매자 행을 app-ads.txt에 넣습니다. 현재는 주석만 있습니다. 개발자 웹사이트가 프로젝트 경로여도 이 파일은 도메인 루트인 `https://계정명.github.io/app-ads.txt`에서 열려야 합니다. 기존 루트 파일이 있으면 판매자 행만 추가합니다.
- 스토어가 공개되면 [패키지 주소](https://play.google.com/store/apps/details?id=com.dragonia.forest)를 확인하고 site.js의 playListingIsLive를 true로 바꿉니다. 두 언어의 설치 링크가 표시됩니다.
- 공유 카드가 필요하면 배포 도메인이 정해진 후 각 HTML의 og:image를 assets/share.png의 전체 HTTPS 주소로 변경합니다.
