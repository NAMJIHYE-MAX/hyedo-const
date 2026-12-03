# HYEDO CONSTRUCTION — website

혜도건설(주) 홈페이지 (정적 사이트).
Live: https://hyedo.com/
Preview(리다이렉트): https://namjihye-max.github.io/hyedo-const/

- 호스팅: GitHub Pages (main 브랜치 루트, `.nojekyll`)
- 커스텀 도메인: `hyedo.com` (루트 `CNAME`)
- DNS: `hyedo.com`·`www.hyedo.com` A/CNAME 레코드를 GitHub Pages로 전환해야 실제 접속됨
  - A `@` → 185.199.108.153, 185.199.109.153, 185.199.110.153, 185.199.111.153
  - CNAME `www` → namjihye-max.github.io

## 검수

- 사업자 표기(상호·대표·사업자등록번호·주소·전화·이메일)는 2026-12-01 법무·세무 검수 완료.
- 시공능력평가액은 "2026년 공시 · 2025년 실적 기준", 실적·낙찰 금액은 "공식 낙찰 공고 기준(2026년 12월 확인)"으로 표기.
- 개인정보처리방침은 정적 호스팅 + mailto 문의 방식에 맞춰 자동 수집·외부 서비스(GitHub Pages·jsDelivr·OpenStreetMap) 고지 포함.

## 2026-12-03 개인정보처리방침 헤더 정리

- `privacy.html`의 옛 상단 메뉴(`index.html#group` 계열사 포함)를 새 6개 메뉴(기업소개·사업영역·프로젝트·사회적 가치·기업소식·문의)로 교체했습니다. 계열사 메뉴는 사이트에서 이미 없어져 죽은 링크였습니다.

### 2026-12-03 모바일 히어로 여백 수정

- `.hero--photo .hero-in`의 `padding:150px 0 0`(모바일 `96px 0 0`)이 `.wrap`의 좌우 여백(18px)을 덮어써 390px 화면에서 히어로 문구가 화면 끝에 붙고 라벨이 잘렸습니다. `padding-top`만 지정하도록 바꿔 좌우 여백을 되살렸습니다.
- CSS 캐시 버전을 `?v=20261203a`로 올렸습니다(15개 페이지).
