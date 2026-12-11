/* =========================================================
   메딕글로벌아카데미 · Medic Global Academy
   강좌 데이터와 화면 동작
   ---------------------------------------------------------
   · 강좌/강의 내용은 아래 SUBJECTS 배열에서 수정합니다.
   · 브랜드명·강사명·영상 링크 교체 방법은 README.md 참고.
   ========================================================= */
(function () {
  "use strict";

  var SUBJECTS = [
    {
      id: "adult",
      tone: "adult",
      name: "성인간호학",
      en: "Adult Health Nursing",
      badge: "핵심과목",
      price: 220000,
      period: "60일",
      desc: "NCLEX-RN에서 가장 큰 비중을 차지하는 과목입니다. 계통별 질환을 <strong>사정 → 우선순위 → 중재</strong> 순서로 다시 정리하고, 같은 주제의 기출 유형으로 바로 확인합니다.",
      focus: ["계통별 질환의 핵심 사정 항목", "급성 악화 신호와 즉시 중재", "수술 전후·만성질환 간호", "우선순위 판단 문제 적용"],
      points: ["계통별 질환의 핵심 사정 항목", "악화 신호를 알아채는 첫 관찰", "즉시 중재와 보고의 순서", "기출 유형으로 확인하는 출제 포인트"],
      tail: "계통별 사정과 중재를 NCLEX 우선순위 기준으로 다시 정리합니다.",
      lectures: [
        { t: "NCLEX-RN 개론과 성인간호학 학습 전략", time: "32:15", free: true,
          s: "시험이 무엇을 묻는지부터 정리하고, 14강을 어떤 순서로 들을지 로드맵을 잡습니다.",
          p: ["NCLEX-RN 출제 범위와 성인간호학의 비중", "임상 추론(Clinical Judgment) 문항의 구조", "14강 학습 순서와 복습 주기 설계"] },
        { t: "건강사정과 임상 추론의 기본", time: "41:20", free: true,
          s: "증상 하나에서 어떤 자료를 먼저 확인하고 무엇을 배제할지 판단하는 기본 틀을 만듭니다.",
          p: ["주관적·객관적 자료의 구분과 수집", "정상 범위와 이상 소견의 경계", "우선순위 판단 4단계 적용"] },
        { t: "심혈관계: 고혈압·협심증·심근경색", time: "52:10", s: "허혈성 심질환의 초기 증상과 시간이 걸리는 중재를 구분합니다." },
        { t: "심부전과 심장 리듬·혈전 관리", time: "47:35", s: "심부전 악화 신호와 항응고 환자의 관찰 포인트를 정리합니다." },
        { t: "호흡기계: 천식·COPD·폐렴", time: "49:05", s: "기도 폐쇄 질환의 급성 악화와 산소 공급 원칙을 다룹니다." },
        { t: "호흡부전과 산소요법·기계환기", time: "44:50", s: "산소 전달 장치 선택과 인공호흡기 환자 간호의 우선순위를 봅니다." },
        { t: "소화기계: 위염·소화성 궤양·염증성 장질환", time: "46:30", s: "출혈과 통증을 중심으로 소화기계 질환을 정리합니다." },
        { t: "간·담도·췌장 질환과 영양 관리", time: "43:15", s: "간성혼수와 췌장염에서 금식·영양 관리의 기준을 잡습니다." },
        { t: "신장·비뇨기계: 급성신손상·만성신부전·투석", time: "50:40", s: "전해질과 체액 균형을 중심으로 신장 질환을 봅니다." },
        { t: "내분비계: 당뇨·갑상선 질환", time: "48:25", s: "저혈당과 당뇨병성 케톤산증의 응급 처치를 구분합니다." },
        { t: "신경계: 뇌졸중·뇌압상승·발작", time: "51:00", s: "신경학적 사정과 뇌압상승 초기 징후를 중심으로 정리합니다." },
        { t: "근골격계와 감각계: 골절·백내장·녹내장", time: "39:45", s: "골절 합병증과 안과 질환의 시력 변화를 구분합니다." },
        { t: "면역·혈액계: 빈혈·백혈병·응고장애", time: "42:10", s: "혈액 수치 변화가 만드는 증상과 감염 예방을 다룹니다." },
        { t: "다발성 외상과 수술 후 간호 우선순위", time: "45:20", s: "외상 환자의 초기 사정 순서와 수술 후 합병증을 정리합니다." }
      ]
    },
    {
      id: "mother",
      tone: "mother",
      name: "모성·아동",
      en: "Maternal & Child Nursing",
      badge: "통합과목",
      price: 180000,
      period: "60일",
      desc: "임신·분만·산욕과 아동의 성장발달을 한 흐름으로 연결합니다. 모체와 태아, 아동과 가족을 함께 보는 시험의 관점을 익힙니다.",
      focus: ["임신 삼분기별 모체·태아 사정", "분만 진행과 산욕기 합병증", "아동 성장발달과 사정", "가족 중심 간호와 교육"],
      points: ["시기별 정상과 이상의 경계", "모체와 태아를 함께 보는 사정", "아동 연령에 맞춘 중재 선택", "가족 교육의 우선순위"],
      tail: "모체와 아동을 시기별로 나누어 사정하고 중재하는 흐름을 정리합니다.",
      lectures: [
        { t: "정상 임신과 산전간호", time: "40:10", free: true,
          s: "임신 주기별 신체 변화와 정기 검진 항목을 정리하고, 산전 교육의 답을 만듭니다.",
          p: ["삼분기별 모체 변화와 간호 중재", "산전 검사(AFP·GTT·NST)의 목적과 해석", "임신 중 약물·생활 지도의 우선순위"] },
        { t: "분만 단계와 산욕기 간호", time: "44:30", free: true,
          s: "분만 1~4기의 관찰 지표와 산후 출혈·감염을 조기에 알아채는 기준을 다룹니다.",
          p: ["분만 진행 단계별 사정 항목", "태아 심음과 자궁 수축의 해석", "산욕기 합병증의 조기 징후"] },
        { t: "임신성 고혈압·임신성 당뇨·태반 조기박리", time: "46:00", s: "고위험 임신의 응급 신호와 중재 시점을 구분합니다." },
        { t: "분만 합병증과 신생아 초기 간호", time: "43:40", s: "난산·제대 탈출 등 분만 중 응급 상황과 출생 직후 간호를 봅니다." },
        { t: "고위험 신생아: 미숙아·호흡곤란증후군·황달", time: "45:10", s: "미숙아의 체온·호흡 관리와 황달 치료 기준을 정리합니다." },
        { t: "성장발달과 아동 사정의 기본", time: "38:20", s: "연령별 발달 이정표와 사정 시 접근법을 다룹니다." },
        { t: "아동 호흡기·감염성 질환", time: "41:50", s: "크룹·세기관지염과 전염성 질환 격리 기준을 정리합니다." },
        { t: "아동 심혈관·선천성 심질환", time: "39:30", s: "청색증형·비청색증형 선천성 심질환을 비교합니다." },
        { t: "소아 탈수와 체액·전해질 관리", time: "37:55", s: "탈수 정도 판정과 수액 요법 계산을 다룹니다." },
        { t: "아동 만성질환·가족 중심 간호", time: "36:40", s: "만성질환 아동과 가족을 함께 돌보는 관점을 정리합니다." }
      ]
    },
    {
      id: "psych",
      tone: "psych",
      name: "정신간호학",
      en: "Mental Health Nursing",
      badge: "치료적 관계",
      price: 150000,
      period: "45일",
      desc: "진단명을 외우기보다 <strong>대화와 위험 평가</strong>로 접근합니다. 치료적 의사소통과 안전 관리가 정신간호 문제의 대부분을 결정합니다.",
      focus: ["치료적 의사소통 기법", "주요 진단의 핵심 증상", "자해·자살 위험 평가", "약물 부작용과 안전 관리"],
      points: ["치료적 반응과 비치료적 반응의 구분", "진단별 핵심 증상과 간호 중재", "위험 평가 후의 안전 계획", "항정신병 약물 부작용 관찰"],
      tail: "환자와의 대화와 안전 평가를 중심으로 정신간호 문제를 풉니다.",
      lectures: [
        { t: "정신간호의 치료적 관계와 의사소통", time: "38:10", free: true,
          s: "치료적 기법과 비치료적 반응을 실제 대화 예시로 구분합니다.",
          p: ["치료적 기법(반영·명료화·침묵)의 사용 시점", "비치료적 반응(충고·판단)의 구분", "경계 설정과 신뢰 형성의 균형"] },
        { t: "정신과적 사정과 DSM-5 주요 범주", time: "41:25", free: true,
          s: "면담과 관찰로 얻은 정보를 진단 범주와 연결하고 위험 평가의 첫 질문을 정리합니다.",
          p: ["정신상태 검사(MSE)의 구성", "주요 진단 범주의 핵심 증상", "자해·자살 위험 평가의 첫 질문"] },
        { t: "불안·강박·공황장애", time: "36:50", s: "불안 수준에 따라 달라지는 중재를 구분합니다." },
        { t: "우울·양극성 장애와 자살 위험 평가", time: "42:30", s: "우울과 조증의 간호 중재, 자살 위험 사정을 다룹니다." },
        { t: "조현병과 항정신병 약물", time: "44:05", s: "양성·음성 증상과 추체외로 부작용을 정리합니다." },
        { t: "물질 사용 장애와 금단 관리", time: "37:20", s: "알코올·벤조디아제핀 금단의 위험 시점을 봅니다." },
        { t: "섭식장애·성격장애", time: "35:15", s: "거식·폭식증의 신체 합병증과 경계성 성격장애 간호를 다룹니다." },
        { t: "위기 중재와 정신건강 간호 우선순위", time: "39:00", s: "위기 상황의 단계별 중재와 우선순위를 정리합니다." }
      ]
    },
    {
      id: "pharm",
      tone: "pharm",
      name: "약리학",
      en: "Pharmacology",
      badge: "고위험 약물",
      price: 200000,
      period: "60일",
      desc: "약 이름을 외우는 대신 <strong>기전 → 부작용 → 투약 전 확인</strong>의 연결로 기억합니다. 계산 문제와 고위험 약물 점검까지 함께 다룹니다.",
      focus: ["기전과 부작용의 연결", "고위험 약물 투약 전 확인", "부작용 관찰과 보고", "용량·수액 계산"],
      points: ["작용 기전에서 부작용을 예측", "투약 전 확인 항목의 순서", "부작용 관찰과 즉시 보고", "고위험 약물의 안전 수칙"],
      tail: "기전과 부작용의 연결로 약물 문제를 해결합니다.",
      lectures: [
        { t: "약리학 학습법과 NCLEX 약물 문제 접근", time: "30:40", free: true,
          s: "약 이름 대신 기전과 부작용의 연결고리로 기억하는 방법을 제시합니다.",
          p: ["약물명보다 기전·부작용을 묶어 기억하기", "'무엇을 먼저 확인하는가' 유형의 접근", "고위험 약물 목록과 투약 전 점검"] },
        { t: "약동학·약력학과 투여 경로", time: "38:15", free: true,
          s: "흡수·분포·대사·배설이 임상에서 만드는 차이를 투여 경로와 함께 봅니다.",
          p: ["약동학 4단계와 반감기의 의미", "경구·피하·정맥 투여의 차이", "신장·간 기능 저하 시 용량 조절"] },
        { t: "심혈관계 약물: 항고혈압제·이뇨제", time: "46:20", s: "혈압 약물의 작용 부위와 전해질 부작용을 정리합니다." },
        { t: "항응고제·항혈소판제와 출혈 관리", time: "43:50", s: "해독제와 출혈 징후 관찰을 중심으로 다룹니다." },
        { t: "호흡기 약물: 기관지확장제·스테로이드", time: "39:35", s: "흡입제 사용 순서와 구강 간호를 정리합니다." },
        { t: "당뇨 약물: 인슐린·경구혈당강하제", time: "44:10", s: "인슐린 종류별 작용 시간과 저혈당 대응을 봅니다." },
        { t: "항생제·항바이러스제와 감염 관리", time: "41:40", s: "내성과 부작용, 투약 중단 기준을 정리합니다." },
        { t: "진통·마취·NSAIDs", time: "37:05", s: "진통 단계별 약물과 위장관 부작용을 다룹니다." },
        { t: "정신계 약물: 항우울제·항불안제·항정신병제", time: "45:30", s: "세로토닌 증후군과 추체외로 증상을 구분합니다." },
        { t: "신경계 약물: 항경련제·파킨슨 약물", time: "38:45", s: "약물 농도와 부작용 관찰 포인트를 정리합니다." },
        { t: "항암제와 부작용 관리", time: "40:20", s: "골수 억제와 구역 관리, 세포독성 안전을 다룹니다." },
        { t: "고위험 약물과 투약 안전", time: "36:15", s: "Look-alike 약물과 이중 확인 절차를 정리합니다." }
      ]
    },
    {
      id: "fund",
      tone: "fund",
      name: "기본간호학",
      en: "Fundamentals of Nursing",
      badge: "기본기",
      price: 170000,
      period: "45일",
      desc: "감염 관리·활력징후·투약·배설처럼 매 시험에 반복되는 기본기를 정확한 순서로 고정합니다. 모든 과목 문제의 바탕이 되는 과목입니다.",
      focus: ["손위생과 격리 지침", "활력징후와 신체검진", "투약·정맥요법 절차", "욕창·배설·응급 간호"],
      points: ["감염 관리의 정확한 순서", "활력징후 이상 수치의 해석", "무균 술기와 투약 절차", "안전 간호와 응급 대응"],
      tail: "매 시험에 반복되는 기본 술기와 안전 원칙을 순서대로 정리합니다.",
      lectures: [
        { t: "기본간호의 핵심: 안전과 감염 관리", time: "36:20", free: true,
          s: "손위생과 격리 지침처럼 매 시험에 나오는 기본을 정확한 순서로 정리합니다.",
          p: ["손위생 5개 시점과 수행 순서", "표준주의와 전파 경로별 격리", "환자 확인과 낙상 예방"] },
        { t: "활력징후와 신체검진", time: "39:10", free: true,
          s: "측정값을 읽는 것을 넘어 어떤 값이 먼저 문제인지 판단하는 연습을 합니다.",
          p: ["활력징후 정상 범위와 연령별 차이", "측정 오류를 만드는 요인", "이상 수치에서의 즉시 중재"] },
        { t: "투약 간호: 경구·피하·정맥 주사", time: "44:40", s: "투약 5Right와 부위 선택, 주사 절차를 정리합니다." },
        { t: "정맥요법과 수액·전해질", time: "42:15", s: "수액 종류와 속도, 침윤·정맥염 관찰을 다룹니다." },
        { t: "체위·이동·욕창 예방", time: "35:30", s: "체위 변경 주기와 욕창 단계별 간호를 정리합니다." },
        { t: "배설 간호: 유치도뇨·장루·변비", time: "38:50", s: "도뇨 관리와 장루 간호, 변비 중재를 다룹니다." },
        { t: "산소요법·기관지 흡인·기관절개 관리", time: "40:05", s: "산소 전달 장치와 흡인 절차를 정리합니다." },
        { t: "수술 전후 간호와 드레싱", time: "37:45", s: "수술 전 준비와 무균 드레싱 교환을 다룹니다." },
        { t: "통증 사정과 완화 간호", time: "34:20", s: "통증 사정 도구와 비약물적 중재를 정리합니다." },
        { t: "응급 상황 대응과 심폐소생술", time: "41:35", s: "성인 CPR 순서와 응급 약물 투여를 정리합니다." }
      ]
    },
    {
      id: "nclex",
      tone: "nclex",
      name: "NCLEX 기출풀이",
      en: "NCLEX Question Bank",
      badge: "실전",
      price: 260000,
      period: "60일",
      desc: "개념을 문제로 바꾸는 과목입니다. 우선순위·SATA·계산·사례형까지 실제 출제 유형 150문항 이상을 풀이하며 시간 배분과 오답 패턴을 잡습니다.",
      focus: ["우선순위·위임·의사소통", "SATA·드래그 문항 풀이", "용량·수액 계산", "모의고사 2회 해설"],
      points: ["문항 유형별 접근 순서", "오답을 만드는 선택지의 패턴", "시간 배분과 검토 전략", "모의고사 결과 분석"],
      tail: "실제 출제 유형으로 개념을 문제에 적용합니다.",
      lectures: [
        { t: "NCLEX-RN 출제 구조와 우선순위 원칙", time: "35:10", free: true,
          s: "문항 유형과 채점 방식, '가장 먼저 할 일'을 고르는 규칙을 정리합니다.",
          p: ["문항 유형(MCQ·SATA·사례형)의 구조", "우선순위 판단 원칙(ABC·Maslow·안전)", "시간 배분과 답안 검토 전략"] },
        { t: "약물·안전 문제 풀이 전략", time: "38:40", free: true,
          s: "약물 문제에서 계산과 확인 절차를 어떻게 빠르게 처리하는지 실제 문항으로 연습합니다.",
          p: ["용량 계산 문제의 표준 풀이 순서", "투약 전 확인 3가지", "안전 문제의 오답 패턴 읽기"] },
        { t: "우선순위 문제 10문항", time: "42:15", s: "누구를 먼저 볼지 고르는 문항을 집중해서 풉니다." },
        { t: "환자 안전·감염 관리 12문항", time: "40:30", s: "격리·손위생·낙상 문항을 실전 속도로 연습합니다." },
        { t: "심혈관계 사례 12문항", time: "44:50", s: "흉통·심부전 사례를 사정부터 중재까지 풉니다." },
        { t: "호흡기계 사례 10문항", time: "41:20", s: "호흡곤란 사례에서 산소와 체위 결정을 연습합니다." },
        { t: "내분비·신장 사례 12문항", time: "43:35", s: "전해질·혈당 이상 사례를 우선순위로 풉니다." },
        { t: "모성 사례 10문항", time: "39:55", s: "임신·분만 사례의 시간 순서 판단을 연습합니다." },
        { t: "아동 사례 10문항", time: "38:25", s: "연령별 정상과 중재를 적용하는 문항을 풉니다." },
        { t: "정신간호 사례 10문항", time: "40:45", s: "대화 문항과 안전 평가 문항을 집중 연습합니다." },
        { t: "약리학 통합 12문항", time: "42:00", s: "기전과 부작용을 문제에 적용합니다." },
        { t: "우선순위·위임·의사소통 10문항", time: "37:30", s: "위임 가능 범위와 보고 시점을 판단합니다." },
        { t: "계산 문제(용량·수액) 집중", time: "36:50", s: "mg/kg·gtt/min 문제를 공식으로 정리합니다." },
        { t: "SATA·드래그 문제 풀이법", time: "34:40", s: "전부 고르는 문항에서 오답을 걸러내는 법을 봅니다." },
        { t: "모의고사 1회(75문항) 해설", time: "58:20", s: "실전 시간으로 푼 1회차를 문항별로 해설합니다." },
        { t: "모의고사 2회(75문항) 해설", time: "61:05", s: "2회차 결과로 취약 영역을 정리합니다." }
      ]
    }
  ];

  /* ---------- helpers ---------- */
  var won = function (n) { return n.toLocaleString("ko-KR") + "원"; };
  var pad = function (n) { return n < 10 ? "0" + n : String(n); };

  function toSeconds(t) {
    var parts = t.split(":").map(Number);
    if (parts.length === 3) return parts[0] * 3600 + parts[1] * 60 + parts[2];
    return parts[0] * 60 + parts[1];
  }
  function totalTime(subject) {
    var s = subject.lectures.reduce(function (a, l) { return a + toSeconds(l.time); }, 0);
    var h = Math.floor(s / 3600), m = Math.round((s % 3600) / 60);
    return (h > 0 ? h + "시간 " : "") + m + "분";
  }

  var $ = function (sel, root) { return (root || document).querySelector(sel); };
  var $$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };

  /* ---------- state ---------- */
  var currentId = "adult";
  var lastFocus = null;

  /* ---------- course tabs ---------- */
  var tabsEl = $("#subjectTabs");
  var panelEl = $("#coursePanel");

  function renderTabs() {
    tabsEl.innerHTML = SUBJECTS.map(function (s) {
      return '<button class="subject-tab" role="tab" id="tab-' + s.id + '" aria-controls="coursePanel"' +
        ' aria-selected="' + (s.id === currentId) + '" data-subject="' + s.id + '" data-tone="' + s.tone + '">' +
        s.name + '<span class="tab-count">' + s.lectures.length + "강</span></button>";
    }).join("");
  }

  function renderPanel(id, animate) {
    var s = SUBJECTS.filter(function (x) { return x.id === id; })[0];
    if (!s) return;
    currentId = id;

    var rows = s.lectures.map(function (l, i) {
      var n = i + 1;
      return '<button type="button" class="lecture-row' + (l.free ? " is-free" : "") + '" data-subject="' + s.id + '" data-lecture="' + i + '" aria-label="' + n + '강 ' + l.t + ' 상세 보기">' +
        '<span class="lecture-num">' + pad(n) + "</span>" +
        '<span class="lecture-title"><b>' + l.t + "</b>" + (l.free ? '<span class="free-badge">무료 샘플</span>' : "") + "</span>" +
        '<span class="lecture-time">' + l.time + "</span>" +
        '<span class="lecture-arrow" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m9 6 6 6-6 6"/></svg></span>' +
        "</button>";
    }).join("");

    panelEl.innerHTML =
      '<div class="course-top" data-tone="' + s.tone + '">' +
        '<div class="course-main">' +
          '<div class="course-head">' +
            '<span class="course-thumb" data-tone="' + s.tone + '" aria-hidden="true">' +
              '<svg viewBox="0 0 32 32"><path d="M16 27.2S5.6 20.9 5.6 13.6A5.9 5.9 0 0 1 16 9.7a5.9 5.9 0 0 1 10.4 3.9C26.4 20.9 16 27.2 16 27.2Z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M16 10.6v9.8M11.1 15.5h9.8" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>' +
            "</span>" +
            '<div class="course-head-text">' +
              '<div class="course-badges"><span class="pill">' + s.badge + '</span><span class="pill dark">1~2강 무료 샘플</span></div>' +
              "<h3>" + s.name + "</h3>" +
              '<p class="course-en">' + s.en + "</p>" +
            "</div>" +
          "</div>" +
          '<p class="course-desc">' + s.desc + "</p>" +
          '<p class="focus-title">이 과목에서 잡는 것</p>' +
          '<ul class="focus-list">' + s.focus.map(function (f) { return "<li>" + f + "</li>"; }).join("") + "</ul>" +
        "</div>" +
        '<div class="course-buy">' +
          '<span class="buy-label">수강료</span>' +
          '<p class="buy-price"><strong>' + s.price.toLocaleString("ko-KR") + "</strong><span>원</span></p>" +
          '<dl class="buy-meta">' +
            "<div><dt>수강기간</dt><dd>" + s.period + "</dd></div>" +
            "<div><dt>강의 수</dt><dd>" + s.lectures.length + "강</dd></div>" +
            "<div><dt>총 러닝타임</dt><dd>" + totalTime(s) + "</dd></div>" +
            "<div><dt>무료 샘플</dt><dd>2강</dd></div>" +
          "</dl>" +
          '<button type="button" class="btn btn-primary" data-apply="' + s.id + '">지금 신청하기</button>' +
          '<p class="buy-note">2과목 이상 신청 시 10% 할인 · 전 과목 패키지 문의 가능</p>' +
        "</div>" +
      "</div>" +
      '<div class="lecture-block">' +
        '<div class="lecture-head"><h4>전체 강의 목록<span>' + s.lectures.length + "강</span></h4>" +
        '<p class="lecture-legend"><span class="free-badge">무료 샘플</span> 표시된 강의는 결제 없이 열람</p></div>' +
        '<div class="lecture-list">' + rows + "</div>" +
      "</div>";

    $$(".subject-tab", tabsEl).forEach(function (t) {
      t.setAttribute("aria-selected", String(t.getAttribute("data-subject") === id));
      t.tabIndex = t.getAttribute("data-subject") === id ? 0 : -1;
    });

    if (animate) {
      panelEl.classList.remove("is-switching");
      void panelEl.offsetWidth;
      panelEl.classList.add("is-switching");
    }
  }

  function selectSubject(id, scroll) {
    renderPanel(id, true);
    if (scroll) {
      var target = document.getElementById("courses");
      if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  renderTabs();
  renderPanel(currentId, false);

  tabsEl.addEventListener("click", function (e) {
    var tab = e.target.closest(".subject-tab");
    if (tab) selectSubject(tab.getAttribute("data-subject"), false);
  });

  tabsEl.addEventListener("keydown", function (e) {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    var tabs = $$(".subject-tab", tabsEl);
    var idx = tabs.indexOf(document.activeElement);
    if (idx < 0) return;
    e.preventDefault();
    var next = e.key === "ArrowRight" ? (idx + 1) % tabs.length : (idx - 1 + tabs.length) % tabs.length;
    tabs[next].focus();
    selectSubject(tabs[next].getAttribute("data-subject"), false);
  });

  /* ---------- samples ---------- */
  var sampleGrid = $("#sampleGrid");
  var sampleMarkup = [];
  SUBJECTS.forEach(function (s) {
    s.lectures.forEach(function (l, i) {
      if (!l.free) return;
      sampleMarkup.push(
        '<button type="button" class="sample-card" data-subject="' + s.id + '" data-lecture="' + i + '">' +
          '<span class="sample-thumb" data-tone="' + s.tone + '">' +
            '<span class="free-badge">무료</span>' +
            '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="12" cy="12" r="9.2" stroke="currentColor" stroke-width="1.6" opacity=".85"/><path d="M10 8.6v6.8l5.6-3.4L10 8.6Z" fill="currentColor"/></svg>' +
          "</span>" +
          '<span class="sample-body">' +
            '<span class="sample-subject">' + s.name + "</span>" +
            '<span class="sample-title">' + l.t + "</span>" +
            '<span class="sample-meta"><span>' + (i + 1) + '강 · 샘플</span><span>' + l.time + "</span></span>" +
          "</span>" +
        "</button>"
      );
    });
  });
  sampleGrid.innerHTML = sampleMarkup.join("");

  /* ---------- modal ---------- */
  var modal = $("#lectureModal");
  var dialog = $(".modal-dialog", modal);

  function openLecture(subjectId, index) {
    var s = SUBJECTS.filter(function (x) { return x.id === subjectId; })[0];
    if (!s) return;
    var l = s.lectures[index];
    if (!l) return;

    lastFocus = document.activeElement;

    $("#playerSubject").textContent = s.name + " · " + s.en;
    $("#playerTitle").textContent = (index + 1) + "강 " + l.t;
    $("#playerTime").textContent = l.time;
    $("#playerCaption").textContent = l.free
      ? "무료 샘플 강의입니다. 영상 재생 화면은 실제 강의 영상이 연결되면 그대로 재생됩니다."
      : "이 강의의 미리보기 화면입니다. 수강 신청 후 전체 영상이 열립니다.";
    $("#playerPoster").setAttribute("data-tone", s.tone);

    $("#modalMeta").textContent = s.name + " · " + (index + 1) + "강 / " + s.lectures.length + "강 · " + l.time + (l.free ? " · 무료 샘플" : "");
    $("#modalTitle").textContent = l.t;
    $("#modalSummary").textContent = l.s + " " + s.tail;

    var points = l.p || s.points;
    $("#modalPoints").innerHTML = points.map(function (p) { return "<li>" + p + "</li>"; }).join("");
    $("#modalApply").setAttribute("data-apply", s.id);
    $("#modalApply").textContent = s.name + " 신청하기";

    modal.hidden = false;
    document.body.style.overflow = "hidden";
    var closeBtn = $(".modal-close", modal);
    if (closeBtn) closeBtn.focus();
  }

  function closeModal() {
    modal.hidden = true;
    document.body.style.overflow = "";
    if (lastFocus && typeof lastFocus.focus === "function") lastFocus.focus();
  }

  document.addEventListener("click", function (e) {
    if (e.target.closest("[data-close-modal]")) { closeModal(); return; }

    var lectureBtn = e.target.closest("[data-lecture]");
    if (lectureBtn && modal.contains(lectureBtn) === false) {
      openLecture(lectureBtn.getAttribute("data-subject"), Number(lectureBtn.getAttribute("data-lecture")));
      return;
    }

    var applyBtn = e.target.closest("[data-apply]");
    if (applyBtn) {
      if (!modal.hidden) closeModal();
      applyFor(applyBtn.getAttribute("data-apply"));
      return;
    }

    var subjLink = e.target.closest("[data-subject].nav-link");
    if (subjLink) {
      selectSubject(subjLink.getAttribute("data-subject"), false);
      closeNav();
    }
  });

  document.addEventListener("keydown", function (e) {
    if (modal.hidden) return;
    if (e.key === "Escape") { closeModal(); return; }
    if (e.key === "Tab") {
      var focusables = $$('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])', dialog)
        .filter(function (el) { return !el.disabled && el.offsetParent !== null; });
      if (!focusables.length) return;
      var first = focusables[0], last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });

  $("#playerPlay").addEventListener("click", function () {
    toast("샘플 영상은 준비되는 대로 이 자리에서 재생됩니다.");
  });

  /* ---------- toast ---------- */
  var toastEl = $("#toast");
  var toastTimer = null;
  function toast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastEl.classList.remove("is-visible"); }, 2600);
  }

  /* ---------- navigation ---------- */
  var navToggle = $("#navToggle");
  var nav = $("#siteNav");

  function closeNav() {
    nav.classList.remove("is-open");
    navToggle.setAttribute("aria-expanded", "false");
    navToggle.setAttribute("aria-label", "메뉴 열기");
  }

  navToggle.addEventListener("click", function () {
    var open = nav.classList.toggle("is-open");
    navToggle.setAttribute("aria-expanded", String(open));
    navToggle.setAttribute("aria-label", open ? "메뉴 닫기" : "메뉴 열기");
  });

  $$(".nav-link", nav).forEach(function (link) {
    link.addEventListener("click", function () { closeNav(); });
  });

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && nav.classList.contains("is-open")) closeNav();
  });

  document.addEventListener("click", function (e) {
    if (!nav.classList.contains("is-open")) return;
    if (nav.contains(e.target) || navToggle.contains(e.target)) return;
    closeNav();
  });

  /* header shadow + active nav */
  var header = $("#siteHeader");
  var sectionIds = ["home", "about", "courses", "samples", "qa", "apply"];
  var navLinks = $$(".nav-link");

  function onScroll() {
    header.classList.toggle("is-scrolled", window.scrollY > 8);

    var pos = window.scrollY + 140;
    var active = "home";
    sectionIds.forEach(function (id) {
      var el = document.getElementById(id);
      if (el && el.offsetTop <= pos) active = id;
    });
    if (window.innerHeight + window.scrollY >= document.body.scrollHeight - 40) active = "apply";

    navLinks.forEach(function (l) {
      var name = l.getAttribute("data-nav");
      var subj = l.getAttribute("data-subject");
      var on = false;
      if (name) on = name === active;
      else if (subj && active === "courses") on = subj === currentId;
      l.classList.toggle("is-active", on);
    });
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
  window.addEventListener("resize", function () { if (window.innerWidth > 1080) closeNav(); });

  /* ---------- accordion ---------- */
  var accButtons = $$(".acc-trigger");
  accButtons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      var expanded = btn.getAttribute("aria-expanded") === "true";
      accButtons.forEach(function (other) {
        if (other === btn) return;
        other.setAttribute("aria-expanded", "false");
        var p = document.getElementById(other.getAttribute("aria-controls"));
        if (p) p.hidden = true;
      });
      btn.setAttribute("aria-expanded", String(!expanded));
      var panel = document.getElementById(btn.getAttribute("aria-controls"));
      if (panel) panel.hidden = expanded;
    });
  });

  /* ---------- apply form ---------- */
  var select = $("#courseSelect");
  var meta = $("#courseMeta");

  select.innerHTML = SUBJECTS.map(function (s) {
    return '<option value="' + s.id + '">' + s.name + " · " + won(s.price) + " / " + s.period + "</option>";
  }).join("");

  function updateMeta() {
    var s = SUBJECTS.filter(function (x) { return x.id === select.value; })[0];
    if (!s) return;
    meta.innerHTML = "<b>" + won(s.price) + "</b> · 수강기간 " + s.period + " · " + s.lectures.length + "강 (무료 샘플 2강 포함)";
  }
  select.addEventListener("change", updateMeta);
  updateMeta();

  function applyFor(id) {
    if (!id) return;
    select.value = id;
    updateMeta();
    showForm();
    var card = $("#applyCard");
    document.getElementById("apply").scrollIntoView({ behavior: "smooth", block: "start" });
    card.classList.add("is-flash");
    setTimeout(function () { card.classList.remove("is-flash"); }, 1600);
    var nameInput = $("#applyName");
    if (nameInput && window.innerWidth > 860) nameInput.focus({ preventScroll: true });
  }

  var form = $("#applyForm");
  var done = $("#applyDone");
  var errorEl = $("#formError");
  var sendErrorEl = $("#sendError");
  var submitBtn = $("#applySubmit");
  var submitLabel = submitBtn ? submitBtn.textContent : "신청서 제출";
  var sending = false;

  /* 신청서는 FormSubmit(무료·비밀키 불필요)을 거쳐 담당자 메일로 전달됩니다.
     - 엔드포인트는 주소를 그대로 노출하지 않는 FormSubmit 고유 토큰 주소를 씁니다.
     - _autoresponse 는 신청자 이메일로 보내는 접수 안내 자동 회신 문구입니다.
       FormSubmit 정책상 자동 회신은 '일반 form POST + reCAPTCHA 사용' 에서만 발송되고
       AJAX 전송에서는 발송되지 않습니다(README '수강신청 폼' 참고). */
  var APPLY_EMAIL = "cmj6517@gmail.com";
  var APPLY_TOKEN = "de1b501db0481da12c1d4bd152efac27";
  var APPLY_ENDPOINT = "https://formsubmit.co/ajax/" + APPLY_TOKEN;
  var APPLY_AUTORESPONSE = [
    "안녕하세요, 메딕글로벌아카데미입니다.",
    "",
    "수강신청이 정상 접수되었습니다. 기재해 주신 연락처로 AI 상담사가 전화드려 수강 과목·일정과 등록 안내를 도와드릴 예정입니다.",
    "",
    "전화 받기 어려운 시간대가 있으시면 이 메일에 회신으로 알려 주세요.",
    "감사합니다.",
    "메딕글로벌아카데미 드림"
  ].join("\n");

  function showForm() {
    form.hidden = false;
    done.hidden = true;
    errorEl.hidden = true;
    sendErrorEl.hidden = true;
    sendErrorEl.innerHTML = "";
  }

  $("#applyAgain").addEventListener("click", function () {
    form.reset();
    setDefaultStart();
    updateMeta();
    showForm();
    $("#applyName").focus();
  });

  function setDefaultStart() {
    var el = $("#applyStart");
    if (!el) return;
    var d = new Date();
    d.setDate(d.getDate() + 1);
    el.value = d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate());
  }

  function markInvalid(input, invalid) {
    input.classList.toggle("is-invalid", invalid);
    input.setAttribute("aria-invalid", invalid ? "true" : "false");
  }

  function setSending(on) {
    if (!submitBtn) return;
    submitBtn.disabled = on;
    if (on) {
      submitBtn.setAttribute("aria-busy", "true");
      submitBtn.textContent = "전송 중…";
    } else {
      submitBtn.removeAttribute("aria-busy");
      submitBtn.textContent = submitLabel;
    }
  }

  function buildMailto(data) {
    var subject = "[메딕글로벌아카데미] 수강신청 " + data.receipt + " · " + data.name;
    var lines = [
      "접수번호: " + data.receipt,
      "신청 과목: " + data.subject + " (" + data.subjectEn + ")",
      "수강료: " + data.price,
      "수강기간: " + data.period,
      "신청자 이름: " + data.name,
      "연락처: " + data.phone,
      "이메일: " + data.email,
      "희망 시작일: " + (data.start || "상담 후 결정"),
      "관심 지역·병원: " + (data.region || "미기재"),
      "문의 내용: " + (data.memo || "없음")
    ];
    return "mailto:" + APPLY_EMAIL +
      "?subject=" + encodeURIComponent(subject) +
      "&body=" + encodeURIComponent(lines.join("\n"));
  }

  function showDone(data) {
    $("#doneSummary").innerHTML =
      '<div class="accent"><dt>접수번호</dt><dd>' + data.receipt + "</dd></div>" +
      "<div><dt>수강 과목</dt><dd>" + data.subject + "</dd></div>" +
      "<div><dt>수강료</dt><dd>" + data.price + "</dd></div>" +
      "<div><dt>수강기간</dt><dd>" + data.period + "</dd></div>" +
      "<div><dt>시작 희망일</dt><dd>" + (data.start || "상담 후 결정") + "</dd></div>" +
      "<div><dt>관심 지역·병원</dt><dd>" + (data.region ? escapeHtml(data.region) : "미기재") + "</dd></div>" +
      "<div><dt>이름</dt><dd>" + escapeHtml(data.name) + "</dd></div>" +
      "<div><dt>연락처</dt><dd>" + escapeHtml(data.phone) + "</dd></div>" +
      "<div><dt>이메일</dt><dd>" + escapeHtml(data.email) + "</dd></div>";

    form.hidden = true;
    done.hidden = false;
    done.scrollIntoView({ behavior: "smooth", block: "center" });
  }

  function showSendError(data) {
    sendErrorEl.innerHTML = "신청서 전송에 실패했습니다. 잠시 후 다시 제출해 주세요. " +
      "급하시면 <a href=\"" + buildMailto(data) + "\">메일 앱으로 신청서 보내기</a>를 이용해 주세요.";
    sendErrorEl.hidden = false;
    sendErrorEl.scrollIntoView({ behavior: "smooth", block: "center" });
  }

  function sendApplication(data) {
    if (sending) return;
    sending = true;
    sendErrorEl.hidden = true;
    setSending(true);

    var payload = {
      _subject: "[메딕글로벌아카데미] 수강신청 " + data.receipt + " · " + data.name,
      _template: "table",
      _captcha: "false",
      _replyto: data.email,
      _autoresponse: APPLY_AUTORESPONSE,
      "접수번호": data.receipt,
      "신청 과목": data.subject + " (" + data.subjectEn + ")",
      "수강료": data.price,
      "수강기간": data.period,
      "신청자 이름": data.name,
      "연락처": data.phone,
      "email": data.email,
      "희망 시작일": data.start || "상담 후 결정",
      "관심 지역·병원": data.region || "미기재",
      "문의 내용": data.memo || "없음",
      "접수 시각": data.receivedAt
    };

    fetch(APPLY_ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json", "Accept": "application/json" },
      body: JSON.stringify(payload)
    }).then(function (res) {
      return res.text().then(function (text) {
        var body = {};
        try { body = JSON.parse(text); } catch (err) { body = {}; }
        return { ok: res.ok, body: body };
      });
    }).then(function (result) {
      var flag = result.body && result.body.success;
      var ok = result.ok && (flag === true || String(flag).toLowerCase() === "true");
      if (!ok) throw new Error("send_failed");
      sending = false;
      setSending(false);
      showDone(data);
    }).catch(function () {
      sending = false;
      setSending(false);
      showSendError(data);
    });
  }

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    if (sending) return;
    var name = $("#applyName");
    var phone = $("#applyPhone");
    var email = $("#applyEmail");
    var agree = $("#applyAgree");
    var problems = [];

    markInvalid(name, !name.value.trim());
    markInvalid(phone, !/^[0-9+\-\s()]{8,20}$/.test(phone.value.trim()));
    markInvalid(email, !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.value.trim()));
    markInvalid(agree, !agree.checked);

    if (!name.value.trim()) problems.push("이름을 입력해 주세요.");
    if (!/^[0-9+\-\s()]{8,20}$/.test(phone.value.trim())) problems.push("연락처를 숫자와 - 로 입력해 주세요.");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.value.trim())) problems.push("이메일 주소를 확인해 주세요.");
    if (!agree.checked) problems.push("개인정보 수집·이용에 동의해 주세요.");

    if (problems.length) {
      errorEl.textContent = problems.join(" ");
      errorEl.hidden = false;
      var firstBad = $(".is-invalid", form);
      if (firstBad) firstBad.focus();
      return;
    }

    errorEl.hidden = true;
    var s = SUBJECTS.filter(function (x) { return x.id === select.value; })[0];
    var now = new Date();
    var receipt = "MGA-" + now.getFullYear() + pad(now.getMonth() + 1) + pad(now.getDate()) +
      "-" + String(Math.floor(1000 + Math.random() * 9000));

    sendApplication({
      receipt: receipt,
      subject: s.name,
      subjectEn: s.en,
      price: won(s.price),
      period: s.period,
      name: $("#applyName").value.trim(),
      phone: $("#applyPhone").value.trim(),
      email: $("#applyEmail").value.trim(),
      start: $("#applyStart").value,
      region: $("#applyRegion") ? $("#applyRegion").value.trim() : "",
      memo: $("#applyMemo").value.trim(),
      receivedAt: now.getFullYear() + "-" + pad(now.getMonth() + 1) + "-" + pad(now.getDate()) +
        " " + pad(now.getHours()) + ":" + pad(now.getMinutes())
    });
  });

  function escapeHtml(str) {
    return String(str).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  /* default start date = tomorrow */
  setDefaultStart();
})();
