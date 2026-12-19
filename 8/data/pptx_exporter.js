/* =========================================================================
   코어로봇테크닉 8 in 1 — PowerPoint (.pptx) 자동 생성 모듈 (PptxGenJS 기반)
   1) exportLessonPptx()  : 현재 모형 × 선택 단계(초급/중급/고급) 12슬라이드 수업 PPTX
   2) exportFullGuidePptx(): 전체 8종 통합 지도안 PPTX (표지·체계·8종×2장·안전치트시트)
   3) exportPlanPptx()    : 방과후·늘봄학교 제출용 연간 운영계획서 PPTX
========================================================================= */

const PptxExporter = (() => {
  const FONT = 'Malgun Gothic';
  const C = {
    navy: '0F172A',
    slate: '334155',
    muted: '64748B',
    light: 'F8FAFC',
    border: 'CBD5E1',
    white: 'FFFFFF',
    amber: 'F59E0B',
    amberSoft: 'FEF3C7',
    emerald: '059669',
    emeraldSoft: 'ECFDF5',
    sky: '0284C7',
    skySoft: 'F0F9FF',
    violet: '7C3AED',
    violetSoft: 'F5F3FF',
    rose: 'E11D48',
    roseSoft: 'FFF1F2'
  };

  function getLevelColor(levelKey) {
    if (levelKey === 'intermediate') return C.sky;
    if (levelKey === 'advanced') return C.violet;
    return C.emerald;
  }

  /* 이미지 URL을 base64 DataURL로 안전하게 변환 (HTTPS/GitHub Pages 및 로컬 지원, 실패 시 null) */
  async function loadImageBase64(relPath) {
    try {
      const resp = await fetch(relPath);
      if (!resp.ok) return null;
      const blob = await resp.blob();
      return await new Promise((resolve) => {
        const reader = new FileReader();
        reader.onloadend = () => resolve(reader.result);
        reader.onerror = () => resolve(null);
        reader.readAsDataURL(blob);
      });
    } catch (e) {
      return null;
    }
  }

  function addHeader(slide, badgeText, titleText, accentColor, pageLabel) {
    slide.background = { color: C.white };
    // Top thin accent bar
    slide.addShape('rect', { x: 0, y: 0, w: 13.333, h: 0.12, fill: { color: accentColor }, line: { type: 'none' } });
    // Badge pill
    slide.addShape('roundRect', { x: 0.55, y: 0.32, w: 3.1, h: 0.36, fill: { color: accentColor }, line: { type: 'none' }, rectRadius: 0.18 });
    slide.addText(badgeText, { x: 0.55, y: 0.32, w: 3.1, h: 0.36, fontFace: FONT, fontSize: 11, bold: true, color: C.white, align: 'center', valign: 'middle' });
    // Right page label
    if (pageLabel) {
      slide.addText(pageLabel, { x: 9.8, y: 0.32, w: 3.0, h: 0.36, fontFace: FONT, fontSize: 11, bold: true, color: C.muted, align: 'right', valign: 'middle' });
    }
    // Slide title
    slide.addText(titleText, { x: 0.55, y: 0.78, w: 12.2, h: 0.58, fontFace: FONT, fontSize: 24, bold: true, color: C.navy, valign: 'middle' });
    // Divider line
    slide.addShape('line', { x: 0.55, y: 1.42, w: 12.23, h: 0, line: { color: C.border, width: 1 } });
  }

  function addFooter(slide, text) {
    slide.addText(text, { x: 0.55, y: 7.08, w: 12.23, h: 0.3, fontFace: FONT, fontSize: 9.5, color: C.muted, align: 'right' });
  }

  function checkLib() {
    if (typeof PptxGenJS === 'undefined') {
      if (typeof showToast === 'function') showToast('⚠️ PPTX 변환 라이브러리를 불러오는 중입니다. 잠시 후 다시 시도해 주세요.');
      return false;
    }
    return true;
  }

  /* =========================================================================
     1. 차시별 수업 PPTX (현재 모형 × 선택 단계 · 12슬라이드 + 강사 대본 노트)
  ========================================================================= */
  async function exportLessonPptx(modelIdx, levelKey) {
    if (!checkLib()) return;
    const m = getModelForLevel(modelIdx, levelKey);
    const lv = m.levelInfo;
    const accent = getLevelColor(levelKey);
    const obj = m.objectives || { knowledge: m.learningGoal, skill: '', attitude: '' };
    const rub = m.rubric || { high: '', mid: '', low: '' };

    if (typeof showToast === 'function') showToast(`📊 [${lv.label}] ${m.name} 수업 PPTX를 생성하고 있습니다...`);

    const pptx = new PptxGenJS();
    pptx.layout = 'LAYOUT_WIDE'; // 13.333 x 7.5 in
    pptx.author = '코어로봇테크닉 8 in 1';
    pptx.title = `${m.id}. ${m.name} (${lv.label}) 80분 수업 PPTX`;

    const realImgData = await loadImageBase64(m.realPhoto || m.completedPhoto);
    const model3dData = await loadImageBase64(m.completedPhoto);

    /* ---------- SLIDE 1: 표지 ---------- */
    {
      const s = pptx.addSlide();
      s.background = { color: C.navy };
      s.addShape('rect', { x: 0, y: 0, w: 13.333, h: 0.16, fill: { color: C.amber }, line: { type: 'none' } });
      s.addShape('roundRect', { x: 0.65, y: 0.6, w: 3.4, h: 0.44, fill: { color: accent }, line: { type: 'none' }, rectRadius: 0.22 });
      s.addText(`${lv.emoji} ${lv.label} 과정 · ${lv.grade}`, { x: 0.65, y: 0.6, w: 3.4, h: 0.44, fontFace: FONT, fontSize: 13, bold: true, color: C.white, align: 'center', valign: 'middle' });

      s.addText(`${m.id}호 · ${m.difficultyLabel} · ${m.assemblyStepsCount}단계 · ${m.steamTags.join(' / ')}`, { x: 0.65, y: 1.2, w: 7.5, h: 0.35, fontFace: FONT, fontSize: 12, bold: true, color: 'CBD5E1' });
      s.addText(`${m.emoji} ${m.name}`, { x: 0.65, y: 1.65, w: 7.6, h: 1.1, fontFace: FONT, fontSize: 40, bold: true, color: C.white });
      s.addText(m.curriculumLink || m.themeBadge, { x: 0.65, y: 2.75, w: 7.5, h: 0.45, fontFace: FONT, fontSize: 14, bold: true, color: 'FDE68A' });

      // Opening question box
      s.addShape('roundRect', { x: 0.65, y: 3.4, w: 7.4, h: 1.65, fill: { color: '1E293B' }, line: { color: C.amber, width: 1.5 }, rectRadius: 0.2 });
      s.addText(`❓ 오늘의 ${lv.label} 호기심 질문`, { x: 0.9, y: 3.55, w: 6.9, h: 0.35, fontFace: FONT, fontSize: 12, bold: true, color: 'FBBF24' });
      s.addText(`"${m.openingQuestion}"`, { x: 0.9, y: 3.92, w: 6.9, h: 1.0, fontFace: FONT, fontSize: 17, bold: true, color: C.white, valign: 'top' });

      // Warmup box
      s.addShape('roundRect', { x: 0.65, y: 5.28, w: 7.4, h: 0.95, fill: { color: '1E293B' }, line: { color: '334155', width: 1 }, rectRadius: 0.16 });
      s.addText(`🏃 몸풀기 미션: ${m.warmupMission}`, { x: 0.9, y: 5.38, w: 6.9, h: 0.75, fontFace: FONT, fontSize: 12.5, color: 'E2E8F0', valign: 'middle' });

      // Right photo card
      s.addShape('roundRect', { x: 8.45, y: 1.15, w: 4.25, h: 5.1, fill: { color: C.white }, line: { color: C.amber, width: 2 }, rectRadius: 0.25 });
      if (realImgData) {
        s.addImage({ data: realImgData, x: 8.7, y: 1.45, w: 3.75, h: 3.9, sizing: { type: 'contain', w: 3.75, h: 3.9 } });
      }
      s.addText('코어로봇테크닉 8 in 1 · 완성 모형', { x: 8.45, y: 5.55, w: 4.25, h: 0.45, fontFace: FONT, fontSize: 12, bold: true, color: C.slate, align: 'center', valign: 'middle' });
      s.addText('코어로봇테크닉 8 in 1 방과후·늘봄학교 80분 STEAM 수업 슬라이드', { x: 0.65, y: 6.75, w: 12.0, h: 0.35, fontFace: FONT, fontSize: 10.5, color: '94A3B8' });
      s.addNotes(`[1. 도입 0~5분 강사 대본]\n${m.openingScript}`);
    }

    /* ---------- SLIDE 2: 3영역 학습목표 & 80분 로드맵 ---------- */
    {
      const s = pptx.addSlide();
      addHeader(s, `${lv.emoji} ${lv.label} · 수업 설계`, '오늘의 3영역 학습목표 & 80분 STEAM 5E 시간표', accent, '2 / 12');

      const objCards = [
        { tag: '지식 (Knowledge)', text: obj.knowledge, bg: C.emeraldSoft, col: C.emerald },
        { tag: '기능 (Skill)', text: obj.skill, bg: C.skySoft, col: C.sky },
        { tag: '태도 (Attitude)', text: obj.attitude, bg: C.violetSoft, col: C.violet }
      ];
      objCards.forEach((c, idx) => {
        const x = 0.55 + idx * 4.15;
        s.addShape('roundRect', { x, y: 1.65, w: 3.93, h: 1.9, fill: { color: c.bg }, line: { color: c.col, width: 1.5 }, rectRadius: 0.16 });
        s.addText(`🎯 ${c.tag}`, { x: x + 0.2, y: 1.8, w: 3.53, h: 0.36, fontFace: FONT, fontSize: 13, bold: true, color: c.col });
        s.addText(c.text, { x: x + 0.2, y: 2.22, w: 3.53, h: 1.2, fontFace: FONT, fontSize: 12.5, color: C.navy, valign: 'top' });
      });

      const rows = [
        [
          { text: '시간 (80분)', options: { bold: true, fill: { color: C.navy }, color: C.white } },
          { text: '5E 단계', options: { bold: true, fill: { color: C.navy }, color: C.white } },
          { text: '주요 수업 활동', options: { bold: true, fill: { color: C.navy }, color: C.white } }
        ],
        ['0~5분 (5분)', 'Engage (도입)', `완성 모형 관찰 및 호기심 질문 · 몸풀기 미션`],
        ['5~15분 (10분)', 'Explore (탐구)', `${m.storyTitle} (4단계) + 깜짝 비밀/심화 팩트 4가지`],
        ['15~25분 (10분)', 'Explain (영상·원리)', `추천 유튜브 영상 시청 + ${m.principleTitle} & 탐구 실험`],
        ['25~55분 (30분)', 'Elaborate (조립)', `핵심 부품·실수 방지 점검(5분) + 타이머 집중 조립 & 고장 점검(25분)`],
        ['55~73분 (18분)', 'Evaluate·Elaborate', `반짝 O/X 퀴즈 5문항(5분) + ${m.gameTitle}`],
        ['73~80분 (7분)', 'Evaluate (마무리)', `창의 개조 3가지 · 활동지 · 스위치 OFF 정리 · 칭찬 도장`]
      ];
      s.addTable(rows, {
        x: 0.55, y: 3.78, w: 12.23, colW: [2.1, 2.5, 7.63],
        fontFace: FONT, fontSize: 11.5, color: C.navy,
        border: { pt: 0.8, color: C.border }, fill: { color: C.white },
        valign: 'middle', rowH: 0.44
      });
      addFooter(s, `준비물: ${m.materials}`);
    }

    /* ---------- SLIDE 3: 메인 스토리 (4단계) ---------- */
    {
      const s = pptx.addSlide();
      addHeader(s, '📖 Explore · 메인 스토리', m.storyTitle, accent, '3 / 12 · 5~11분');
      s.addText(m.storySubtitle, { x: 0.55, y: 1.52, w: 12.2, h: 0.35, fontFace: FONT, fontSize: 13, bold: true, color: C.muted });

      m.storyPoints.slice(0, 4).forEach((pt, idx) => {
        const col = idx % 2;
        const row = Math.floor(idx / 2);
        const x = 0.55 + col * 6.22;
        const y = 2.0 + row * 1.95;
        s.addShape('roundRect', { x, y, w: 6.0, h: 1.78, fill: { color: C.light }, line: { color: C.border, width: 1.2 }, rectRadius: 0.16 });
        s.addShape('roundRect', { x: x + 0.18, y: y + 0.18, w: 0.5, h: 0.44, fill: { color: accent }, line: { type: 'none' }, rectRadius: 0.1 });
        s.addText(`${idx + 1}`, { x: x + 0.18, y: y + 0.18, w: 0.5, h: 0.44, fontFace: FONT, fontSize: 15, bold: true, color: C.white, align: 'center', valign: 'middle' });
        s.addText(pt.title, { x: x + 0.8, y: y + 0.18, w: 5.0, h: 0.44, fontFace: FONT, fontSize: 15, bold: true, color: C.navy, valign: 'middle' });
        s.addText(pt.desc, { x: x + 0.22, y: y + 0.72, w: 5.56, h: 0.95, fontFace: FONT, fontSize: 12, color: C.slate, valign: 'top' });
      });

      s.addShape('roundRect', { x: 0.55, y: 6.02, w: 12.23, h: 0.85, fill: { color: C.amberSoft }, line: { color: C.amber, width: 1.2 }, rectRadius: 0.14 });
      s.addText(`💬 선생님과 톡톡! 생각 질문:  ${m.storyTalkQuestion}`, { x: 0.78, y: 6.1, w: 11.8, h: 0.68, fontFace: FONT, fontSize: 13, bold: true, color: C.navy, valign: 'middle' });
      s.addNotes(`[2. 메인 스토리 강사 대본]\n${m.storyScript}`);
    }

    /* ---------- SLIDE 4: 깜짝 비밀 / 심화 팩트 4가지 ---------- */
    {
      const s = pptx.addSlide();
      addHeader(s, '✨ Explore · 호기심 탐구', m.secretsTitle, accent, '4 / 12 · 11~15분');

      m.secrets.slice(0, 4).forEach((sec, idx) => {
        const col = idx % 2;
        const row = Math.floor(idx / 2);
        const x = 0.55 + col * 6.22;
        const y = 1.7 + row * 2.45;
        s.addShape('roundRect', { x, y, w: 6.0, h: 2.25, fill: { color: C.skySoft }, line: { color: accent, width: 1.5 }, rectRadius: 0.18 });
        s.addShape('roundRect', { x: x + 0.2, y: y + 0.2, w: 1.2, h: 0.36, fill: { color: C.navy }, line: { type: 'none' }, rectRadius: 0.14 });
        s.addText(sec.tag, { x: x + 0.2, y: y + 0.2, w: 1.2, h: 0.36, fontFace: FONT, fontSize: 11, bold: true, color: C.white, align: 'center', valign: 'middle' });
        s.addText(sec.title, { x: x + 0.2, y: y + 0.68, w: 5.6, h: 0.45, fontFace: FONT, fontSize: 16.5, bold: true, color: C.navy });
        s.addText(sec.desc, { x: x + 0.2, y: y + 1.18, w: 5.6, h: 0.95, fontFace: FONT, fontSize: 12.5, color: C.slate, valign: 'top' });
      });
      s.addNotes(`[3. 깜짝 비밀 강사 대본]\n${m.secretsScript}`);
    }

    /* ---------- SLIDE 5: 추천 유튜브 영상 & 토론 질문 ---------- */
    {
      const s = pptx.addSlide();
      addHeader(s, '🎬 Explain · 유튜브 영상 탐구', `${lv.label} 맞춤 추천 영상 & 시청 후 토크`, C.rose, '5 / 12 · 15~20분');

      m.videos.slice(0, 2).forEach((v, idx) => {
        const x = 0.55 + idx * 6.22;
        s.addShape('roundRect', { x, y: 1.68, w: 6.0, h: 2.3, fill: { color: C.light }, line: { color: C.rose, width: 1.5 }, rectRadius: 0.16 });
        s.addText(`${v.badge} · ${v.duration}`, { x: x + 0.22, y: 1.84, w: 5.5, h: 0.32, fontFace: FONT, fontSize: 11.5, bold: true, color: C.rose });
        s.addText(v.title, { x: x + 0.22, y: 2.2, w: 5.55, h: 0.72, fontFace: FONT, fontSize: 15, bold: true, color: C.navy, valign: 'top' });
        s.addText(`채널: ${v.channel}`, { x: x + 0.22, y: 2.98, w: 5.55, h: 0.32, fontFace: FONT, fontSize: 11.5, color: C.muted });
        s.addText(`▶ https://www.youtube.com/watch?v=${v.id}`, {
          x: x + 0.22, y: 3.38, w: 5.55, h: 0.4, fontFace: FONT, fontSize: 11.5, bold: true, color: C.sky,
          hyperlink: { url: `https://www.youtube.com/watch?v=${v.id}` }
        });
      });

      s.addShape('roundRect', { x: 0.55, y: 4.2, w: 12.23, h: 1.1, fill: { color: C.roseSoft }, line: { color: C.rose, width: 1 }, rectRadius: 0.14 });
      s.addText('👀 시청 전 체크 포인트\n' + m.videoWatchPoints.map((w, i) => `  ${i + 1}) ${w}`).join('\n'), {
        x: 0.78, y: 4.3, w: 11.8, h: 0.9, fontFace: FONT, fontSize: 12, color: C.navy, valign: 'middle'
      });

      s.addShape('roundRect', { x: 0.55, y: 5.45, w: 12.23, h: 1.45, fill: { color: C.amberSoft }, line: { color: C.amber, width: 1.2 }, rectRadius: 0.14 });
      s.addText('💬 영상 보고 함께 이야기해요!\n' + m.videoQuestions.map((q, i) => `  Q${i + 1}. ${q}`).join('\n'), {
        x: 0.78, y: 5.55, w: 11.8, h: 1.25, fontFace: FONT, fontSize: 12, bold: true, color: C.navy, valign: 'middle'
      });
      s.addNotes(`[4. 유튜브 영상 강사 대본]\n${m.videoScript}`);
    }

    /* ---------- SLIDE 6: 과학 원리 · 과학 사전 · 탐구 실험 ---------- */
    {
      const s = pptx.addSlide();
      addHeader(s, '⚙️ Explain · 과학 원리 & 실험', m.principleTitle, accent, '6 / 12 · 20~25분');

      m.principleSteps.slice(0, 3).forEach((ps, idx) => {
        const x = 0.55 + idx * 4.15;
        s.addShape('roundRect', { x, y: 1.65, w: 3.93, h: 1.7, fill: { color: C.light }, line: { color: C.border, width: 1.2 }, rectRadius: 0.16 });
        s.addText(`${ps.step} · ${ps.title}`, { x: x + 0.18, y: 1.78, w: 3.57, h: 0.38, fontFace: FONT, fontSize: 14, bold: true, color: accent });
        s.addText(ps.desc, { x: x + 0.18, y: 2.22, w: 3.57, h: 1.0, fontFace: FONT, fontSize: 11.8, color: C.slate, valign: 'top' });
      });

      // Vocabulary box
      s.addShape('roundRect', { x: 0.55, y: 3.55, w: 12.23, h: 1.55, fill: { color: C.amberSoft }, line: { color: C.amber, width: 1 }, rectRadius: 0.15 });
      s.addText('📚 오늘의 핵심 과학 사전\n' + m.vocabList.map(v => `• ${v.word}: ${v.meaning}`).join('\n'), {
        x: 0.78, y: 3.65, w: 11.8, h: 1.35, fontFace: FONT, fontSize: 12, color: C.navy, valign: 'middle'
      });

      // Hands-on experiment box
      s.addShape('roundRect', { x: 0.55, y: 5.28, w: 12.23, h: 1.62, fill: { color: C.navy }, line: { type: 'none' }, rectRadius: 0.18 });
      s.addText(`🧪 ${m.experimentTitle}`, { x: 0.8, y: 5.42, w: 11.7, h: 0.42, fontFace: FONT, fontSize: 16, bold: true, color: 'FBBF24' });
      s.addText(m.experimentDesc, { x: 0.8, y: 5.88, w: 11.7, h: 0.9, fontFace: FONT, fontSize: 13, color: C.white, valign: 'top' });
      s.addNotes(`[5. 과학 원리 강사 대본]\n${m.principleScript}`);
    }

    /* ---------- SLIDE 7: 완성 모형 관찰 & 핵심 부품 · 실수 방지 ---------- */
    {
      const s = pptx.addSlide();
      addHeader(s, '🧩 Elaborate · 설계도 탐구', `완성 모형 관찰 & 핵심 부품 체크 (${m.assemblyStepsCount}단계)`, accent, '7 / 12 · 25~30분');

      // Left photo box (real + 3D)
      s.addShape('roundRect', { x: 0.55, y: 1.65, w: 4.5, h: 5.25, fill: { color: C.light }, line: { color: C.border, width: 1.2 }, rectRadius: 0.18 });
      if (realImgData) {
        s.addImage({ data: realImgData, x: 0.75, y: 1.85, w: 4.1, h: 2.35, sizing: { type: 'contain', w: 4.1, h: 2.35 } });
      }
      if (model3dData) {
        s.addImage({ data: model3dData, x: 0.75, y: 4.35, w: 4.1, h: 2.2, sizing: { type: 'contain', w: 4.1, h: 2.2 } });
      }
      s.addText('위: 완성 실사 / 아래: 3D 조립도 모형', { x: 0.55, y: 6.58, w: 4.5, h: 0.28, fontFace: FONT, fontSize: 10, bold: true, color: C.muted, align: 'center' });

      // Right: Key parts + Common mistakes
      s.addShape('roundRect', { x: 5.3, y: 1.65, w: 7.48, h: 2.55, fill: { color: C.white }, line: { color: accent, width: 1.5 }, rectRadius: 0.16 });
      s.addText('🧱 오늘의 핵심 부품 4가지\n' + m.keyParts.map(k => `• ${k.name} — ${k.role}`).join('\n'), {
        x: 5.52, y: 1.78, w: 7.05, h: 2.3, fontFace: FONT, fontSize: 12, color: C.navy, valign: 'middle'
      });

      s.addShape('roundRect', { x: 5.3, y: 4.4, w: 7.48, h: 2.5, fill: { color: C.roseSoft }, line: { color: C.rose, width: 1.5 }, rectRadius: 0.16 });
      s.addText('⚠️ 여기 꼭 조심해요! 실수 방지 TOP 3\n' + m.commonMistakes.map((c, i) => `  ${i + 1}. ${c}`).join('\n'), {
        x: 5.52, y: 4.52, w: 7.05, h: 2.25, fontFace: FONT, fontSize: 12, bold: true, color: C.navy, valign: 'middle'
      });
      s.addNotes(`[6. 모형 관찰 강사 대본]\n${m.modelOverviewScript}`);
    }

    /* ---------- SLIDE 8: 집중 조립 미션 & 1분 고장 해결사 ---------- */
    {
      const s = pptx.addSlide();
      addHeader(s, '🔧 Elaborate · 집중 메이커 타임', `${m.name} 집중 조립 & 1분 고장 해결사`, C.amber, '8 / 12 · 30~55분');

      s.addShape('roundRect', { x: 0.55, y: 1.65, w: 12.23, h: 0.78, fill: { color: accent }, line: { type: 'none' }, rectRadius: 0.14 });
      s.addText(`${lv.emoji} ${lv.label} 조립 미션:  ${m.assemblyMission}`, { x: 0.8, y: 1.72, w: 11.7, h: 0.64, fontFace: FONT, fontSize: 14.5, bold: true, color: C.white, valign: 'middle' });

      // Left checklist
      s.addShape('roundRect', { x: 0.55, y: 2.65, w: 6.4, h: 4.25, fill: { color: C.light }, line: { color: C.amber, width: 1.5 }, rectRadius: 0.16 });
      s.addText('✅ 조립 전 & 조립 중 5가지 약속\n\n' + m.assemblyTips.map((t, i) => `  ${i + 1}. ${t}`).join('\n\n'), {
        x: 0.8, y: 2.82, w: 5.9, h: 3.9, fontFace: FONT, fontSize: 12.2, color: C.navy, valign: 'top'
      });

      // Right troubleshooter
      s.addShape('roundRect', { x: 7.18, y: 2.65, w: 5.6, h: 4.25, fill: { color: C.navy }, line: { type: 'none' }, rectRadius: 0.16 });
      s.addText('🛠️ 로봇이 안 움직여요! 1분 고장 해결사\n\n' + troubleshootItems.map((it, i) => `  ${i + 1}. ${it.title}\n     → ${it.desc}`).join('\n\n'), {
        x: 7.42, y: 2.82, w: 5.12, h: 3.9, fontFace: FONT, fontSize: 11.8, color: C.white, valign: 'top'
      });
      s.addNotes(`[7. 집중 조립 강사 대본]\n${m.assemblyScript}`);
    }

    /* ---------- SLIDE 9: 반짝 O/X 퀴즈 (문제) ---------- */
    {
      const s = pptx.addSlide();
      addHeader(s, `⭕❌ Evaluate · ${lv.label} 복습 퀴즈`, '딩동댕! 반짝 O/X 퀴즈 5문항 (문제)', C.emerald, '9 / 12 · 55~60분');
      m.quizzes.slice(0, 5).forEach((qz, idx) => {
        const y = 1.62 + idx * 1.02;
        s.addShape('roundRect', { x: 0.55, y, w: 12.23, h: 0.88, fill: { color: C.light }, line: { color: C.border, width: 1.2 }, rectRadius: 0.14 });
        s.addShape('roundRect', { x: 0.72, y: y + 0.18, w: 0.72, h: 0.52, fill: { color: C.navy }, line: { type: 'none' }, rectRadius: 0.1 });
        s.addText(`Q${idx + 1}`, { x: 0.72, y: y + 0.18, w: 0.72, h: 0.52, fontFace: FONT, fontSize: 14, bold: true, color: C.white, align: 'center', valign: 'middle' });
        s.addText(qz.q, { x: 1.6, y: y + 0.1, w: 9.7, h: 0.68, fontFace: FONT, fontSize: 14.5, bold: true, color: C.navy, valign: 'middle' });
        s.addText('O  /  X', { x: 11.4, y: y + 0.18, w: 1.2, h: 0.52, fontFace: FONT, fontSize: 16, bold: true, color: C.muted, align: 'center', valign: 'middle' });
      });
      addFooter(s, '🙆 머리 위로 동그라미(O) · 🙅 팔로 엑스(X)를 만든 뒤 다음 슬라이드에서 정답을 확인해요!');
      s.addNotes(`[8. O/X 퀴즈 강사 대본]\n${m.quizScript}`);
    }

    /* ---------- SLIDE 10: 반짝 O/X 퀴즈 (정답 & 해설) ---------- */
    {
      const s = pptx.addSlide();
      addHeader(s, `⭕❌ Evaluate · ${lv.label} 정답 공개`, '딩동댕! 반짝 O/X 퀴즈 정답 & 해설', C.emerald, '10 / 12 · 55~60분');
      m.quizzes.slice(0, 5).forEach((qz, idx) => {
        const y = 1.62 + idx * 1.04;
        const isO = qz.a === 'O';
        s.addShape('roundRect', { x: 0.55, y, w: 12.23, h: 0.92, fill: { color: isO ? C.emeraldSoft : C.roseSoft }, line: { color: isO ? C.emerald : C.rose, width: 1.2 }, rectRadius: 0.14 });
        s.addShape('roundRect', { x: 0.72, y: y + 0.16, w: 0.72, h: 0.6, fill: { color: isO ? C.emerald : C.rose }, line: { type: 'none' }, rectRadius: 0.12 });
        s.addText(qz.a, { x: 0.72, y: y + 0.16, w: 0.72, h: 0.6, fontFace: FONT, fontSize: 22, bold: true, color: C.white, align: 'center', valign: 'middle' });
        s.addText(`Q${idx + 1}. ${qz.q}`, { x: 1.6, y: y + 0.08, w: 10.95, h: 0.36, fontFace: FONT, fontSize: 12.5, bold: true, color: C.navy });
        s.addText(`→ ${qz.explain}`, { x: 1.6, y: y + 0.46, w: 10.95, h: 0.38, fontFace: FONT, fontSize: 11.5, bold: true, color: isO ? C.emerald : C.rose });
      });
    }

    /* ---------- SLIDE 11: 완성 로봇 체험 경기 ---------- */
    {
      const s = pptx.addSlide();
      addHeader(s, '🏆 Elaborate · 완성 로봇 경기', m.gameTitle, C.violet, '11 / 12 · 60~73분');
      s.addText(m.gameSubtitle, { x: 0.55, y: 1.52, w: 12.2, h: 0.35, fontFace: FONT, fontSize: 13.5, bold: true, color: C.muted });

      m.gameRounds.slice(0, 3).forEach((rd, idx) => {
        const y = 2.0 + idx * 1.32;
        const fill = idx === 2 ? C.amberSoft : C.violetSoft;
        const col = idx === 2 ? C.amber : C.violet;
        s.addShape('roundRect', { x: 0.55, y, w: 12.23, h: 1.15, fill: { color: fill }, line: { color: col, width: 1.5 }, rectRadius: 0.16 });
        s.addText(rd.name, { x: 0.8, y: y + 0.12, w: 11.7, h: 0.36, fontFace: FONT, fontSize: 14, bold: true, color: col });
        s.addText(rd.desc, { x: 0.8, y: y + 0.5, w: 11.7, h: 0.55, fontFace: FONT, fontSize: 12.5, color: C.navy, valign: 'top' });
      });

      s.addShape('roundRect', { x: 0.55, y: 6.02, w: 12.23, h: 0.82, fill: { color: C.roseSoft }, line: { color: C.rose, width: 1.5 }, rectRadius: 0.14 });
      s.addText(`🛡️ 안전 약속:  ${m.gameSafety}`, { x: 0.8, y: 6.1, w: 11.7, h: 0.66, fontFace: FONT, fontSize: 13, bold: true, color: C.rose, valign: 'middle' });
      s.addNotes(`[9. 로봇 경기 강사 대본]\n${m.gameScript}`);
    }

    /* ---------- SLIDE 12: 창의 개조 · 활동지 · 마무리 & 평가 루브릭 ---------- */
    {
      const s = pptx.addSlide();
      addHeader(s, '🎨 Evaluate · 창의 개조 & 마무리', `내 ${m.shortName} 업그레이드 & 오늘의 핵심 정리`, accent, '12 / 12 · 73~80분');

      m.creativeIdeas.slice(0, 3).forEach((ci, idx) => {
        const x = 0.55 + idx * 4.15;
        s.addShape('roundRect', { x, y: 1.65, w: 3.93, h: 1.75, fill: { color: C.light }, line: { color: accent, width: 1.3 }, rectRadius: 0.16 });
        s.addText(`💡 아이디어 ${idx + 1}. ${ci.title}`, { x: x + 0.18, y: 1.78, w: 3.57, h: 0.4, fontFace: FONT, fontSize: 13.5, bold: true, color: accent });
        s.addText(ci.desc, { x: x + 0.18, y: 2.22, w: 3.57, h: 1.05, fontFace: FONT, fontSize: 11.5, color: C.slate, valign: 'top' });
      });

      // Keywords + Worksheet
      s.addShape('roundRect', { x: 0.55, y: 3.6, w: 12.23, h: 1.35, fill: { color: C.amberSoft }, line: { color: C.amber, width: 1.2 }, rectRadius: 0.14 });
      s.addText(`⭐ 핵심 키워드: ${m.recapKeywords.join('  ·  ')}\n✏️ 활동지 미션: ${m.worksheetGuide}`, {
        x: 0.8, y: 3.7, w: 11.7, h: 1.15, fontFace: FONT, fontSize: 12.5, bold: true, color: C.navy, valign: 'middle'
      });

      // Evaluation Rubric summary
      s.addShape('roundRect', { x: 0.55, y: 5.15, w: 12.23, h: 1.72, fill: { color: C.navy }, line: { type: 'none' }, rectRadius: 0.16 });
      s.addText(`🏅 과정 중심 평가 루브릭 (${lv.label}) & 정리 약속 (스위치 OFF · 부품 정리 · 칭찬 도장)\n• 상: ${rub.high}\n• 중: ${rub.mid}\n• 하: ${rub.low}`, {
        x: 0.8, y: 5.26, w: 11.7, h: 1.5, fontFace: FONT, fontSize: 11.5, color: C.white, valign: 'middle'
      });
      s.addNotes(`[10~11. 마무리 강사 대본]\n${m.wrapScript}\n\n[학부모 알림장]\n${buildParentNoticeText(m)}`);
    }

    const fileName = `코어로봇8in1_${m.id}_${m.shortName}_${lv.label}_수업PPTX.pptx`;
    await pptx.writeFile({ fileName });
    if (typeof showToast === 'function') showToast(`✅ ${fileName} 저장 완료!`);
  }

  /* =========================================================================
     2. 전체 8종 통합 지도안 PPTX (선택 단계 기준 · 총 20슬라이드)
  ========================================================================= */
  async function exportFullGuidePptx(levelKey) {
    if (!checkLib()) return;
    const lv = levelMeta[levelKey] || levelMeta.beginner;
    const accent = getLevelColor(levelKey);
    if (typeof showToast === 'function') showToast(`📚 [${lv.label}] 8종 전체 통합 지도안 PPTX를 생성 중입니다...`);

    const pptx = new PptxGenJS();
    pptx.layout = 'LAYOUT_WIDE';
    pptx.author = '코어로봇테크닉 8 in 1';
    pptx.title = `코어로봇테크닉 8 in 1 [${lv.label}] 전체 교사용 통합 지도안`;

    /* Slide 1: Cover */
    {
      const s = pptx.addSlide();
      s.background = { color: C.navy };
      s.addShape('rect', { x: 0, y: 0, w: 13.333, h: 0.18, fill: { color: C.amber }, line: { type: 'none' } });
      s.addShape('roundRect', { x: 0.8, y: 1.1, w: 4.2, h: 0.5, fill: { color: accent }, line: { type: 'none' }, rectRadius: 0.25 });
      s.addText(`${lv.emoji} ${lv.label} 과정 · ${lv.grade}`, { x: 0.8, y: 1.1, w: 4.2, h: 0.5, fontFace: FONT, fontSize: 14, bold: true, color: C.white, align: 'center', valign: 'middle' });
      s.addText('코어로봇테크닉 8 in 1\n교사용 통합 지도안 (전 8차시)', { x: 0.8, y: 1.85, w: 11.7, h: 2.1, fontFace: FONT, fontSize: 42, bold: true, color: C.white });
      s.addText(`• 교육과정 연계: ${lv.curriculumTrack}\n• 수업 모형: STEAM 5E 모형 기반 80분 표준 수업 (전 8종 모형)\n• 포함 내용: 3영역 학습목표(지식·기능·태도), 탐구 실험, 핵심 부품·실수 방지, O/X 퀴즈, 경기, 평가 루브릭`, {
        x: 0.8, y: 4.2, w: 11.7, h: 1.8, fontFace: FONT, fontSize: 15, color: 'E2E8F0', lineSpacingMultiple: 1.4
      });
      s.addText('Core Robot Technic 8 in 1 · 방과후·늘봄학교 공식 교사용 지도안', { x: 0.8, y: 6.7, w: 11.7, h: 0.4, fontFace: FONT, fontSize: 11, color: '94A3B8' });
    }

    /* Slide 2: 3-Level System Overview */
    {
      const s = pptx.addSlide();
      addHeader(s, '수준별 교육 체계', '초급 · 중급 · 고급 3단계 나선형 교육과정 비교', accent, '전체 지도안');
      const rows = [
        [
          { text: '단계', options: { bold: true, fill: { color: C.navy }, color: C.white } },
          { text: '추천 학년', options: { bold: true, fill: { color: C.navy }, color: C.white } },
          { text: '2022 개정 교과 연계', options: { bold: true, fill: { color: C.navy }, color: C.white } },
          { text: '핵심 수업 방향 및 평가 포인트', options: { bold: true, fill: { color: C.navy }, color: C.white } }
        ],
        ['🌱 초급', '초등 1~2학년', '통합교과(자연·탐구)', '동화 스토리 · 1분 신체 놀이 실험 · 고정핀/링크핀 구별 · 대칭 조립 완주 · 놀이형 경기'],
        ['🚀 중급', '초등 3~4학년', '과학 [힘과 우리 생활 · 동물의 생활 · 지층과 화석]', '비행 4힘 · 마찰력 · 지레 3요소 · 생체모방 · 변인 통제 비교 실험 · 기록 튜닝 경기'],
        ['🔬 고급', '초등 5~6학년·중등', '과학 [물체의 운동 · 전기의 이용 · 에너지] + 공학', '베르누이·받음각 · 속력(v=s/t) · 마찰계수(f=μN) · 4절 링크·위상차 · 토크 평형(F₁d₁=F₂d₂) · EDP 최적화']
      ];
      s.addTable(rows, {
        x: 0.55, y: 1.75, w: 12.23, colW: [1.5, 2.0, 3.6, 5.13],
        fontFace: FONT, fontSize: 12.5, color: C.navy,
        border: { pt: 1, color: C.border }, fill: { color: C.white }, valign: 'middle', rowH: 1.15
      });
    }

    /* Slide 3: 80-Min STEAM 5E Manual */
    {
      const s = pptx.addSlide();
      addHeader(s, '표준 수업 매뉴얼', '80분 STEAM 5E 수업 운영 타임라인 & 하드웨어 수칙', accent, '전체 지도안');
      const rows = [
        [
          { text: '시간', options: { bold: true, fill: { color: C.navy }, color: C.white } },
          { text: '5E 단계', options: { bold: true, fill: { color: C.navy }, color: C.white } },
          { text: '강사 운영 핵심 포인트', options: { bold: true, fill: { color: C.navy }, color: C.white } }
        ],
        ['0~5분 (5분)', 'Engage (도입)', '완성 모형(실사/3D) 제시 + 호기심 질문 발문 + 몸풀기 미션'],
        ['5~15분 (10분)', 'Explore (탐구)', '4단계 스토리·과학 탐구 + 깜짝 비밀/심화 팩트 4카드 추측 공개'],
        ['15~25분 (10분)', 'Explain (영상·원리)', '수준별 맞춤 유튜브 영상 시청 + 공학 원리 & 교실 탐구 실험'],
        ['25~55분 (30분)', 'Elaborate (설계·조립)', '핵심 부품·실수 방지 TOP 3(5분) → 타이머 집중 조립 & 1분 고장 해결사(25분)'],
        ['55~73분 (18분)', 'Evaluate·Elaborate', '수준별 O/X 퀴즈 5문항(5분) → Round 1·2·Bonus 로봇 경기 & 점수판(13분)'],
        ['73~80분 (7분)', 'Evaluate (마무리)', '창의 개조 3가지 · 활동지 · 스위치 OFF/부품 정리 · 칭찬 도장 & 학부모 알림장']
      ];
      s.addTable(rows, {
        x: 0.55, y: 1.68, w: 12.23, colW: [2.0, 2.5, 7.73],
        fontFace: FONT, fontSize: 11.5, color: C.navy,
        border: { pt: 0.8, color: C.border }, fill: { color: C.white }, valign: 'middle', rowH: 0.52
      });
      s.addShape('roundRect', { x: 0.55, y: 5.55, w: 12.23, h: 1.3, fill: { color: C.roseSoft }, line: { color: C.rose, width: 1.2 }, rectRadius: 0.14 });
      s.addText('⚠️ 전 차시 공통 하드웨어 안전 수칙\n• 검정 고정핀(뼈대 고정용)과 회색 링크핀(관절 회전용)을 반드시 구별하며, 핀을 치아(입)로 빼지 않고 핀툴을 사용합니다.\n• 조립 중 AAA2N 배터리 홀더 스위치는 항상 OFF를 유지하고, 건전지 (-)/(+) 극성 방향을 확인합니다.', {
        x: 0.78, y: 5.65, w: 11.8, h: 1.1, fontFace: FONT, fontSize: 11.5, bold: true, color: C.navy, valign: 'middle'
      });
    }

    /* Slides 4~19: 8 Models × 2 Slides each */
    for (let i = 0; i < models.length; i++) {
      const m = getModelForLevel(i, levelKey);
      const obj = m.objectives || { knowledge: m.learningGoal, skill: '', attitude: '' };
      const rub = m.rubric || { high: '', mid: '', low: '' };
      const imgData = await loadImageBase64(m.realPhoto || m.completedPhoto);

      // Slide A: Overview, Objectives, Science, Videos
      {
        const s = pptx.addSlide();
        addHeader(s, `${m.id}호 · ${lv.emoji} ${lv.label} 지도안 (1/2)`, `${m.emoji} ${m.name} — 목표 · 과학 원리 · 탐구 실험`, accent, `${i + 1} / 8차시`);
        // Left photo
        s.addShape('roundRect', { x: 0.55, y: 1.65, w: 3.3, h: 3.0, fill: { color: C.light }, line: { color: C.border, width: 1 }, rectRadius: 0.15 });
        if (imgData) {
          s.addImage({ data: imgData, x: 0.7, y: 1.8, w: 3.0, h: 2.35, sizing: { type: 'contain', w: 3.0, h: 2.35 } });
        }
        s.addText(`${m.difficultyLabel} · ${m.assemblyStepsCount}단계`, { x: 0.55, y: 4.25, w: 3.3, h: 0.32, fontFace: FONT, fontSize: 11, bold: true, color: C.slate, align: 'center' });

        // Top right: 3-domain objectives
        s.addShape('roundRect', { x: 4.05, y: 1.65, w: 8.73, h: 2.05, fill: { color: C.emeraldSoft }, line: { color: C.emerald, width: 1.2 }, rectRadius: 0.14 });
        s.addText(`🎯 3영역 학습목표 (${m.curriculumLink})\n• [지식] ${obj.knowledge}\n• [기능] ${obj.skill}\n• [태도] ${obj.attitude}`, {
          x: 4.25, y: 1.75, w: 8.35, h: 1.85, fontFace: FONT, fontSize: 11.5, color: C.navy, valign: 'middle'
        });

        // Mid right: Science & Experiment
        s.addShape('roundRect', { x: 4.05, y: 3.85, w: 8.73, h: 1.65, fill: { color: C.skySoft }, line: { color: C.sky, width: 1.2 }, rectRadius: 0.14 });
        s.addText(`⚙️ 핵심 원리: ${m.principleTitle}\n🧪 탐구 실험: ${m.experimentTitle}\n   ${m.experimentDesc}`, {
          x: 4.25, y: 3.95, w: 8.35, h: 1.45, fontFace: FONT, fontSize: 11.2, color: C.navy, valign: 'middle'
        });

        // Bottom: Materials + Videos
        s.addShape('roundRect', { x: 0.55, y: 4.85, w: 3.3, h: 2.05, fill: { color: C.amberSoft }, line: { color: C.amber, width: 1 }, rectRadius: 0.14 });
        s.addText(`🧰 준비물\n${m.materials}\n\n🔑 핵심 키워드\n${m.recapKeywords.join(', ')}`, {
          x: 0.72, y: 4.95, w: 2.96, h: 1.85, fontFace: FONT, fontSize: 10.5, color: C.navy, valign: 'top'
        });

        s.addShape('roundRect', { x: 4.05, y: 5.65, w: 8.73, h: 1.25, fill: { color: C.roseSoft }, line: { color: C.rose, width: 1 }, rectRadius: 0.14 });
        s.addText('🎬 수준별 추천 유튜브 영상\n' + m.videos.map((v, vi) => `  ${vi + 1}) ${v.title} (${v.channel}, ${v.duration}) — youtu.be/${v.id}`).join('\n'), {
          x: 4.25, y: 5.73, w: 8.35, h: 1.1, fontFace: FONT, fontSize: 11, color: C.navy, valign: 'middle'
        });
      }

      // Slide B: Assembly, Quizzes, Game, Rubric
      {
        const s = pptx.addSlide();
        addHeader(s, `${m.id}호 · ${lv.emoji} ${lv.label} 지도안 (2/2)`, `${m.emoji} ${m.name} — 조립 포인트 · O/X 퀴즈 · 경기 · 평가`, accent, `${i + 1} / 8차시`);

        // Left: Assembly mission + mistakes + game
        s.addShape('roundRect', { x: 0.55, y: 1.65, w: 6.0, h: 2.55, fill: { color: C.amberSoft }, line: { color: C.amber, width: 1.2 }, rectRadius: 0.14 });
        s.addText(`🔧 ${lv.label} 조립 미션: ${m.assemblyMission}\n\n⚠️ 실수 방지 TOP 3\n` + m.commonMistakes.map((c, ci) => `  ${ci + 1}. ${c}`).join('\n'), {
          x: 0.75, y: 1.75, w: 5.6, h: 2.35, fontFace: FONT, fontSize: 11, color: C.navy, valign: 'top'
        });

        s.addShape('roundRect', { x: 0.55, y: 4.35, w: 6.0, h: 2.55, fill: { color: C.violetSoft }, line: { color: C.violet, width: 1.2 }, rectRadius: 0.14 });
        s.addText(`🏆 ${m.gameTitle}\n` + m.gameRounds.map(r => `• ${r.name}: ${r.desc}`).join('\n'), {
          x: 0.75, y: 4.45, w: 5.6, h: 2.35, fontFace: FONT, fontSize: 10.5, color: C.navy, valign: 'top'
        });

        // Right: Quizzes + Rubric
        s.addShape('roundRect', { x: 6.78, y: 1.65, w: 6.0, h: 3.2, fill: { color: C.light }, line: { color: C.border, width: 1.2 }, rectRadius: 0.14 });
        s.addText('⭕❌ 반짝 O/X 퀴즈 5문항 (정답)\n' + m.quizzes.map((q, qi) => `  Q${qi + 1}. [${q.a}] ${q.q}`).join('\n'), {
          x: 6.98, y: 1.75, w: 5.6, h: 3.0, fontFace: FONT, fontSize: 10.5, color: C.navy, valign: 'top'
        });

        s.addShape('roundRect', { x: 6.78, y: 5.0, w: 6.0, h: 1.9, fill: { color: C.navy }, line: { type: 'none' }, rectRadius: 0.14 });
        s.addText(`🏅 과정 중심 평가 루브릭 (${lv.label})\n• 상: ${rub.high}\n• 중: ${rub.mid}\n• 하: ${rub.low}`, {
          x: 6.98, y: 5.1, w: 5.6, h: 1.7, fontFace: FONT, fontSize: 10.5, color: C.white, valign: 'middle'
        });
      }
    }

    const fileName = `코어로봇8in1_전체8종_교사용통합지도안_${lv.label}.pptx`;
    await pptx.writeFile({ fileName });
    if (typeof showToast === 'function') showToast(`✅ ${fileName} 저장 완료!`);
  }

  /* =========================================================================
     3. 학교 제출용 연간 운영계획서 PPTX (7슬라이드 · 8종 갤러리 포함)
  ========================================================================= */
  async function exportPlanPptx(levelKey) {
    if (!checkLib()) return;
    const lv = levelMeta[levelKey] || levelMeta.beginner;
    const accent = getLevelColor(levelKey);
    if (typeof showToast === 'function') showToast(`📋 [${lv.label}] 연간 운영계획서 PPTX를 생성 중입니다...`);

    const pptx = new PptxGenJS();
    pptx.layout = 'LAYOUT_WIDE';
    pptx.author = '코어로봇테크닉 8 in 1';
    pptx.title = `코어로봇테크닉 8 in 1 [${lv.label}] 방과후·늘봄학교 운영계획서`;

    /* Slide 1: Cover */
    {
      const s = pptx.addSlide();
      s.background = { color: C.navy };
      s.addShape('rect', { x: 0, y: 0, w: 13.333, h: 0.18, fill: { color: C.amber }, line: { type: 'none' } });
      s.addShape('roundRect', { x: 0.8, y: 1.15, w: 4.5, h: 0.5, fill: { color: accent }, line: { type: 'none' }, rectRadius: 0.25 });
      s.addText('방과후학교 · 늘봄학교 프로그램 제안서', { x: 0.8, y: 1.15, w: 4.5, h: 0.5, fontFace: FONT, fontSize: 14, bold: true, color: C.white, align: 'center', valign: 'middle' });
      s.addText(`코어로봇테크닉 8 in 1\n연간 교육 운영계획서 (${lv.label})`, { x: 0.8, y: 1.9, w: 11.7, h: 2.1, fontFace: FONT, fontSize: 42, bold: true, color: C.white });
      s.addText(`• 대상 학년: ${lv.grade}\n• 교과 연계: ${lv.curriculumTrack}\n• 수업 시수: 총 8차시 (차시당 80분 · STEAM 5E 표준 모형)\n• 교구 특징: 1개 키트로 8종 로봇 제작 · 친환경 무납땜 브릭 · 실시간 웹 슬라이드 지원`, {
        x: 0.8, y: 4.25, w: 11.7, h: 2.0, fontFace: FONT, fontSize: 15, color: 'E2E8F0', lineSpacingMultiple: 1.4
      });
    }

    /* Slide 2: Program Overview & STEAM 5E */
    {
      const s = pptx.addSlide();
      addHeader(s, '1. 프로그램 개요', '교육 목표 및 2022 개정 교육과정 연계 방향', accent, '운영계획서 · 2/7');
      const cards = [
        { title: '🔬 과학·공학 융합 (STEAM)', desc: '양력·마찰력·4족 보행·4절 링크·지레 원리 등 초등 과학 핵심 개념을 로봇 제작과 실험으로 체득합니다.', bg: C.skySoft, col: C.sky },
        { title: '🎯 수준별 맞춤 교육 (3단계)', desc: '동일 교구로 초급(1~2학년)·중급(3~4학년)·고급(5~6학년+) 수준에 맞춘 차별화된 탐구·정량 실험을 제공합니다.', bg: C.emeraldSoft, col: C.emerald },
        { title: '🤝 협력·문제해결 역량', desc: '1분 고장 해결사 자가 점검, 팀 대결 경기, 창의 개조 발표를 통해 의사소통과 공학 설계 능력을 기릅니다.', bg: C.violetSoft, col: C.violet }
      ];
      cards.forEach((c, idx) => {
        const x = 0.55 + idx * 4.15;
        s.addShape('roundRect', { x, y: 1.75, w: 3.93, h: 2.55, fill: { color: c.bg }, line: { color: c.col, width: 1.5 }, rectRadius: 0.18 });
        s.addText(c.title, { x: x + 0.2, y: 1.95, w: 3.53, h: 0.45, fontFace: FONT, fontSize: 15, bold: true, color: c.col });
        s.addText(c.desc, { x: x + 0.2, y: 2.5, w: 3.53, h: 1.6, fontFace: FONT, fontSize: 12.5, color: C.navy, valign: 'top' });
      });

      s.addShape('roundRect', { x: 0.55, y: 4.6, w: 12.23, h: 2.2, fill: { color: C.light }, line: { color: C.border, width: 1.2 }, rectRadius: 0.16 });
      s.addText('📌 STEAM 5E 80분 표준 수업 흐름\n\n  [Engage 5분] 완성 모형 관찰·호기심 질문  →  [Explore 10분] 스토리·비밀 탐구  →  [Explain 10분] 맞춤 영상·과학 원리 실험\n  →  [Elaborate 30분] 핵심 부품·타이머 조립·고장 해결  →  [Evaluate·Elaborate 18분] O/X 퀴즈·체험 경기  →  [Evaluate 7분] 창의 개조·정리·알림장', {
        x: 0.8, y: 4.78, w: 11.7, h: 1.85, fontFace: FONT, fontSize: 12.5, bold: true, color: C.navy, valign: 'middle'
      });
    }

    /* Slide 3: 8 Models Visual Gallery */
    {
      const s = pptx.addSlide();
      addHeader(s, '2. 교구 구성', '코어로봇테크닉 8 in 1 완성 로봇 8종 한눈에 보기', accent, '운영계획서 · 3/7');
      for (let i = 0; i < models.length; i++) {
        const m = getModelForLevel(i, levelKey);
        const col = i % 4;
        const row = Math.floor(i / 4);
        const x = 0.55 + col * 3.12;
        const y = 1.65 + row * 2.68;
        s.addShape('roundRect', { x, y, w: 2.92, h: 2.5, fill: { color: C.light }, line: { color: C.border, width: 1 }, rectRadius: 0.15 });
        const imgData = await loadImageBase64(m.realPhoto || m.completedPhoto);
        if (imgData) {
          s.addImage({ data: imgData, x: x + 0.25, y: y + 0.15, w: 2.42, h: 1.55, sizing: { type: 'contain', w: 2.42, h: 1.55 } });
        }
        s.addText(`${m.id}. ${m.name}`, { x: x + 0.1, y: y + 1.76, w: 2.72, h: 0.34, fontFace: FONT, fontSize: 12.5, bold: true, color: C.navy, align: 'center' });
        s.addText(`${m.difficultyLabel} · ${m.assemblyStepsCount}단계`, { x: x + 0.1, y: y + 2.1, w: 2.72, h: 0.28, fontFace: FONT, fontSize: 10, color: C.muted, align: 'center' });
      }
    }

    /* Slide 4 & 5: Curriculum Plan Table (1~4차시, 5~8차시) */
    [0, 4].forEach((startIdx, pageNo) => {
      const s = pptx.addSlide();
      addHeader(s, `3. 차시별 운영계획표 (${startIdx + 1}~${startIdx + 4}차시)`, `코어로봇테크닉 8 in 1 [${lv.label}] 세부 교육 계획`, accent, `운영계획서 · ${4 + pageNo}/7`);
      const headerRow = [
        { text: '차시', options: { bold: true, fill: { color: C.navy }, color: C.white } },
        { text: '모형명 (단계)', options: { bold: true, fill: { color: C.navy }, color: C.white } },
        { text: '교과 연계 & 핵심 원리', options: { bold: true, fill: { color: C.navy }, color: C.white } },
        { text: '탐구 실험 & 체험 경기', options: { bold: true, fill: { color: C.navy }, color: C.white } },
        { text: '주요 준비물', options: { bold: true, fill: { color: C.navy }, color: C.white } }
      ];
      const bodyRows = models.slice(startIdx, startIdx + 4).map((_, idx) => {
        const m = getModelForLevel(startIdx + idx, levelKey);
        return [
          `${m.id}차시\n(80분)`,
          `${m.emoji} ${m.name}\n(${m.difficultyLabel}·${m.assemblyStepsCount}단계)`,
          `${m.curriculumLink}\n• ${m.principleTitle}`,
          `• 실험: ${m.experimentTitle}\n• 경기: ${m.gameTitle}`,
          m.materials
        ];
      });
      s.addTable([headerRow, ...bodyRows], {
        x: 0.45, y: 1.65, w: 12.43, colW: [1.05, 2.25, 3.35, 3.63, 2.15],
        fontFace: FONT, fontSize: 10.5, color: C.navy,
        border: { pt: 0.8, color: C.border }, fill: { color: C.white }, valign: 'middle', rowH: 1.15
      });
    });

    /* Slide 6: Safety & Equipment Management */
    {
      const s = pptx.addSlide();
      addHeader(s, '4. 안전 및 교구 관리', '안전 수칙 · 트러블슈팅 및 교실 운영 관리 계획', accent, '운영계획서 · 6/7');
      const items = [
        { title: '🛡️ 안전 지도 수칙', body: '• 조립 전·후 배터리 홀더 스위치 OFF 확인 및 건전지 극성(+/-) 지도\n• 고정핀 분해 시 입(치아) 사용 금지, 전용 핀툴 사용 생활화\n• 로봇 경기 시 책상 낙하 방지 안전 가드(필통·손 가드) 필수 배치' },
        { title: '🛠️ 1분 고장 해결사 자가 점검', body: '• 1단계: 배터리 스위치 ON 상태 확인\n• 2단계: AAA 건전지 2개 극성 및 잔량 점검\n• 3단계: DC32모터 커넥터 결합 및 전선 끼임 확인\n• 4단계: 관절 회색 링크핀·좌우 대칭 간섭 여부 점검' }
      ];
      items.forEach((it, idx) => {
        const x = 0.55 + idx * 6.22;
        s.addShape('roundRect', { x, y: 1.75, w: 6.0, h: 4.95, fill: { color: idx === 0 ? C.roseSoft : C.skySoft }, line: { color: idx === 0 ? C.rose : C.sky, width: 1.5 }, rectRadius: 0.18 });
        s.addText(it.title, { x: x + 0.25, y: 1.98, w: 5.5, h: 0.45, fontFace: FONT, fontSize: 17, bold: true, color: idx === 0 ? C.rose : C.sky });
        s.addText(it.body, { x: x + 0.25, y: 2.6, w: 5.5, h: 3.85, fontFace: FONT, fontSize: 13, color: C.navy, lineSpacingMultiple: 1.45, valign: 'top' });
      });
    }

    /* Slide 7: Evaluation & Parent Communication */
    {
      const s = pptx.addSlide();
      addHeader(s, '5. 평가 및 학부모 소통', '과정 중심 평가 체계 & 가정 연계 소통 방안', accent, '운영계획서 · 7/7');
      const rows = [
        [
          { text: '평가 영역', options: { bold: true, fill: { color: C.navy }, color: C.white } },
          { text: '상 (매우 잘함)', options: { bold: true, fill: { color: C.emerald }, color: C.white } },
          { text: '중 (잘함)', options: { bold: true, fill: { color: C.sky }, color: C.white } },
          { text: '하 (노력 요함)', options: { bold: true, fill: { color: C.amber }, color: C.navy } }
        ],
        ['지식 이해', '핵심 과학 원리와 교과 개념을 자신의 말과 데이터로 설명함', '핵심 원리를 이해하고 O/X 퀴즈에 적극 응답함', '교사의 안내를 통해 기초 개념을 확인함'],
        ['조립·탐구', '조립도와 대칭·링크 원리를 스스로 점검해 완성·튜닝함', '안내에 따라 로봇을 완성하고 실험·경기에 참여함', '도움을 받아 조립을 마치고 작동을 관찰함'],
        ['태도·협력', '안전 수칙을 지키며 친구를 돕고 창의 개조를 주도함', '규칙을 지키며 성실히 수업과 정리에 참여함', '흥미를 보이며 기본 안전 약속을 따름']
      ];
      s.addTable(rows, {
        x: 0.55, y: 1.7, w: 12.23, colW: [1.8, 3.48, 3.48, 3.47],
        fontFace: FONT, fontSize: 11.5, color: C.navy,
        border: { pt: 0.8, color: C.border }, fill: { color: C.white }, valign: 'middle', rowH: 0.92
      });

      s.addShape('roundRect', { x: 0.55, y: 5.65, w: 12.23, h: 1.2, fill: { color: C.amberSoft }, line: { color: C.amber, width: 1.2 }, rectRadius: 0.14 });
      s.addText('💌 학부모 소통 및 가정 연계 시스템\n• 매 차시 종료 후 [1-Click 학부모 알림장]으로 오늘 배운 과학 원리·핵심 키워드·가정 대화 질문 발송\n• 인쇄용 활동지 8종 + 실시간 웹 슬라이드(https://corerobot.co.kr/8)로 가정 복습 지원', {
        x: 0.8, y: 5.75, w: 11.7, h: 1.0, fontFace: FONT, fontSize: 12, bold: true, color: C.navy, valign: 'middle'
      });
    }

    const fileName = `코어로봇8in1_연간운영계획서_${lv.label}.pptx`;
    await pptx.writeFile({ fileName });
    if (typeof showToast === 'function') showToast(`✅ ${fileName} 저장 완료!`);
  }

  return { exportLessonPptx, exportFullGuidePptx, exportPlanPptx };
})();
