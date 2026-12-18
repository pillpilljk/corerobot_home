# 코어로봇테크닉 (CoreRobot Technic) 공식 홈페이지

기존 구글 사이트(`https://www.corerobot.co.kr/`)의 콘텐츠·이미지(64장)와 `8 in 1 키트` 이미지(16장)를 모두 로컬 자산으로 구성하고, **GitHub + Cloudflare Pages 배포 및 네이버 검색엔진 최적화(SEO)**에 맞추어 제작한 정적 웹사이트입니다.

---

## 1. 파일 구성

- `index.html` — 메인 랜딩 페이지 (히어로, 공식 채널, 교사용 교안 & 8in1 키트 섹션, 대표 로봇 슬라이드·동작영상, 8단계·72차시 로드맵 & 비교표)
- `products.html` — 제품소개 (5대 교육 프로그램, A+~D단계 라인업, 동작영상, 완성 모델 갤러리)
- `kit-8in1.html` — **8 in 1 키트 소개** (8종 모델 실사/3D 전환 도감, 조립도 PDF·작동영상, 80분 STEAM 수업 흐름)
- `stage-a.html` / `stage-aplus.html` / `stage-b.html` / `stage-bplus.html` / `stage-c.html` / `stage-d.html` — 단계별 하드웨어 구성·특징, 12차시 모델 목록, 교안 연결
- `events.html` — 체험 및 행사 자료 (군포둔전초, 남원국제드론제전, 동두천 별자리 축제 필터링 갤러리)
- `order.html` — 사업자 회원 주문안내 (5단계 프로세스, 이메일·계좌번호 원클릭 복사)
- `robots.txt` & `sitemap.xml` — 네이버(Yeti)·구글 검색 로봇 수집용 설정 파일
- `CNAME` — `www.corerobot.co.kr` (GitHub Pages 호환용)
- `assets/images/` — 모든 로컬 이미지 (brand, home, products, curriculum, events, kit8)

---

## 2. Cloudflare Pages 연동 및 도메인(`www.corerobot.co.kr`) 연결 방법

1. **Cloudflare 대시보드** 로그인 → 좌측 메뉴 **Workers & Pages** → **Create** → **Pages** → **Connect to Git** 클릭
2. GitHub 계정(`pillpilljk`) 연결 후 저장소 **`corerobot_home`** 선택 → **Begin setup**
3. 빌드 설정 입력 후 **Save and Deploy**:
   - **Project name:** `corerobot-home`
   - **Production branch:** `main`
   - **Framework preset:** `None`
   - **Build command:** *(비워둠)*
   - **Build output directory:** `/` *(또는 비워둠)*
4. 배포 완료 후 프로젝트의 **Custom domains** 탭 → **Set up a custom domain**:
   - `www.corerobot.co.kr` 추가 (필요 시 `corerobot.co.kr`도 추가)
   - 도메인 네임서버가 Cloudflare에 연결되어 있으면 DNS CNAME 레코드와 SSL 인증서가 자동 설정됩니다.
   - 타사(가비아·카페24 등) DNS를 사용하는 경우, 안내되는 `<프로젝트명>.pages.dev` 주소로 `www` CNAME 레코드를 등록하면 됩니다.

---

## 3. 네이버 검색 등록 (네이버 서치어드바이저)

1. [네이버 서치어드바이저](https://searchadvisor.naver.com/)에서 `https://www.corerobot.co.kr` 등록
2. **HTML 태그** 소유확인 코드를 발급받아 `index.html` 상단 주석을 해제하고 코드 입력 후 `git push` (Cloudflare Pages가 자동 재배포합니다):
   ```html
   <meta name="naver-site-verification" content="발급받은_코드" />
   ```
3. **요청 > 사이트맵 제출**에서 `https://www.corerobot.co.kr/sitemap.xml` 제출
4. **검증 > robots.txt** 확인 후 주요 페이지 수집 요청
