# 메딕글로벌아카데미 · Medic Global Academy

NCLEX-RN과 미국 간호사 면허를 준비하는 **온라인 간호 아카데미 + 미국 정착 온보딩 앱 소개 사이트**입니다.
과목별 강좌(성인간호학·모성·아동·정신간호학·약리학·기본간호학·NCLEX 기출풀이)를 선택하면
강좌 정보와 전체 강의 목록이 전환되고, 1~2강은 무료 샘플로 열람할 수 있습니다.

아카데미 소개(About)는 두 층으로 구성됩니다.

1. **온보딩 앱** — 미국 현지 주거 지역 안내(어디서 살지), 병원별 근무·취업 정보, 한국 → 미국 온보딩(면허·비자·이주·도착 후 정착) 체크리스트
2. **NCLEX-RN 아카데미** — 6개 과목 70강 커리큘럼과 기출 적용

앱의 지역·병원 정보는 비교를 돕는 안내로 서술했고, 제휴 병원 수·매물·합격률 같은 실적 수치는 넣지 않았습니다.

- 사이트: <https://usnurse-academy.vercel.app>
- 저장소: <https://github.com/cmj6517/usnurse-academy>

## 구성

```
index.html          화면 구조(히어로·소개·강좌·샘플·Q&A·수강신청·푸터)
assets/styles.css   디자인(딥 네이비 + 에메랄드/틸, 반응형 1280/1440/390)
assets/app.js       강좌 데이터와 화면 동작(과목 전환, 강의 모달, Q&A, 신청 폼)
assets/icon.svg     파비콘
vercel.json         정적 배포 설정(빌드 없음)
```

빌드 도구가 필요 없는 순수 HTML/CSS/JS입니다. 저장소의 `main` 브랜치에 푸시하면 Vercel이 자동으로 다시 배포합니다.

## 로컬에서 보기

```bash
cd projects/usnurse-academy
python3 -m http.server 8000
# 브라우저에서 http://localhost:8000
```

## 브랜드·강사·강의 내용 바꾸기

### 1) 아카데미 이름·로고 문구

`index.html`에서 `메딕글로벌아카데미` / `Medic Global Academy`를 찾아 바꾸면 됩니다.
위치: `<title>`, `og:title`·`og:site_name`, `<header>`의 `.brand`, 히어로, 푸터, JSON-LD(`EducationalOrganization`).

### 2) 대표 강사 소개

`index.html`의 `<!-- ABOUT -->` 안 `.instructor-card` 블록입니다.

- `.instructor-initial` — 프로필 사진 대신 쓰는 한 글자(예: `김`). 사진을 넣으려면 `assets/`에 이미지를 올리고 `<img>`로 교체하세요.
- `.instructor-body` — 이름, 학위, 경력 목록.
- 실제 정보로 바꾼 뒤에는 안내 문구(`※ 위 프로필은 사이트 시안용 예시입니다…`)를 지우고 `.media-badge`의 `프로필 예시` 표시도 제거하세요.

### 3) 과목·강의·수강료

`assets/app.js` 맨 위 `SUBJECTS` 배열에서 수정합니다. 과목 하나가 아래 형태입니다.

```js
{
  id: "adult",              // 내부 식별자(영문, 중복 금지)
  tone: "adult",            // 색상 테마: adult | mother | psych | pharm | fund | nclex
  name: "성인간호학",
  en: "Adult Health Nursing",
  badge: "핵심과목",         // 강좌 카드 상단 배지
  price: 220000,            // 숫자만 (화면에 220,000원으로 표시)
  period: "60일",
  desc: "…",                // 강좌 소개(HTML의 <strong> 사용 가능)
  focus: ["…", "…"],        // 강좌 카드의 '이 과목에서 잡는 것'
  points: ["…"],            // 강의 모달 기본 학습 포인트
  tail: "…",                // 강의 모달 요약 뒤에 붙는 문장
  lectures: [
    { t: "강의 제목", time: "32:15", free: true, s: "한 줄 요약", p: ["포인트1", "포인트2"] },
    { t: "강의 제목", time: "41:20", s: "한 줄 요약" }
  ]
}
```

- `free: true`인 강의에 `무료 샘플` 배지가 붙고, 샘플강의 섹션 카드로도 표시됩니다(과목마다 1~2강 권장).
- `time`은 `분:초` 또는 `시:분:초`. 과목별 총 러닝타임은 자동 계산됩니다.
- 과목을 추가하면 상단 메뉴(`index.html`의 `<nav>`)에도 같은 `data-subject` 값을 가진 링크를 추가하세요.
- 배지·강의 수·총 러닝타임은 배열 값에서 자동으로 계산됩니다.

### 4) 색상

`assets/styles.css` 맨 위 `:root`의 변수와, 아래쪽 `[data-tone="…"]` 여섯 가지 테마에서 관리합니다.

### 5) 강의 영상 연결

현재 강의를 누르면 **요약·학습 포인트·샘플 플레이어(안내 화면)** 가 열립니다. 실제 영상을 붙이려면
`assets/app.js`의 `openLecture()`에서 플레이어 부분을 영상 임베드로 바꾸면 됩니다.

```js
// 예: 유튜브(비공개) 영상
document.querySelector("#playerPoster").outerHTML =
  '<iframe class="player-frame" src="https://www.youtube.com/embed/영상ID" title="' +
  l.t + '" allowfullscreen></iframe>';
```

강의 데이터에 영상 주소를 함께 두려면 각 강의 객체에 `video: "https://…"`를 추가하고,
`openLecture()`에서 `l.video`가 있을 때만 임베드하도록 분기하면 관리가 쉽습니다.
(`.player-frame`은 `width:100%; aspectRatio:16/9; border:0` 정도의 스타일을 `styles.css`에 추가하세요.)

## 수강신청 폼

신청 폼은 **FormSubmit**(`https://formsubmit.co/ajax/de1b501db0481da12c1d4bd152efac27`)을 통해 담당자 메일로 전달됩니다.
`cmj6517@gmail.com` 같은 주소 대신 FormSubmit가 발급한 **고유 토큰 주소**를 쓰므로, 페이지 소스에 메일 주소가 노출되지 않습니다.
비밀키나 유료 API 없이 동작하며, 토큰 폼은 활성화가 끝나 있어 제출한 신청서가 바로 메일로 도착합니다.

- 전송 위치: `assets/app.js`의 `sendApplication()` (엔드포인트 상수 `APPLY_ENDPOINT`, 토큰 상수 `APPLY_TOKEN`)
- 전송 항목: 접수번호, 신청 과목, 수강료, 수강기간, 신청자 이름, 연락처, 이메일, 희망 시작일, 관심 지역·병원, 문의 내용, 접수 시각
- 신청자 이메일은 `_replyto`와 `email` 필드로 함께 보내, 담당자 메일에서 바로 답장하면 신청자에게 갑니다.
- 전송 중에는 버튼이 비활성화되고 "전송 중…"으로 바뀝니다.
- 전송 실패 시 안내와 함께 `mailto:cmj6517@gmail.com` 링크(신청 내용 자동 채움)가 표시됩니다.

### 신청자 자동 회신(`_autoresponse`)의 제약 — 중요

`assets/app.js`의 `APPLY_AUTORESPONSE` 문구와 전송 데이터의 `_autoresponse` 필드는 신청자 이메일로 보내는
접수 안내 자동 회신입니다. 다만 FormSubmit 정책상 자동 회신은 아래 **세 가지를 모두 만족할 때만** 발송됩니다.

1. 폼에 `name="email"` 입력란으로 신청자 이메일이 담겨 있을 것 (충족)
2. reCAPTCHA 사용 (`_captcha` 를 `false` 로 끄지 않을 것)
3. **AJAX가 아닌 일반 HTML form POST** 로 제출할 것

현재 폼은 화면 전환 없이 접수 확인 화면을 보여 주기 위해 AJAX(`/ajax/` 엔드포인트)로 전송하며, `_captcha` 도 꺼져 있어
**자동 회신 메일은 실제로 발송되지 않습니다**(2026-12-11 라이브 테스트로 확인).
같은 토큰으로 일반 form POST + reCAPTCHA를 켜면 자동 회신이 실제로 도착하는 것도 테스트로 확인했습니다
(보낸사람 `autoresponse@formsubmit.co`, 제목 "We have received your submission on …", 본문에 `_autoresponse` 문구 + 접수 내용 요약).

일반 form POST로 바꿀 경우의 대가:

- FormSubmit가 "Almost There — 로봇이 아닙니다" reCAPTCHA 확인 화면을 먼저 보여 줍니다. 이 확인을 하지 않으면
  **신청서 자체가 담당자에게도 전달되지 않습니다**(FormSubmit 안내 기준, reCAPTCHA를 켠 모든 폼에 적용).
- 접수 확인 화면을 유지하려면 `_next` 로 사이트에 되돌아온 뒤 sessionStorage 등에 저장한 접수 내용을 다시 그려야 합니다.

즉 자동 회신을 얻는 대신 신청 단계에 로봇 확인 한 단계가 생깁니다. 신청 전환을 우선한다면 지금처럼 AJAX 전송을 유지하고,
신청자에게는 접수 확인 화면의 "메딕글로벌아카데미 AI 상담사가 전화로 안내드릴 예정" 안내로 알리는 편이 안전합니다.

받는 주소를 바꾸려면 FormSubmit에서 새 주소로 폼을 등록해 받은 토큰을 `APPLY_TOKEN` 에 넣고, `APPLY_EMAIL`(실패 시 `mailto:` 링크)도 함께 바꿉니다.

> **스팸함 주의** — FormSubmit이 보내는 신청 메일이 Gmail 스팸으로 분류되는 경우가 있습니다(2026-12-11 테스트에서 3건 모두 스팸).
> 스팸함에서 해당 메일을 **스팸 아님**으로 처리하고, Gmail 설정 → 필터에서 보낸사람 `submissions@formsubmit.co`를
> **스팸으로 분류하지 않음**으로 지정해 두세요.

## 배포

Vercel 프로젝트가 `cmj6517/usnurse-academy` 저장소와 연결되어 있고, `main` 브랜치 푸시가 자동 배포로 이어집니다.

```bash
git add -A && git commit -m "사이트 수정" && git push
```

## 확인한 것

- 1280px·1440px 데스크톱, 390px 모바일에서 가로 스크롤 없음
- 과목 탭 전환 시 강좌 카드·강의 목록 갱신
- 강의 클릭 시 요약·학습 포인트 모달, ESC/배경 클릭 닫기
- 수강신청 폼: 과목 선택 시 금액·기간 자동 표시, 필수 항목 검증, 접수 확인 화면, 담당자 메일 전송(FormSubmit)
- Q&A 아코디언, 모바일 햄버거 메뉴
- About의 온보딩 앱 3개 카드·아카데미 3개 카드가 3열/1열로 전환되고 가로 스크롤 없음
- 상단 메뉴에 `온보딩 앱`(#about) 링크 추가 후 1081~1440px 폭에서도 한 줄 유지
