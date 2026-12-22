/* =========================================================================
   코어로봇테크닉 전 단계(8단계 · 72차시) 메타데이터 & 교안 빌더
   교재 PDF 기반 100% 검수 완료 (LEVEL A, A+, B, B+, C1, C2, D1, D2)
========================================================================= */

window.CORE_ROBOT_DATA = window.CORE_ROBOT_DATA || {};

window.STAGE_ORDER = ['A', 'AP', 'B', 'BP', 'C1', 'C2', 'D1', 'D2'];

window.STAGE_META = {
  A: {
    key: 'A',
    label: 'LEVEL A (12차시)',
    short: 'LEVEL A',
    subtitle: '유선 조종·기초 메커니즘 입문',
    targetGrade: '초등 1~2학년 (입문)',
    hardware: '유선 케이블 컨트롤러 · DC모터(최대 2개) · DC모터컨트롤보드 · AAA 건전지×4',
    gradient: 'from-sky-600 to-blue-700',
    accent: 'text-sky-700',
    soft: 'bg-sky-50 border-sky-200',
    badgeBg: 'bg-sky-100 text-sky-800',
    kit: '코어로봇테크닉 A단계 키트, 케이블 컨트롤러, DC모터컨트롤보드, 핀툴, AAA 건전지×4',
    quickGuide: {
      title: 'LEVEL A/A+ 유선 컨트롤러 & 기초 조립 가이드',
      steps: [
        '건전지 극성 확인: 케이블 컨트롤러에 AAA 건전지 4개의 (+), (-) 방향을 정확히 맞춥니다.',
        '케이블 연결: 컨트롤러 ↔ DC모터컨트롤보드 커넥터를 딸깍 소리가 날 때까지 끝까지 끼웁니다.',
        '모터 포트 점검: 좌·우 DC모터 방향이 반대일 경우 커넥터 방향 또는 포트(M1/M2)를 교차 연결합니다.',
        '핀 구분 지도: 움직이는 관절은 [1단/3·4단 링크핀], 튼튼히 고정할 곳은 [1단/2단 고정핀]을 사용합니다.'
      ],
      warnings: [
        '핀을 뺄 때 절대 치아(입)를 사용하지 않고 반드시 [핀툴]을 사용하도록 지도합니다.',
        '수업 종료 후 건전지 방전을 막기 위해 컨트롤러 전선을 분리하고 스위치를 OFF로 둡니다.'
      ]
    }
  },
  AP: {
    key: 'AP',
    label: 'LEVEL A+ (12차시)',
    short: 'LEVEL A+',
    subtitle: '유선 링크·기어·마찰력 심화',
    targetGrade: '초등 1~3학년 (초급 심화)',
    hardware: '유선 케이블 컨트롤러 · 확장 브릭/패널 · 12/36기어 · 링크핀 · AAA 건전지×4',
    gradient: 'from-emerald-600 to-teal-700',
    accent: 'text-emerald-700',
    soft: 'bg-emerald-50 border-emerald-200',
    badgeBg: 'bg-emerald-100 text-emerald-800',
    kit: '코어로봇테크닉 A+단계 키트, 케이블 컨트롤러, 핀툴, AAA 건전지×4',
    quickGuide: {
      title: 'LEVEL A+ 링크·기어비 심화 가이드',
      steps: [
        '기어비 원리: 36기어(큰 기어) → 12기어(작은 기어)는 속도 3배 가속, 반대는 힘(토크) 3배 감속입니다.',
        '링크 관절 확인: 자벌레봇·보행로봇·거미봇의 관절은 조립 후 손으로 기어를 돌려 걸림이 없는지 먼저 확인합니다.',
        '마찰력 튜닝: 바운스봇·자벌레봇은 매끈한 책상보다 적당한 마찰이 있는 종이/매트 위에서 잘 전진합니다.'
      ],
      warnings: [
        '링크핀 자리에 고정핀을 끼우면 모터에 과부하가 걸려 움직이지 않습니다.',
        '전선이 링크 관절이나 회전 기어에 감기지 않도록 프레임 바깥쪽으로 정리합니다.'
      ]
    }
  },
  B: {
    key: 'B',
    label: 'LEVEL B (12차시)',
    short: 'LEVEL B',
    subtitle: '메인보드·무선조종·페어링 입문',
    targetGrade: '초등 2~4학년 (중급 입문)',
    hardware: '무선 조종기(AAA×2) · 메인보드(SET/START) · 배터리 홀더(AA×4) · DC모터×2',
    gradient: 'from-amber-500 to-orange-600',
    accent: 'text-amber-700',
    soft: 'bg-amber-50 border-amber-200',
    badgeBg: 'bg-amber-100 text-amber-900',
    kit: '코어로봇테크닉 B단계 키트, 메인보드, 무선조종기, 배터리 홀더(AA×4), AAA×2, 핀툴',
    quickGuide: {
      title: 'LEVEL B/B+ 메인보드 & 무선조종기 1:1 페어링 가이드',
      steps: [
        '1단계 (전원 ON): 메인보드 POWER IN에 배터리 홀더를 연결 후 전원 ON → 미연결 시 D1, D2가 노란색 점등.',
        '2단계 (페어링 모드): 메인보드 [SET] 버튼을 2초 이상 누르면 D1, D2 빨간색 후 D1이 파란색으로 깜빡임.',
        '3단계 (조종기 연결): 무선조종기 [E] 버튼을 누른 상태에서 전원 ON → LED 깜빡임 후 연결 완료(D1, D2 흰색)!',
        '4단계 (내장 모드 실행): 메모리봇·드래곤봇 등은 [SET] 버튼으로 모드 선택 후 [START] 버튼으로 실행합니다.'
      ],
      warnings: [
        '최초 1회 페어링하면 전원을 꺼도 유지됩니다. 교실 내 혼선 시 1명씩 순서대로 페어링하세요.',
        'M1·M2 배선 시 1번(검정선), 2번(빨간선) 순서를 교재 완성도와 일치시키면 조종 방향이 정확해집니다.'
      ]
    }
  },
  BP: {
    key: 'BP',
    label: 'LEVEL B+ (12차시)',
    short: 'LEVEL B+',
    subtitle: '무선 제어·다족보행·서스펜션 심화',
    targetGrade: '초등 3~5학년 (중급 심화)',
    hardware: '무선 조종기 · 메인보드 · 감속/가속 기어 · 수직기어 · 서스펜션 링크',
    gradient: 'from-rose-600 to-red-700',
    accent: 'text-rose-700',
    soft: 'bg-rose-50 border-rose-200',
    badgeBg: 'bg-rose-100 text-rose-800',
    kit: '코어로봇테크닉 B+단계 키트, 메인보드, 무선조종기, 배터리 홀더, 핀툴',
    quickGuide: {
      title: 'LEVEL B+ 복합 구동 & 기어 변환 가이드',
      steps: [
        '단일 모터 복합 구동(사마귀봇): 하나의 모터가 주행과 앞다리 사냥 동작을 동시에 구동하므로 기어 맞물림이 핵심입니다.',
        '수직 동력 변환(헬기봇 파치): 수평 회전 동력을 수직 축으로 바꿔 상단 로터를 36:12 가속 회전시킵니다.',
        '서스펜션 점검(탐사봇 큐리): 바퀴 연결 링크가 위아래로 유연하게 흔들리며 충격을 흡수하는지 손으로 눌러 테스트합니다.'
      ],
      warnings: [
        '도그봇 치와의 브릭 발사 기능은 절대 친구 얼굴을 향하지 않고 지정된 표적에만 사용합니다.',
        '부품 수가 70~100개로 늘어나므로 조립 전 [필요한 부품 준비] 체크 시간을 3분 확보하세요.'
      ]
    }
  },
  C1: {
    key: 'C1',
    label: 'LEVEL C1 (6차시)',
    short: 'LEVEL C1',
    subtitle: '캐터필러(무한궤도)·9V 배틀 응용',
    targetGrade: '초등 3~5학년 (고급 전반)',
    hardware: '캐터필러×60 · 12기어휠×4 · 9V 배터리홀더 · 메인보드 · DC모터×3(구동2+무기1)',
    gradient: 'from-violet-600 to-purple-700',
    accent: 'text-violet-700',
    soft: 'bg-violet-50 border-violet-200',
    badgeBg: 'bg-violet-100 text-violet-800',
    kit: '코어로봇테크닉 C1 키트, 캐터필러(무한궤도), 9V 배터리, 메인보드, 무선조종기, 핀툴',
    quickGuide: {
      title: 'LEVEL C1 캐터필러 & 36:12 가속 무기 가이드',
      steps: [
        '캐터필러 장력: 너무 팽팽하면 모터가 멈추고, 너무 느슨하면 벗겨집니다. 손가락으로 눌렀을 때 살짝 들어가는 장력이 최적입니다.',
        '배틀 무기 가속: 기능부 모터에 36기어, 무기 축에 12기어를 연결해 3배 빠른 회전력을 만듭니다.',
        '9V 전원 관리: C단계는 고출력 9V 전원을 사용하므로 미사용 시 반드시 전원 스위치를 OFF로 둡니다.'
      ],
      warnings: [
        '드럼·스윙·토네이도 회전 무기가 돌 때 손가락을 대지 않도록 안전 거리를 유지합니다.',
        '배틀 경기 전 부품 이탈을 막기 위해 고정핀과 부싱이 끝까지 끼워졌는지 2차 점검합니다.'
      ]
    }
  },
  C2: {
    key: 'C2',
    label: 'LEVEL C2 (6차시)',
    short: 'LEVEL C2',
    subtitle: '8족보행·청소·전갈·베벨기어 응용',
    targetGrade: '초등 4~6학년 (고급 후반)',
    hardware: '캐터필러 · 8족 링크 · 베벨기어 · 물티슈 청소부 · 메인보드 · 무선조종기',
    gradient: 'from-fuchsia-600 to-purple-800',
    accent: 'text-fuchsia-700',
    soft: 'bg-fuchsia-50 border-fuchsia-200',
    badgeBg: 'bg-fuchsia-100 text-fuchsia-800',
    kit: '코어로봇테크닉 C2 키트, 캐터필러, 메인보드, 무선조종기, 물티슈(7차시), 핀툴',
    quickGuide: {
      title: 'LEVEL C2 다족 보행 & 베벨기어 가이드',
      steps: [
        '8족 보행(워봇): 좌우 4개씩 총 8개 다리의 링크 위상(각도)이 대칭이어야 흔들리지 않고 전진합니다.',
        '베벨기어 변환(집게봇 딱딱): 수직 회전을 수평 회전으로 바꾸는 기어 맞물림 간격을 정확히 맞춥니다.',
        '가오리봇 클린: 뒤쪽 회전판에 물티슈를 끼울 때 축에 감기지 않도록 모서리를 단단히 고정합니다.'
      ],
      warnings: [
        '전갈봇 스콜의 꼬리 타격 미션은 로봇 대 로봇(또는 종이컵 표적)으로만 진행하고 손을 대지 않습니다.'
      ]
    }
  },
  D1: {
    key: 'D1',
    label: 'LEVEL D1 (6차시)',
    short: 'LEVEL D1',
    subtitle: '대형 캐터필러·4모터·랙기어 리프트',
    targetGrade: '초등 4~6학년 (마스터 전반)',
    hardware: '캐터필러×100 · DC모터 최대 4개 · 다단감속 기어 · 랙기어 & 랙홀더 · 메인보드',
    gradient: 'from-indigo-700 to-slate-800',
    accent: 'text-indigo-700',
    soft: 'bg-indigo-50 border-indigo-200',
    badgeBg: 'bg-indigo-100 text-indigo-800',
    kit: '코어로봇테크닉 D1 키트, 캐터필러, 랙홀더/랙기어, 메인보드, 무선조종기, 핀툴',
    quickGuide: {
      title: 'LEVEL D1 2차시 대형 프로젝트 & 랙기어 가이드',
      steps: [
        '2차시 연계(쉴어 1·2 / 리프 1·2): 1차시에 하부 구동부·프레임을 완성해 보관하고, 2차시에 상부 기능부·배선·미션을 완수합니다.',
        '4모터 양면 궤도(필러): 좌·우 각 2개씩 총 4개 DC모터의 회전 방향을 통일해야 뒤집어져도 정상 주행합니다.',
        '랙&피니언(지게봇 리프): 모터 회전이 랙기어를 통해 수직 상하 운동으로 바뀌며, 끝단 도달 시 스위치를 즉시 떼어 과부하를 방지합니다.'
      ],
      warnings: [
        '2차시 연계 모델은 1차시 종료 시 이름표를 붙여 파손 없이 트레이에 보관합니다.',
        '다단 감속 도어·리프트가 한계점에 닿았을 때 버튼을 계속 누르지 않도록 지도합니다.'
      ]
    }
  },
  D2: {
    key: 'D2',
    label: 'LEVEL D2 (6차시)',
    short: 'LEVEL D2',
    subtitle: '서보모터(180° 제어)·4WD·연발 탱크',
    targetGrade: '초등 5~6학년 · 중등 입문 (마스터 후반)',
    hardware: '서보모터(180° 각도 제어) · 36:12 가속 기어 · 4WD 구동 · 캐터필러 · 연발 탄창 포대',
    gradient: 'from-cyan-700 to-slate-800',
    accent: 'text-cyan-700',
    soft: 'bg-cyan-50 border-cyan-200',
    badgeBg: 'bg-cyan-100 text-cyan-800',
    kit: '코어로봇테크닉 D2 키트, 서보모터, 캐터필러, 메인보드, 무선조종기, 핀툴',
    quickGuide: {
      title: 'LEVEL D2 서보모터 영점(중립) & 조향 가이드',
      steps: [
        '서보모터 영점 맞추기(필수!): 조향 장치나 포대를 끼우기 전, 메인보드 전원을 켜서 서보모터가 가운데(90° 중립)에 정렬된 상태에서 혼/브릭을 결합합니다.',
        '기어비 수학(포뮬러봇 F1): 모터 36기어 1회전 = 바퀴 12기어 3회전(36÷12=3배 가속) 원리를 학생과 함께 계산해 봅니다.',
        '연발 탄창(탱크봇 시저): 서보모터 포대 각도 조절 후 탄창 브릭이 부드럽게 장전·발사되는지 확인합니다.'
      ],
      warnings: [
        '서보모터 축을 손으로 억지로 강하게 비틀면 내부 기어가 손상될 수 있으므로 전원을 켠 상태에서 조종기로만 각도를 움직입니다.',
        '탱크봇 시저 발사 미션은 반드시 안전선 뒤에서 종이컵/표적만을 향해 발사합니다.'
      ]
    }
  }
};

window.SLIDE_STAGES = [
  { idx: 0, short: '1. 도입',     time: '0~4분 (4분)',    phase: 'Engage · 도입' },
  { idx: 1, short: '2. 스토리',   time: '4~9분 (5분)',    phase: 'Explore · 탐구' },
  { idx: 2, short: '3. 깜짝비밀', time: '9~12분 (3분)',   phase: 'Explore · 발견' },
  { idx: 3, short: '4. 유튜브',   time: '12~16분 (4분)',  phase: 'Explain · 영상' },
  { idx: 4, short: '5. 과학원리', time: '16~20분 (4분)',  phase: 'Explain · 실험' },
  { idx: 5, short: '6. 40분조립', time: '20~60분 (40분)', phase: 'Elaborate · 제작' },
  { idx: 6, short: '7. OX퀴즈',   time: '60~64분 (4분)',  phase: 'Evaluate · 확인' },
  { idx: 7, short: '8. 로봇게임', time: '64~75분 (11분)', phase: 'Elaborate · 경기' },
  { idx: 8, short: '9. 마무리',   time: '75~80분 (5분)',  phase: 'Evaluate · 정리·분해안내' }
];

window.buildLesson = function(stageKey, idx, r) {
  const st = window.STAGE_META[stageKey];
  const id = String(idx + 1).padStart(2, '0');
  const shortName = r.s || r.n.split('-')[0].trim();
  const isCreative = r.n.includes('창작');
  const diff = r.diff || (stageKey === 'A' ? 2 : stageKey === 'AP' ? 2 : stageKey === 'B' ? 3 : stageKey === 'BP' ? 3 : stageKey === 'C1' || stageKey === 'C2' ? 4 : 5);

  const badgeNoWonri = r.b.replace(/\s*원리$/, '');
  const goals = r.goals || {
    knowledge: `${badgeNoWonri}의 핵심 과학·공학 원리를 자신의 말로 설명할 수 있다.`,
    skill: `${r.n}의 주요 구동부 및 기능부를 조립도에 따라 정확히 제작하고 조종할 수 있다.`,
    attitude: `안전 수칙과 핀툴 사용 약속을 지키며 친구들과 협력해 미션 경기에 참여한다.`
  };

  const steam = r.steam || {
    S: r.b.split(',')[0].trim(),
    T: st.subtitle,
    E: `${shortName} 구조 설계 및 조립`,
    A: '나만의 외형 꾸미기·스토리텔링',
    M: '부품 수량 세기·대칭·시간 측정'
  };

  const debug = r.debug || [
    ['로봇이 작동하지 않거나 힘이 약해요', '건전지 잔량 및 (+)/(-) 극성, 전원 스위치 ON 상태와 커넥터 결속을 먼저 확인합니다.'],
    ['움직임이 뻑뻑하거나 한쪽으로 휘어요', '관절 부위에 고정핀 대신 링크핀이 끼워졌는지, 좌우 바퀴·기어 대칭을 점검합니다.']
  ];

  const diffGuide = r.diffGuide || {
    low: `조립 전 핵심 부품(${r.parts || '모터·기어·브릭'})을 미리 분류해 주고, 구동부 조립 단계에서 1:1로 핀 결합 방향을 확인해 주세요.`,
    high: `기본 모델 완성 후 '${r.gm[0]}' 미션에 유리하도록 범퍼·무게중심·기어비를 스스로 튜닝해 보는 확장 과제를 제시하세요.`
  };

  const rubric = [
    { level: '상 (우수)', desc: `${badgeNoWonri} 원리를 정확히 이해하고, 스스로 오류를 수정(디버깅)하며 미션 경기를 창의적으로 완수함.` },
    { level: '중 (보통)', desc: `교사의 안내에 따라 ${r.n}을(를) 완성하고 기본 조종 및 퀴즈·게임 활동에 성실히 참여함.` },
    { level: '하 (노력)', desc: `조립 단계에서 도움이 필요하나, 흥미를 가지고 끝까지 완성하여 작동 원리를 체험함.` }
  ];

  const isTwoWeekPart1 = r.n.endsWith(' 1');
  const disassembleNote = isTwoWeekPart1
    ? `※ 이번 모형은 2주 완성 대형 프로젝트(1차시)이므로 분해하지 않고 다음 주에 이어서 조립합니다!`
    : `※ 집에서 완성한 로봇을 충분히 가지고 논 뒤, 다음 수업 전까지 핀툴로 분해해서 부품통에 모두 담아 보내주세요!`;
  const parentMsg = r.parentMsg ||
    `[코어로봇테크닉 ${st.short} ${id}차시 수업 안내]\n안녕하세요, 학부모님! 오늘 우리 아이들은 '${r.n}' 로봇을 직접 제작하며 [${r.b}] 원리를 탐구했습니다.\n1분 즉석 실험('${r.ex[0]}')으로 원리를 몸소 체험한 뒤, 40분 집중 조립과 '${r.gm[0]}' 팀 미션까지 멋지게 완수했답니다.\n집에서도 아이가 완성한 로봇의 원리를 이야기할 수 있도록 "오늘 만든 ${shortName}은 어떤 원리로 움직여?"라고 물어봐 주세요! 😊\n${disassembleNote}`;

  const lessonKey = `${stageKey}_${id}`;
  const curatedVideos = (window.CORE_ROBOT_VIDEOS && window.CORE_ROBOT_VIDEOS[lessonKey]) || [];
  const manualInfo = (window.CORE_ROBOT_MANUALS && window.CORE_ROBOT_MANUALS[lessonKey]) || null;

  return {
    stageKey,
    id,
    lessonKey,
    img: r.img !== undefined ? r.img : (isCreative ? null : `assets/robots/${stageKey}_${id}.png`),
    charImg: isCreative ? 'assets/characters/CREATIVE.png' : `assets/characters/${stageKey}_${id}.png`,
    manual: manualInfo,
    isCreative,
    emoji: r.e,
    name: r.n,
    shortName,
    themeBadge: r.b,
    diff,
    parts: r.parts || st.hardware,
    steam,
    goals,
    learningGoal: r.g || `${badgeNoWonri} 원리를 이해하고, ${r.n}을(를) 정확히 조립하여 미션 경기를 완수한다.`,
    materials: r.m ? `${st.kit}, ${r.m}` : `${st.kit}, 마스킹테이프, 교재 활동지`,
    openingQuestion: r.q,
    storyTitle: r.stT,
    storySubtitle: r.stS,
    storyPoints: r.stP.map((p) => ({ icon: p[0], title: p[1], desc: p[2] })),
    secretsTitle: `${r.n}에 숨겨진 깜짝 비밀 3가지!`,
    secrets: r.sec.map((s, i) => ({ tag: `비밀 ${i + 1}`, title: s[0], desc: s[1] })),
    videoQueries: r.yt.map((y, i) => ({ query: y[0], title: y[1], badge: `추천 ${i + 1} · ${y[2]}` })),
    videos: curatedVideos,
    videoQuestions: [
      `영상 속에서 ${r.n}과(와) 관련된 핵심 원리는 무엇이었나요?`,
      `우리 생활 속에서 이 원리가 쓰이는 또 다른 기계나 로봇은 무엇이 있을까요?`
    ],
    principleTitle: r.prT,
    principleSteps: r.prS.map((p, i) => ({ step: `${i + 1}단계`, title: p[0], desc: p[1] })),
    experimentTitle: r.ex[0],
    experimentDesc: r.ex[1],
    assemblyTips: r.tips,
    debug,
    diffGuide,
    rubric,
    parentMsg,
    quizzes: r.qz.map((q) => ({ q: q[0], a: q[1], explain: q[2] })),
    gameTitle: r.gm[0],
    gameSubtitle: r.gm[1],
    gameRounds: [
      { name: `ROUND 1 · ${r.gm[2]} (4분)`, desc: r.gm[3] },
      { name: `ROUND 2 · ${r.gm[4]} (7분)`, desc: r.gm[5] }
    ],
    gameSafety: r.gm[6] || '로봇이 책상 아래로 떨어지지 않게 안전 가드를 만들고, 전선과 회전 부품에 손가락을 대지 않아요!',
    recapKeywords: r.kw,
    scripts: [
      `"안녕 친구들! 오늘은 ${st.short} ${id}차시, 멋진 '${r.n}'을 만들어 볼 거예요! 먼저 호기심 질문! ${r.q} 다 같이 상상해 볼까요?"`,
      `"이제 교재 속 '${r.stT}' 이야기를 들어볼까요? ${r.stP[0][1]}부터 ${r.stP[2][1]}까지, 실제 기계와 자연의 지혜가 로봇 속에 쏙 들어있답니다!"`,
      `"선물 카드를 하나씩 눌러볼까요? 열기 전에 어떤 비밀이 숨어 있을지 먼저 추측해 보세요!"`,
      `"상황에 맞는 추천 영상 4개 중 1~2개를 골라 바로 재생해 볼게요! 영상을 보고 아래 두 가지 질문으로 생각을 나눠 봅시다!"`,
      `"우리 '${r.n}'이 움직이는 핵심 원리는 '${r.prT}'예요! 다 같이 1분 즉석 실험 '${r.ex[0]}'을 해볼까요?"`,
      `"40분 집중 조립 타이머를 시작합니다! 부품 수량을 먼저 확인하고, 핀툴을 안전하게 사용하며 조립 약속 4가지를 체크하며 차근차근 완성해 봐요!"`,
      `"로봇 완성! 모두 큰 박수~ 머리 위로 O, X를 만들며 반짝 복습 퀴즈 3문제를 풀어 볼까요?"`,
      `"기다리던 로봇 게임 '${r.gm[0]}' 시간! 먼저 4분 연습·튜닝 후 7분 본선 팀 대결을 진행할게요. 점수판을 주목해 주세요!"`,
      `"오늘 ${st.short} ${id}차시 정말 최고였어요! 먼저 스위치 OFF하고 책상·바닥에 떨어진 핀과 남은 부품을 부품통에 깔끔하게 정리해 주세요. 그리고 중요한 약속! 오늘 만든 '${r.n}'은 집에서 가족들과 재미있게 가지고 논 뒤, 다음 수업 시간 전까지 핀툴로 안전하게 분해해서 부품통에 모두 담아 가져와야 다음 로봇을 만들 수 있어요! 꼭 기억하고 칭찬 도장 받아 가세요!"`
    ]
  };
};
