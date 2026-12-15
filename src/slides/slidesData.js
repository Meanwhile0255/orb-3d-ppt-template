/**
 * 19-Slide Blank 3D Web Presentation Template
 * ============================================================
 * Quick Start:
 * 1. Edit `DECK_CONFIG` below with your own project title, team name, and members.
 * 2. Put your own images inside `public/images/` and swap `renderPhotoPlaceholder(...)`
 *    for `<img src="./images/your-photo.jpg" alt="..." />`.
 * 3. Update the slide copy & chart numbers inside `SLIDES`.
 * ============================================================
 */

export const DECK_CONFIG = {
  projectName: '项目名称',
  projectSubtitle: '一句话概括你的核心业务定位、产品价值或创新亮点',
  eyebrow: 'PROJECT PRESENTATION · 2026',
  eventBadge: '课程汇报 / 比赛答辩 / 项目路演',
  departmentBadge: '学院 · 专业 · 班级（可自定义）',
  teamName: '你的团队',
  date: '2026 年 XX 月',
  slogan: '“在这里写下你们项目最有感染力的一句话愿景或口号”',
  members: [
    { name: '成员 A', code: '职责 / 编号 01', role: 'Part 1 · 调研分析', duty: '负责用户访谈与需求痛点提炼', mat: '🔥 暴走火花', matKey: 'angrySpark', cls: 'chip-angry' },
    { name: '成员 B', code: '职责 / 编号 02', role: 'Part 2 · 产品体验', duty: '负责视觉风格与核心体验打磨', mat: '🍮 Q弹果冻', matKey: 'jelly', cls: 'chip-jelly' },
    { name: '成员 C', code: '职责 / 编号 03', role: 'Part 2 · 方案设计', duty: '负责核心架构与落地细节规划', mat: '🏛️ 建筑白瓷', matKey: 'clay', cls: 'chip-clay' },
    { name: '成员 D', code: '职责 / 编号 04', role: 'Part 1 · 项目负责', duty: '统筹全局进度与外部资源对接', mat: '☀️ 元气奶油', matKey: 'sunny', cls: 'chip-sunny', leader: true },
    { name: '成员 E', code: '职责 / 编号 05', role: 'Part 3 · 市场增长', duty: '负责渠道获客与内容传播策略', mat: '⚡ 霓虹电子', matKey: 'neon', cls: 'chip-neon' },
    { name: '成员 F', code: '职责 / 编号 06', role: 'Part 3 · 商业财务', duty: '负责预算测算与盈利模型搭建', mat: '🪞 液态银铬', matKey: 'chrome', cls: 'chip-chrome' },
    { name: '成员 G', code: '职责 / 编号 07', role: 'Part 4 · 运营风控', duty: '负责执行标准、风控与复盘统筹', mat: '💎 极光海晶', matKey: 'oceanGlass', cls: 'chip-ocean' },
  ],
};

/**
 * Clean visual placeholder for image slots.
 * To use a real photo, put it in `public/images/` and replace the call with:
 * `<img src="./images/your-photo.jpg" alt="描述" />`
 */
function renderPhotoPlaceholder(title, hint = '将图片放入 public/images/ 后替换此占位区', icon = '🖼️') {
  return `
    <div class="photo-placeholder">
      <div class="ph-icon">${icon}</div>
      <div class="ph-title">${title}</div>
      <div class="ph-hint">${hint}</div>
    </div>
  `;
}

function renderDonutSVG(segments, centerTitle, centerSub) {
  const r = 64;
  const cx = 92;
  const cy = 92;
  const circ = 2 * Math.PI * r;
  let offset = 0;

  const arcs = segments
    .map((seg, i) => {
      const dash = (seg.pct / 100) * circ;
      const gap = circ - dash;
      const dashOffset = -offset;
      offset += dash;
      return `
        <circle
          class="svg-donut-seg"
          cx="${cx}" cy="${cy}" r="${r}"
          fill="none"
          stroke="${seg.color}"
          stroke-width="24"
          stroke-dasharray="${dash - 2.5} ${gap + 2.5}"
          stroke-dashoffset="${dashOffset}"
          style="--seg-delay: ${0.15 + i * 0.14}s"
        />
      `;
    })
    .join('');

  const legend = segments
    .map(
      (s) => `
      <div class="donut-legend-item">
        <span class="legend-dot" style="background:${s.color}"></span>
        <span class="legend-label">${s.label}</span>
        <strong class="legend-val">${s.valText}</strong>
      </div>
    `
    )
    .join('');

  return `
    <div class="donut-wrap">
      <svg viewBox="0 0 184 184" class="donut-svg">
        <g transform="rotate(-90 ${cx} ${cy})">
          <circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="#E4ECF6" stroke-width="24"/>
          ${arcs}
        </g>
        <text x="${cx}" y="${cy - 4}" text-anchor="middle" class="donut-center-title">${centerTitle}</text>
        <text x="${cx}" y="${cy + 16}" text-anchor="middle" class="donut-center-sub">${centerSub}</text>
      </svg>
      <div class="donut-legend">${legend}</div>
    </div>
  `;
}

function renderCashFlowChartSVG() {
  const months = ['M1', 'M2', 'M3', 'M4', 'M5', 'M6', 'M7', 'M8', 'M9', 'M10', 'M11', 'M12'];
  const rev = [0.60, 0.90, 1.35, 1.55, 1.85, 2.00, 1.65, 1.50, 0.95, 1.10, 0.90, 0.75];
  const cash = [-2.20, -1.75, -1.00, -0.20, 0.65, 1.80, 2.70, 3.45, 3.80, 4.15, 4.45, 4.70];

  const W = 520;
  const H = 225;
  const padL = 36;
  const padR = 34;
  const padT = 28;
  const padB = 30;
  const plotW = W - padL - padR;
  const plotH = H - padT - padB;

  const maxRev = 2.5;
  const minCash = -3.0;
  const maxCash = 6.0;

  const xStep = plotW / months.length;
  const barW = xStep * 0.52;

  const yRev = (v) => padT + plotH * (1 - v / maxRev);
  const yCash = (v) => padT + plotH * (1 - (v - minCash) / (maxCash - minCash));
  const zeroY = yCash(0);

  const bars = rev
    .map((v, i) => {
      const x = padL + i * xStep + (xStep - barW) / 2;
      const y = yRev(v);
      const h = padT + plotH - y;
      const highlight = i === 4 ? '#E06B26' : '#3E8A96';
      return `
        <rect class="cf-bar" x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${barW.toFixed(1)}" height="${h.toFixed(1)}" rx="3" fill="${highlight}" opacity="${i === 4 ? 0.95 : 0.78}" style="--bar-delay:${0.1 + i * 0.04}s"/>
        <text x="${(x + barW / 2).toFixed(1)}" y="${H - 10}" text-anchor="middle" class="cf-axis-txt">${months[i]}</text>
      `;
    })
    .join('');

  const pts = cash.map((v, i) => ({
    x: padL + i * xStep + xStep / 2,
    y: yCash(v),
    v,
  }));
  const pathD = pts.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(' ');

  const dots = pts
    .map(
      (p, i) => `
      <circle class="cf-dot" cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="${i === 4 || i === 11 ? 5.2 : 3.6}" fill="${i === 4 || i === 11 ? '#E06B26' : '#E87735'}" stroke="#fff" stroke-width="1.6" style="--dot-delay:${0.35 + i * 0.05}s"/>
    `
    )
    .join('');

  return `
    <svg viewBox="0 0 ${W} ${H}" class="cf-svg">
      <line x1="${padL}" y1="${padT}" x2="${W - padR}" y2="${padT}" stroke="#E3ECF5" stroke-dasharray="3 3"/>
      <line x1="${padL}" y1="${padT + plotH * 0.5}" x2="${W - padR}" y2="${padT + plotH * 0.5}" stroke="#E3ECF5" stroke-dasharray="3 3"/>
      <line x1="${padL}" y1="${padT + plotH}" x2="${W - padR}" y2="${padT + plotH}" stroke="#9AB0C9"/>
      <line x1="${padL}" y1="${zeroY.toFixed(1)}" x2="${W - padR}" y2="${zeroY.toFixed(1)}" stroke="#133453" stroke-width="1.2" stroke-dasharray="4 4" opacity="0.75"/>
      <text x="${W - padR + 4}" y="${(zeroY + 3).toFixed(1)}" class="cf-axis-txt cf-zero-lbl">0</text>
      <text x="${padL - 5}" y="${padT + 4}" text-anchor="end" class="cf-axis-txt">2.5</text>
      <text x="${padL - 5}" y="${padT + plotH}" text-anchor="end" class="cf-axis-txt">0</text>
      <text x="${W - padR + 4}" y="${padT + 4}" class="cf-axis-txt" fill="#E06B26">+6</text>

      ${bars}
      <path class="cf-line" d="${pathD}" fill="none" stroke="#E06B26" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>
      ${dots}

      <g class="cf-callout">
        <rect x="112" y="42" width="124" height="34" rx="7" fill="#FFF7F1" stroke="#E06B26" stroke-width="1.2"/>
        <text x="174" y="56" text-anchor="middle" class="cf-callout-t1">盈亏平衡节点（示例）</text>
        <text x="174" y="70" text-anchor="middle" class="cf-callout-t2">第 5 个月转正</text>
        <line x1="194" y1="76" x2="${pts[4].x.toFixed(1)}" y2="${(pts[4].y - 6).toFixed(1)}" stroke="#133453" stroke-width="1.2"/>
      </g>

      <g class="cf-callout">
        <rect x="336" y="14" width="118" height="34" rx="7" fill="#FFF7F1" stroke="#E06B26" stroke-width="1.2"/>
        <text x="395" y="28" text-anchor="middle" class="cf-callout-t1">首年净收益（示例）</text>
        <text x="395" y="42" text-anchor="middle" class="cf-callout-t2">+XX.XX 万元</text>
        <line x1="454" y1="36" x2="${pts[11].x.toFixed(1)}" y2="${(pts[11].y - 6).toFixed(1)}" stroke="#E06B26" stroke-width="1.2"/>
      </g>
    </svg>
  `;
}

export const SLIDES = [
  // ==================== SLIDE 01: COVER ====================
  {
    id: 1,
    chapter: '封面',
    shortTitle: `${DECK_CONFIG.projectName} · 封面`,
    speaker: `${DECK_CONFIG.teamName} 全体成员`,
    layout: 'layout-cover',
    render: () => `
      <div class="cover-shell">
        <div class="cover-top-badge stagger" style="--d:0">
          <span>${DECK_CONFIG.eventBadge}</span>
          <span class="dot">·</span>
          <span>${DECK_CONFIG.departmentBadge}</span>
        </div>

        <div class="cover-center-grid">
          <div class="cover-left-panel glass-card stagger" style="--d:1">
            <div class="cover-eyebrow">${DECK_CONFIG.eyebrow}</div>
            <h1 class="cover-title">
              <span class="title-accent">「${DECK_CONFIG.projectName}」</span><br/>项目副标题
            </h1>
            <p class="cover-sub">
              ${DECK_CONFIG.projectSubtitle}
            </p>
            <div class="cover-tags">
              <span class="pill-tag pill-navy">核心关键词 01</span>
              <span class="pill-tag pill-teal">核心关键词 02</span>
              <span class="pill-tag pill-orange">核心关键词 03</span>
            </div>
          </div>

          <div class="cover-spacer" aria-hidden="true"></div>

          <div class="cover-right-panel stagger" style="--d:2">
            <div class="photo-card cover-campus-photo">
              ${renderPhotoPlaceholder('封面主视觉图（建议 16:9）', '替换为项目实景 / 产品效果图 / 概念海报', '📷')}
              <div class="photo-caption">图片说明：在此填写封面主图来源或场景说明</div>
            </div>

            <div class="glass-card team-roster-card">
              <div class="roster-header">
                <span class="roster-badge">团队：${DECK_CONFIG.teamName}</span>
                <span class="roster-date">${DECK_CONFIG.date}</span>
              </div>
              <div class="roster-grid">
                ${DECK_CONFIG.members
                  .map((m) => `<div><strong>${m.name}</strong><span>${m.code}</span></div>`)
                  .join('')}
              </div>
            </div>
          </div>
        </div>
      </div>
    `,
  },

  // ==================== SLIDE 02: TABLE OF CONTENTS ====================
  {
    id: 2,
    chapter: '目录',
    shortTitle: '四大核心板块与分工',
    speaker: `${DECK_CONFIG.teamName} 全体成员`,
    layout: 'layout-right',
    render: () => `
      <div class="slide-header stagger" style="--d:0">
        <div class="kicker">CONTENTS · 汇报脉络与分工</div>
        <h2>目录：四大核心板块与团队协同分工</h2>
      </div>
      <div class="toc-grid">
        <div class="glass-card toc-card interactive-card stagger" data-goto-slide="3" style="--d:1">
          <div class="toc-num">01</div>
          <h3>背景调研与需求洞察</h3>
          <ul>
            <li>核心要点一（如：市场痛点）</li>
            <li>核心要点二（如：调研数据）</li>
            <li>核心要点三（如：专业转化）</li>
          </ul>
          <div class="toc-footer">
            <span class="toc-speaker">主讲：成员 A、成员 D</span>
            <span class="toc-score score-navy">模块一</span>
          </div>
        </div>

        <div class="glass-card toc-card interactive-card stagger" data-goto-slide="6" style="--d:2">
          <div class="toc-num">02</div>
          <h3>核心方案与模式创新</h3>
          <ul>
            <li>核心要点一（如：产品架构）</li>
            <li>核心要点二（如：服务流程）</li>
            <li>核心要点三（如：竞品对标）</li>
          </ul>
          <div class="toc-footer">
            <span class="toc-speaker">主讲：成员 C、成员 B</span>
            <span class="toc-score score-teal">模块二</span>
          </div>
        </div>

        <div class="glass-card toc-card interactive-card stagger" data-goto-slide="11" style="--d:3">
          <div class="toc-num">03</div>
          <h3>商业模式与财务测算</h3>
          <ul>
            <li>核心要点一（如：目标市场）</li>
            <li>核心要点二（如：预算回本）</li>
            <li>核心要点三（如：社会价值）</li>
          </ul>
          <div class="toc-footer">
            <span class="toc-speaker">主讲：成员 E、成员 F</span>
            <span class="toc-score score-orange">模块三</span>
          </div>
        </div>

        <div class="glass-card toc-card interactive-card stagger" data-goto-slide="15" style="--d:4">
          <div class="toc-num">04</div>
          <h3>团队架构与未来规划</h3>
          <ul>
            <li>核心要点一（如：成员分工）</li>
            <li>核心要点二（如：风险应对）</li>
            <li>核心要点三（如：12个月路线）</li>
          </ul>
          <div class="toc-footer">
            <span class="toc-speaker">主讲：成员 G（统筹）</span>
            <span class="toc-score score-blue">模块四</span>
          </div>
        </div>
      </div>
    `,
  },

  // ==================== SLIDE 03: EXECUTIVE SUMMARY ====================
  {
    id: 3,
    chapter: 'Part 1',
    shortTitle: '项目核心摘要',
    speaker: '主讲：成员 A、成员 D',
    layout: 'layout-right',
    render: () => `
      <div class="watermark-bg" aria-hidden="true">01</div>
      <div class="slide-header stagger" style="--d:0">
        <div class="kicker">EXECUTIVE SUMMARY · 项目概览</div>
        <h2>项目核心摘要：解决行业<span class="grad-fire">三大核心痛点</span></h2>
      </div>

      <div class="summary-split">
        <div class="summary-cards">
          <div class="glass-card mini-row-card stagger" style="--d:1">
            <span class="row-tag tag-navy">解决什么问题</span>
            <p>在此用一句话简明概括当前目标用户遇到的主要痛点与缺口。</p>
          </div>
          <div class="glass-card mini-row-card stagger" style="--d:2">
            <span class="row-tag tag-teal">提供什么方案</span>
            <p>在此简述你的产品形态、核心功能组合或服务创新机制。</p>
          </div>
          <div class="glass-card mini-row-card stagger" style="--d:3">
            <span class="row-tag tag-blue">核心落地优势</span>
            <p>在此列出 2–3 个最具说服力的壁垒（如成本优势、渠道优势、技术优势）。</p>
          </div>
          <div class="glass-card mini-row-card highlight-card stagger" style="--d:4">
            <span class="row-tag tag-orange">阶段核心目标</span>
            <p>启动预算 <strong>XX 万元</strong>，预计首年营收 <strong>XX 万元</strong>，<strong>第 X 个月</strong>达成盈亏平衡。</p>
          </div>
        </div>

        <div class="summary-visual stagger" style="--d:3">
          <div class="photo-card">
            ${renderPhotoPlaceholder('项目场景 / 产品演示图', '展示项目落地环境或核心原型', '✨')}
            <div class="photo-caption">图片说明：在此填写配图注释</div>
          </div>
          <div class="kpi-strip">
            <div class="kpi-box">
              <div class="kpi-val grad-ocean"><span class="count-num" data-count="10.0" data-dec="1">10.0</span><span>万</span></div>
              <div class="kpi-lbl">关键指标一</div>
            </div>
            <div class="kpi-box">
              <div class="kpi-val grad-cyber"><span class="count-num" data-count="95" data-dec="0">95</span><span>%</span></div>
              <div class="kpi-lbl">关键指标二</div>
            </div>
            <div class="kpi-box kpi-accent">
              <div class="kpi-val"><span class="count-num" data-count="50.0" data-dec="1">50.0</span><span>万</span></div>
              <div class="kpi-lbl">关键指标三</div>
            </div>
          </div>
        </div>
      </div>
    `,
  },

  // ==================== SLIDE 04: CHAPTER 01 ====================
  {
    id: 4,
    chapter: 'PART 01',
    shortTitle: '背景调研与需求洞察',
    speaker: '本板块主讲：成员 A、成员 D',
    layout: 'layout-left',
    render: () => `
      <div class="chapter-hero">
        <div class="chapter-editorial-row stagger" style="--d:0">
          <span class="editorial-giant-num">01</span>
          <div class="chapter-meta">
            <div class="kicker">PART 01 · RESEARCH & INSIGHTS</div>
            <h1 class="chapter-title">背景调研与<br/>需求洞察</h1>
          </div>
        </div>
        <p class="chapter-desc glass-card stagger" style="--d:1">
          在这里填入第一章节的过渡导语，概括<strong>调研背景、实地走访过程</strong>以及项目立项的真实出发点。
          <span class="chapter-speaker-line">本板块主讲：成员 A、成员 D</span>
        </p>
        <div class="chapter-photos stagger" style="--d:2">
          <div class="photo-card">
            ${renderPhotoPlaceholder('调研实景图 A', '替换为实地踩点或问卷现场图', '📍')}
            <div class="photo-caption">配图一：调研现场或场景示例</div>
          </div>
          <div class="photo-card">
            ${renderPhotoPlaceholder('调研实景图 B', '替换为目标用户或行业痛点图', '🔍')}
            <div class="photo-caption">配图二：用户痛点或行业现状</div>
          </div>
        </div>
      </div>
    `,
  },

  // ==================== SLIDE 05: SURVEY CHARTS ====================
  {
    id: 5,
    chapter: 'Part 1',
    shortTitle: '用户痛点调研数据',
    speaker: '主讲：成员 A、成员 D',
    layout: 'layout-right',
    render: () => {
      const bars = [
        { label: '痛点维度一（最核心需求，高亮强调）', val: 84.0, accent: true },
        { label: '痛点维度二（次核心需求示例）', val: 76.5, color: '#163B5C' },
        { label: '痛点维度三（高频困扰场景示例）', val: 69.2, color: '#1F4F76' },
        { label: '痛点维度四（现有方案体验短板）', val: 62.8, color: '#2F828E' },
        { label: '痛点维度五（潜在延伸需求示例）', val: 55.4, color: '#39909C' },
      ];
      const barHtml = bars
        .map(
          (b, i) => `
          <div class="hbar-row ${b.accent ? 'hbar-accent' : ''}" style="--bar-delay:${0.1 + i * 0.09}s">
            <div class="hbar-head">
              <span>${b.label}</span>
              <strong>${b.val}%</strong>
            </div>
            <div class="hbar-track">
              <div class="hbar-fill" style="--w:${b.val}%; background:${b.accent ? 'linear-gradient(90deg,#E06B26,#F59A43)' : b.color}"></div>
            </div>
          </div>
        `
        )
        .join('');

      const donut = renderDonutSVG(
        [
          { label: '首选服务 / 功能 A', pct: 42, valText: '42%', color: '#163B5C' },
          { label: '首选服务 / 功能 B', pct: 33, valText: '33%', color: '#2F828E' },
          { label: '首选服务 / 功能 C', pct: 25, valText: '25%', color: '#E06B26' },
        ],
        '需求分布',
        '示例占比'
      );

      return `
        <div class="watermark-bg" aria-hidden="true">84.0%</div>
        <div class="slide-header stagger" style="--d:0">
          <div class="kicker">PART 01 · 调研数据可视化</div>
          <h2>核心需求洞察：<span class="grad-fire count-num" data-count="84.0" data-dec="1">84.0</span><span class="grad-fire">%</span> 受访者认可核心解决方案</h2>
        </div>

        <div class="charts-two-col">
          <div class="glass-card chart-panel stagger" style="--d:1">
            <div class="panel-title">用户痛点调研统计（样本量 n=XXX，可按实际数据修改）</div>
            <div class="hbar-list">${barHtml}</div>
          </div>
          <div class="glass-card chart-panel stagger" style="--d:2">
            <div class="panel-title">用户付费 / 使用意向占比（示例图表）</div>
            ${donut}
          </div>
        </div>

        <div class="insight-banner glass-card stagger" style="--d:3">
          <strong>调研结论：</strong>
          ① 在此总结第一条核心数据结论（如 <em>关键价格或频次</em>）；
          ② 总结第二条用户行为洞察；
          ③ 引出下一环节的产品方案。
        </div>
      `;
    },
  },

  // ==================== SLIDE 06: VALUE & GROWTH ====================
  {
    id: 6,
    chapter: 'Part 1',
    shortTitle: '项目实践与能力成长',
    speaker: '主讲：成员 A、成员 D',
    layout: 'layout-right',
    render: () => `
      <div class="slide-header stagger" style="--d:0">
        <div class="kicker">PART 01 · 专业转化与实践价值</div>
        <h2>从专业学习到项目落地：以实践驱动成长</h2>
      </div>

      <div class="growth-split">
        <div class="photo-card growth-photo stagger" style="--d:1">
          ${renderPhotoPlaceholder('竖版过程展示图 / 手稿 / 原型', '建议竖图，展示设计草图、实验过程或工作照', '📐')}
          <div class="photo-caption">图片说明：专业实践过程展示</div>
        </div>

        <div class="growth-list">
          <div class="glass-card growth-card stagger" style="--d:2">
            <div class="growth-icon ic-navy">📐</div>
            <div>
              <h3>维度一：专业知识真实落地</h3>
              <p>在此阐述团队如何把课堂所学的核心课程、技术方法或设计思维转化为可落地的真实方案。</p>
            </div>
          </div>
          <div class="glass-card growth-card stagger" style="--d:3">
            <div class="growth-icon ic-teal">🌿</div>
            <div>
              <h3>维度二：社会效益与绿色理念</h3>
              <p>在此说明项目如何响应可持续发展、数字普惠、绿色环保或行业提质增效趋势。</p>
            </div>
          </div>
          <div class="glass-card growth-card stagger" style="--d:4">
            <div class="growth-icon ic-orange">🚀</div>
            <div>
              <h3>维度三：团队复合能力跃升</h3>
              <p>在此总结团队从创意构想到调研、测算、沟通协作的全链路综合能力成长。</p>
            </div>
          </div>
        </div>
      </div>
    `,
  },

  // ==================== SLIDE 07: CHAPTER 02 ====================
  {
    id: 7,
    chapter: 'PART 02',
    shortTitle: '核心方案与模式创新',
    speaker: '本板块主讲：成员 C、成员 B',
    layout: 'layout-left',
    render: () => `
      <div class="chapter-hero">
        <div class="chapter-editorial-row stagger" style="--d:0">
          <span class="editorial-giant-num">02</span>
          <div class="chapter-meta">
            <div class="kicker">PART 02 · SOLUTION & INNOVATION</div>
            <h1 class="chapter-title">核心方案与<br/>模式创新</h1>
          </div>
        </div>
        <p class="chapter-desc glass-card stagger" style="--d:1">
          以问题为导向，通过<strong>「核心产品矩阵 + 创新商业机制」</strong>系统化破解行业传统难题。
          <span class="chapter-speaker-line">本板块主讲：成员 C、成员 B</span>
        </p>
        <div class="chapter-photos single stagger" style="--d:2">
          <div class="photo-card">
            ${renderPhotoPlaceholder('核心产品 / 服务场景横幅图', '展示最能代表项目核心体验的主画面', '🌟')}
            <div class="photo-caption">配图：核心产品体验场景示意</div>
          </div>
        </div>
      </div>
    `,
  },

  // ==================== SLIDE 08: 3-PILLAR + 12-MONTH HEATMAP ====================
  {
    id: 8,
    chapter: 'Part 2',
    shortTitle: '核心业务矩阵与周期图',
    speaker: '主讲：成员 C、成员 B',
    layout: 'layout-right',
    render: () => {
      const months = ['1月', '2月', '3月', '4月', '5月', '6月', '7月', '8月', '9月', '10月', '11月', '12月'];
      const rows = [
        {
          name: '核心业务模块 A',
          cls: 'hm-navy',
          states: ['', '', '', '平季', '旺季', '旺季', '旺季', '旺季', '旺季', '旺季', '', ''],
        },
        {
          name: '核心业务模块 B',
          cls: 'hm-teal',
          states: ['旺季', '平季', '', '平季', '旺季', '旺季', '旺季', '旺季', '旺季', '旺季', '', '旺季'],
        },
        {
          name: '核心业务模块 C',
          cls: 'hm-orange',
          states: ['平季', '', '平季', '', '平季', '旺季', '', '', '旺季', '平季', '', '旺季'],
        },
      ];

      const heatmapRows = rows
        .map(
          (r, ri) => `
          <div class="hm-row">
            <div class="hm-label">${r.name}</div>
            <div class="hm-cells">
              ${r.states
                .map((st, ci) => {
                  const lvl = st === '旺季' ? 'hot' : st === '平季' ? 'mid' : 'low';
                  return `<div class="hm-cell ${r.cls} ${lvl}" style="--cell-delay:${0.06 + (ri * 12 + ci) * 0.018}s">${st}</div>`;
                })
                .join('')}
            </div>
          </div>
        `
        )
        .join('');

      return `
        <div class="watermark-bg" aria-hidden="true">3-IN-1</div>
        <div class="slide-header stagger" style="--d:0">
          <div class="kicker">PART 02 · 产品架构与业务协同</div>
          <h2><span class="grad-ocean">三大核心模块</span> + 全年业务节奏协同</h2>
        </div>

        <div class="three-service-grid">
          <div class="glass-card service-card stagger" style="--d:1">
            ${renderPhotoPlaceholder('业务模块 A 配图', '替换为模块 A 视觉图', '📦')}
            <div class="service-body">
              <span class="svc-badge bg-navy">1. 核心业务模块 A</span>
              <p>简述模块 A 的核心服务内容、定价区间（如 <strong>XX 元/次</strong>）与主要目标客群。</p>
            </div>
          </div>
          <div class="glass-card service-card stagger" style="--d:2">
            ${renderPhotoPlaceholder('业务模块 B 配图', '替换为模块 B 视觉图', '⚡')}
            <div class="service-body">
              <span class="svc-badge bg-teal">2. 核心业务模块 B</span>
              <p>简述模块 B 的功能亮点、服务标准与高频复购场景。</p>
            </div>
          </div>
          <div class="glass-card service-card stagger" style="--d:3">
            ${renderPhotoPlaceholder('业务模块 C 配图', '替换为模块 C 视觉图', '♻️')}
            <div class="service-body">
              <span class="svc-badge bg-orange">3. 核心业务模块 C</span>
              <p>简述模块 C 如何补齐淡季需求、提升用户留存或延长生命周期价值。</p>
            </div>
          </div>
        </div>

        <div class="glass-card heatmap-card stagger" style="--d:4">
          <div class="panel-title">全年 12 个月业务节奏 / 错峰互补热力图（可自定义月份状态）</div>
          <div class="hm-grid">
            ${heatmapRows}
            <div class="hm-row hm-months">
              <div class="hm-label"></div>
              <div class="hm-cells">${months.map((m) => `<span>${m}</span>`).join('')}</div>
            </div>
          </div>
        </div>
      `;
    },
  },

  // ==================== SLIDE 09: WORKFLOW & IMPLEMENTATION ====================
  {
    id: 9,
    chapter: 'Part 2',
    shortTitle: '服务流程与落地细节',
    speaker: '主讲：成员 C、成员 B',
    layout: 'layout-right',
    render: () => `
      <div class="slide-header stagger" style="--d:0">
        <div class="kicker">PART 02 · 流程闭环与落地设计</div>
        <h2>四步标准化服务闭环与轻量化实施细节</h2>
      </div>

      <div class="flow-steps stagger" style="--d:1">
        <div class="glass-card step-pill">
          <div class="step-num">01</div>
          <h4>步骤一：线上下单</h4>
          <p>简述用户入口<br/>与便捷触达方式</p>
        </div>
        <div class="step-arrow">→</div>
        <div class="glass-card step-pill">
          <div class="step-num">02</div>
          <h4>步骤二：快速交付</h4>
          <p>简述履约流程<br/>与核验体验亮点</p>
        </div>
        <div class="step-arrow">→</div>
        <div class="glass-card step-pill">
          <div class="step-num">03</div>
          <h4>步骤三：服务反馈</h4>
          <p>简述质检验收<br/>与评价留存机制</p>
        </div>
        <div class="step-arrow">→</div>
        <div class="glass-card step-pill">
          <div class="step-num">04</div>
          <h4>步骤四：循环复购</h4>
          <p>简述维护标准化<br/>与私域沉淀闭环</p>
        </div>
      </div>

      <div class="space-split">
        <div class="glass-card space-notes stagger" style="--d:2">
          <h3>✨ 核心落地创新亮点（可替换为技术 / 空间 / 供应链亮点）</h3>
          <ul>
            <li><strong>亮点一（成本控制）：</strong>在此说明如何通过轻资产合作或模块化方案大幅压降初期投入。</li>
            <li><strong>亮点二（标准设计）：</strong>在此列出具体量化参数（如效率提升 <strong>XX%</strong>、承载能力提升等）。</li>
            <li><strong>亮点三（体验辨识）：</strong>在此说明统一品牌视觉、导视或交互体验如何建立用户信任。</li>
          </ul>
          <div class="glossary-box">
            <div><strong>① 名词解释 A：</strong>用一句话向评委通俗解释本页出现的关键行业术语；</div>
            <div><strong>② 名词解释 B：</strong>用一句话说明核心运作链路或技术原理。</div>
          </div>
        </div>
        <div class="photo-card space-photo stagger" style="--d:3">
          ${renderPhotoPlaceholder('架构图 / 空间效果图 / UI 界面', '替换为最直观的落地示意图', '🏗️')}
          <div class="photo-caption">配图：核心方案或架构展示</div>
        </div>
      </div>
    `,
  },

  // ==================== SLIDE 10: BENCHMARKS ====================
  {
    id: 10,
    chapter: 'Part 2',
    shortTitle: '行业标杆案例对标',
    speaker: '主讲：成员 C、成员 B',
    layout: 'layout-right',
    render: () => `
      <div class="watermark-bg" aria-hidden="true">TOP3</div>
      <div class="slide-header stagger" style="--d:0">
        <div class="kicker">PART 02 · 行业对标与差异化借鉴</div>
        <h2>站在成熟模式肩膀上：<span class="grad-cyber">三大标杆案例</span>拆解</h2>
      </div>

      <div class="benchmark-grid">
        <div class="glass-card bench-card stagger" style="--d:1">
          <div class="bench-head">
            <span class="bench-num bg-navy">01</span>
            <div>
              <h3>标杆案例 A</h3>
              <span class="bench-sub">细分赛道代表模式一</span>
            </div>
          </div>
          <p><strong>成熟模式：</strong>简述该标杆企业已跑通的核心商业逻辑或技术路线。</p>
          <p><strong>本项目借鉴：</strong>说明我们如何结合自身场景做本土化微创新，实现降本增效。</p>
          <span class="bench-link">可在此附上参考官网链接 ↗</span>
        </div>

        <div class="glass-card bench-card stagger" style="--d:2">
          <div class="bench-head">
            <span class="bench-num bg-teal">02</span>
            <div>
              <h3>标杆案例 B</h3>
              <span class="bench-sub">细分赛道代表模式二</span>
            </div>
          </div>
          <p><strong>成熟模式：</strong>简述该标杆在标准化履约、定价或品质管控上的成功做法。</p>
          <p><strong>本项目借鉴：</strong>说明我们如何在保持体验的同时优化价格与触达半径。</p>
          <span class="bench-link">可在此附上参考官网链接 ↗</span>
        </div>

        <div class="glass-card bench-card stagger" style="--d:3">
          <div class="bench-head">
            <span class="bench-num bg-orange">03</span>
            <div>
              <h3>标杆案例 C</h3>
              <span class="bench-sub">细分赛道代表模式三</span>
            </div>
          </div>
          <p><strong>成熟模式：</strong>简述该标杆在用户信任建立、循环流转或社群运营上的亮点。</p>
          <p><strong>本项目借鉴：</strong>说明我们如何借此打通从获客到复购的完整闭环。</p>
          <span class="bench-link">可在此附上参考官网链接 ↗</span>
        </div>
      </div>

      <div class="insight-banner glass-card stagger" style="--d:4">
        <strong>对标结论：</strong>三类成熟模式均已被市场验证，本项目通过有机组合与垂直深耕，在目标细分场景中建立 <em>差异化先发优势</em>。
      </div>
    `,
  },

  // ==================== SLIDE 11: 4-DIM COMPETITIVENESS CHART ====================
  {
    id: 11,
    chapter: 'Part 2',
    shortTitle: '四维竞争力对比',
    speaker: '主讲：成员 C、成员 B',
    layout: 'layout-left',
    render: () => {
      const dims = [
        { name: '性价比', sub: '成本优势', ours: 9.2, trad: 5.4, p2p: 7.4 },
        { name: '便捷度', sub: '快速触达', ours: 9.5, trad: 5.8, p2p: 4.8 },
        { name: '品质标准', sub: '规范透明', ours: 9.0, trad: 7.0, p2p: 4.2 },
        { name: '抗风险力', sub: '多元协同', ours: 8.8, trad: 4.8, p2p: 5.9 },
      ];

      const groups = dims
        .map(
          (d, i) => `
          <div class="gbar-group" style="--g-delay:${0.1 + i * 0.1}s">
            <div class="gbar-cols">
              <div class="gbar-col gbar-ours" style="--h:${d.ours * 10}%"><span>${d.ours}</span></div>
              <div class="gbar-col gbar-trad" style="--h:${d.trad * 10}%"></div>
              <div class="gbar-col gbar-p2p" style="--h:${d.p2p * 10}%"></div>
            </div>
            <div class="gbar-lbl"><strong>${d.name}</strong><small>${d.sub}</small></div>
          </div>
        `
        )
        .join('');

      return `
        <div class="slide-header stagger" style="--d:0">
          <div class="kicker">PART 02 · 竞争壁垒分析</div>
          <h2>核心优势：更高效、更便捷、更标准、更具韧性</h2>
        </div>

        <div class="glass-card chart-panel stagger" style="--d:1">
          <div class="panel-title-row">
            <span class="panel-title">与现有方案四维竞争力对比（10分制 · 示例评估数据）</span>
            <div class="mini-legend">
              <span><i style="background:#163B5C"></i>${DECK_CONFIG.projectName}（本项目）</span>
              <span><i style="background:#2F828E"></i>传统竞品 A</span>
              <span><i style="background:#B8C4D0"></i>零散替代方案 B</span>
            </div>
          </div>
          <div class="gbar-stage">${groups}</div>
        </div>

        <div class="three-pill-row stagger" style="--d:2">
          <div class="glass-card stat-pill">
            <div class="stat-big txt-orange">成本降 XX%</div>
            <p>在此用一句话量化说明项目的成本结构或价格竞争力优势。</p>
          </div>
          <div class="glass-card stat-pill">
            <div class="stat-big txt-navy">效率提 XX%</div>
            <p>在此用一句话量化说明用户体验、响应时间或交付半径优势。</p>
          </div>
          <div class="glass-card stat-pill">
            <div class="stat-big txt-teal">100% 标准化</div>
            <p>在此说明品控标准、服务保障机制或可视化信任体系。</p>
          </div>
        </div>
      `;
    },
  },

  // ==================== SLIDE 12: CHAPTER 03 ====================
  {
    id: 12,
    chapter: 'PART 03',
    shortTitle: '商业模式与财务测算',
    speaker: '本板块主讲：成员 E、成员 F',
    layout: 'layout-left',
    render: () => `
      <div class="chapter-hero">
        <div class="chapter-editorial-row stagger" style="--d:0">
          <span class="editorial-giant-num">03</span>
          <div class="chapter-meta">
            <div class="kicker">PART 03 · MARKET & BUSINESS</div>
            <h1 class="chapter-title">商业模式与<br/>财务测算</h1>
          </div>
        </div>
        <p class="chapter-desc glass-card stagger" style="--d:1">
          清晰界定<strong>目标客群与拓展圈层</strong>，用务实可控的启动预算算清每一笔成本、盈利来源与回本周期。
          <span class="chapter-speaker-line">本板块主讲：成员 E、成员 F</span>
        </p>
        <div class="chapter-photos single stagger" style="--d:2">
          <div class="photo-card">
            ${renderPhotoPlaceholder('市场与商业场景横幅图', '替换为目标商圈、行业生态或用户群体实景图', '📊')}
            <div class="photo-caption">配图：目标市场与商业落地场景</div>
          </div>
        </div>
      </div>
    `,
  },

  // ==================== SLIDE 13: MARKET POSITIONING ====================
  {
    id: 13,
    chapter: 'Part 3',
    shortTitle: '目标市场与拓展圈层',
    speaker: '主讲：成员 E、成员 F',
    layout: 'layout-right',
    render: () => `
      <div class="watermark-bg" aria-hidden="true">MARKET</div>
      <div class="slide-header stagger" style="--d:0">
        <div class="kicker">PART 03 · 市场规模与圈层拓展</div>
        <h2>市场定位：锚定 <span class="grad-fire count-num" data-count="10" data-dec="0">10</span><span class="grad-fire"> 万+</span> 潜在客群，由点及面复制</h2>
      </div>

      <div class="zone-split">
        <div class="zone-rings">
          <div class="glass-card zone-card z-core stagger" style="--d:1">
            <div class="zone-tag bg-navy">核心圈层 · 种子用户</div>
            <h3>首批试点核心客群（XX 万人）</h3>
            <p>聚焦高频刚需场景率先验证单点模型，快速打磨口碑与复购。</p>
          </div>
          <div class="glass-card zone-card z-close stagger" style="--d:2">
            <div class="zone-tag bg-teal">紧密圈层 · 协同扩张</div>
            <h3>相邻关联人群与合作渠道</h3>
            <p>依托周边流量场景与异业合作，自然承接增量转化。</p>
          </div>
          <div class="glass-card zone-card z-expand stagger" style="--d:3">
            <div class="zone-tag bg-orange">拓展圈层 · 规模复制</div>
            <h3>区域市场标准化网点复制</h3>
            <p>单点盈利模型跑通后，向同类型区域或城市群快速复制扩大规模。</p>
          </div>
          <div class="source-note stagger" style="--d:4">
            数据来源说明：在此标注你的行业报告或调研数据参考来源
          </div>
        </div>

        <div class="zone-photos stagger" style="--d:2">
          <div class="photo-card">
            ${renderPhotoPlaceholder('核心圈层场景图', '替换为试点区域 / 目标客群场景', '🎯')}
            <div class="photo-caption">配图一：核心试点场景示意</div>
          </div>
          <div class="photo-card">
            ${renderPhotoPlaceholder('拓展市场场景图', '替换为区域市场 / 拓展目标示意', '🌐')}
            <div class="photo-caption">配图二：区域复制拓展示意</div>
          </div>
        </div>
      </div>
    `,
  },

  // ==================== SLIDE 14: FINANCE & CASHFLOW ====================
  {
    id: 14,
    chapter: 'Part 3',
    shortTitle: '启动预算与现金流测算',
    speaker: '主讲：成员 E、成员 F',
    layout: 'layout-right',
    render: () => {
      const budgetDonut = renderDonutSVG(
        [
          { label: '核心设备 / 研发采购', pct: 48, valText: '48%', color: '#163B5C' },
          { label: '市场推广与流动备用金', pct: 22, valText: '22%', color: '#E06B26' },
          { label: '场地布置 / 物料搭建', pct: 18, valText: '18%', color: '#2F828E' },
          { label: '系统运维与日常耗材', pct: 12, valText: '12%', color: '#E8B67D' },
        ],
        'XX 万元',
        '启动总预算'
      );

      return `
        <div class="watermark-bg" aria-hidden="true">FINANCE</div>
        <div class="slide-header stagger" style="--d:0">
          <div class="kicker">PART 03 · 盈利结构与财务可行性</div>
          <h2>务实财务账：<span class="grad-ocean">XX 万</span>轻启动，<span class="grad-fire">第 5 个月</span>达盈亏平衡</h2>
        </div>

        <div class="finance-grid">
          <div class="glass-card chart-panel stagger" style="--d:1">
            <div class="panel-title">启动资金结构拆解（可按实际预算编辑百分比）</div>
            ${budgetDonut}
          </div>
          <div class="glass-card chart-panel stagger" style="--d:2">
            <div class="panel-title">首年月度营收与累计现金流趋势（示例财务模型）</div>
            ${renderCashFlowChartSVG()}
          </div>
        </div>

        <div class="insight-banner glass-card stagger" style="--d:3">
          <div><strong>主要收入来源：</strong>① 核心业务收入（占比 XX%）；② 增值服务收入（占比 XX%）；③ 生态衍生收入（占比 XX%）。</div>
          <div><strong>成本与利润：</strong>采用轻资产分成/按需投入结构；预计首年营收 <em>XX.XX 万元</em>，扣除初期投入后净利 <em>+XX.XX 万元</em>。</div>
        </div>
      `;
    },
  },

  // ==================== SLIDE 15: POLICY & SOCIAL VALUE ====================
  {
    id: 15,
    chapter: 'Part 3',
    shortTitle: '外部支持与社会价值',
    speaker: '主讲：成员 E、成员 F',
    layout: 'layout-left',
    render: () => `
      <div class="slide-header stagger" style="--d:0">
        <div class="kicker">PART 03 · 政策红利与社会影响</div>
        <h2>借力双创扶持政策，实现商业与社会价值双赢</h2>
      </div>

      <div class="policy-two-col">
        <div class="glass-card policy-col stagger" style="--d:1">
          <div class="col-header bg-navy">可申报的外部政策与孵化支持</div>
          <div class="policy-item">
            <h4>💰 创业启动与运营补贴</h4>
            <p>结合所在地人社/双创部门最新政策，填写可申请的一次性补贴或专项资助金额。</p>
          </div>
          <div class="policy-item">
            <h4>🏢 免费孵化载体与导师指导</h4>
            <p>申请入驻众创空间或创业孵化基地，获取免租工位、法务财税咨询与资源对接。</p>
          </div>
          <div class="policy-item">
            <h4>🏦 创业担保与金融支持</h4>
            <p>列明可对接的贴息贷款、种子基金或校企合作专项扶持路径，保障扩张期现金流。</p>
          </div>
        </div>

        <div class="glass-card policy-col stagger" style="--d:2">
          <div class="col-header bg-teal">多元社会价值与正向影响</div>
          <div class="policy-item">
            <h4>👥 创造实践与灵活就业岗位</h4>
            <p>核心团队带动周边兼职、实训岗位，助力上下游合作商户增收提效。</p>
          </div>
          <div class="policy-item">
            <h4>♻️ 推动绿色低碳与资源循环</h4>
            <p>量化说明项目在减少浪费、节能减碳或资源高效复用方面的长期社会效益。</p>
          </div>
          <div class="policy-item">
            <h4>🌟 提升行业服务体验与口碑</h4>
            <p>以更透明、更亲民的创新服务补齐细分市场短板，形成可持续示范效应。</p>
          </div>
        </div>
      </div>
    `,
  },

  // ==================== SLIDE 16: 7-ORB PANORAMIC TEAM ENSEMBLE ====================
  {
    id: 16,
    chapter: 'PART 04',
    shortTitle: '团队全景群像与分工',
    speaker: '主讲：成员 G（统筹收尾）',
    layout: 'layout-squad-stage',
    render: () => `
      <div class="squad-stage-shell">
        <div class="squad-top-title stagger" style="--d:0">
          <span class="kicker">PART 04 · 团队协作（点击任意成员卡片 → 全场 7 球一键变身为 TA 的专属形态！）</span>
          <h2>「${DECK_CONFIG.teamName}」七人全景群像：跨模块高效协同</h2>
        </div>

        <!-- Wide Unobstructed Panoramic 3D Stage for ALL 7 Q-Orbs -->
        <div class="squad-3d-spacer" aria-hidden="true"></div>

        <!-- 7-Column Clickable Roster Ribbon aligned 1-to-1 beneath the 7 3D Q-Orbs -->
        <div class="squad-seven-grid">
          ${DECK_CONFIG.members
            .map(
              (m, i) => `
            <div class="glass-card squad-card interactive-card ${m.leader ? 'squad-leader-card' : ''} stagger" data-squad-mat="${m.matKey}" data-squad-name="${m.name}" style="--d:${0.5 + i * 0.35}" title="点击让全场所有 3D 角色变为「${m.name} · ${m.mat}」">
              <div class="sq-mat-tag ${m.cls}">${m.mat}</div>
              <div class="sq-name">${m.name}</div>
              <div class="sq-id">${m.code}</div>
              <div class="sq-role">${m.role}</div>
              <div class="sq-duty">${m.duty}</div>
            </div>
          `
            )
            .join('')}
        </div>

        <div class="squad-bottom-bar glass-card stagger" style="--d:3">
          <div><strong>外部顾问：</strong>指导教师 / 行业导师 + 孵化载体资源 + 生态合作伙伴</div>
          <div class="sq-sep">|</div>
          <div><strong>协作机制：</strong>敏捷分工 · 周度复盘 · 公开透明的激励与绩效机制</div>
          <button class="sq-restore-btn interactive-card" id="btn-squad-restore">↺ 还原 7 人各自形态</button>
        </div>
      </div>
    `,
  },

  // ==================== SLIDE 17: RISK MATRIX ====================
  {
    id: 17,
    chapter: 'Part 4',
    shortTitle: '三大核心风险与防线',
    speaker: '主讲：成员 G',
    layout: 'layout-right',
    render: () => `
      <div class="watermark-bg" aria-hidden="true">SAFE</div>
      <div class="slide-header stagger" style="--d:0">
        <div class="kicker">PART 04 · 风险评估与应急对策</div>
        <h2>直面落地难点：<span class="grad-fire">三大核心风险</span>与实操防线</h2>
      </div>

      <div class="risk-grid">
        <div class="glass-card risk-card risk-mid stagger" style="--d:1">
          <div class="risk-badge badge-mid">中风险 · 运营风控</div>
          <h3>风险一：履约损耗或品控波动</h3>
          <ol>
            <li>建立标准化核验清单与信用免押/风控机制；</li>
            <li>公开透明赔付或服务保障标准，留存关键节点凭证；</li>
            <li>预留 <strong>5%–8%</strong> 营收作为维护与应急准备金。</li>
          </ol>
        </div>

        <div class="glass-card risk-card risk-high stagger" style="--d:2">
          <div class="risk-badge badge-high">高风险 · 周期波动</div>
          <h3>风险二：淡旺季客流与需求起伏</h3>
          <ol>
            <li>在淡季切换主力业务线，保持全年现金流平滑；</li>
            <li>提前 2–3 周开展预售/早鸟活动，锁定核心订单；</li>
            <li>拓展 B 端团体或社群定制合作，提高资产利用率。</li>
          </ol>
        </div>

        <div class="glass-card risk-card risk-mid stagger" style="--d:3">
          <div class="risk-badge badge-mid">中风险 · 竞争与渠道</div>
          <h3>风险三：竞品模仿或单一渠道依赖</h3>
          <ol>
            <li>布局多点合作与备份渠道，避免受制于单一合作方；</li>
            <li>沉淀自有线上入口与私域社群，掌握核心用户关系；</li>
            <li>持续迭代产品体验与品牌口碑，构筑服务护城河。</li>
          </ol>
        </div>
      </div>
    `,
  },

  // ==================== SLIDE 18: PROGRESS & 12M ROADMAP ====================
  {
    id: 18,
    chapter: 'Part 4',
    shortTitle: '当前进展与12个月路线图',
    speaker: '主讲：成员 G',
    layout: 'layout-right',
    render: () => `
      <div class="watermark-bg" aria-hidden="true">12M</div>
      <div class="slide-header stagger" style="--d:0">
        <div class="kicker">OUTLOOK · 成果与展望</div>
        <h2>落地路线图：当前扎实进展与未来 <span class="grad-ocean">12 个月</span>规划</h2>
      </div>

      <div class="glass-card progress-box stagger" style="--d:1">
        <div class="section-subhead">一、当前进展（已完成前期核心筹备）</div>
        <div class="done-three">
          <div class="done-item">
            <span class="check-dot">✓</span>
            <div>
              <strong>需求与场景验证</strong>
              <p>完成一线访谈、问卷统计与目标落地场景踏勘。</p>
            </div>
          </div>
          <div class="done-item">
            <span class="check-dot">✓</span>
            <div>
              <strong>方案与原型输出</strong>
              <p>完成核心产品原型、视觉规范与服务流程设计初稿。</p>
            </div>
          </div>
          <div class="done-item">
            <span class="check-dot">✓</span>
            <div>
              <strong>模型与预算核算</strong>
              <p>跑通启动预算结构、风险对策及行业标杆对标分析。</p>
            </div>
          </div>
        </div>
      </div>

      <div class="timeline-section stagger" style="--d:2">
        <div class="section-subhead">二、未来规划（12 个月三步走时间轴）</div>
        <div class="timeline-row">
          <div class="glass-card tl-card tl-1">
            <div class="tl-phase">第 1–3 个月 · 试点期</div>
            <h3>首个样板点试运行</h3>
            <p>完成核心产品/服务上线，跑通第一批种子用户履约与反馈闭环。</p>
          </div>
          <div class="glass-card tl-card tl-2">
            <div class="tl-phase">第 4–6 个月 · 爬坡期</div>
            <h3>冲刺峰值 + 盈亏平衡</h3>
            <p>抓住旺季窗口放大单点营收，达成盈亏平衡并对接孵化支持。</p>
          </div>
          <div class="glass-card tl-card tl-3">
            <div class="tl-phase">第 7–12 个月 · 拓展期</div>
            <h3>标准化跨区复制</h3>
            <p>复制成熟单点至更多合作区域，打响细分领域品牌影响力。</p>
          </div>
        </div>
      </div>
    `,
  },

  // ==================== SLIDE 19: 8-ORB GRAND FINALE ====================
  {
    id: 19,
    chapter: '致谢',
    shortTitle: '感谢各位评委与观众聆听',
    speaker: `${DECK_CONFIG.teamName} 全体成员致谢`,
    layout: 'layout-left',
    render: () => `
      <div class="watermark-bg" aria-hidden="true">Q&A</div>
      <div class="ending-hero">
        <div class="kicker stagger" style="--d:0">THANK YOU FOR LISTENING · FINALE SHOW</div>
        <h1 class="ending-title stagger" style="--d:1">感谢各位评委与<br/>观众聆听</h1>
        <p class="ending-sub stagger" style="--d:2">
          敬请批评指正 · 欢迎现场交流互动
        </p>

        <div id="finale-formation-banner" class="glass-card finale-show-pill stagger" style="--d:2.5">
          <span class="finale-live-dot"></span>
          <div>
            <div class="finale-form-title" id="finale-form-title">❤️ 八球同心 3D 大爱心阵 (1/5)</div>
            <div class="finale-form-desc" id="finale-form-desc">8 只 3D 角色每 3.8 秒自动切换限定群像互动秀（7 位成员 + 吉祥物）</div>
          </div>
        </div>

        <div class="glass-card ending-card stagger" style="--d:3">
          <div class="ending-team">「${DECK_CONFIG.projectName}」项目组 — <strong class="grad-fire">${DECK_CONFIG.teamName}</strong></div>
          <div class="ending-members">成员：${DECK_CONFIG.members.map((m) => m.name).join(' · ')}</div>
          <div class="ending-slogan">
            ${DECK_CONFIG.slogan}
          </div>
        </div>

        <div class="ending-actions stagger" style="--d:4">
          <button class="action-pill interactive-card" id="btn-next-finale-form">🎲 切换下一种 8 球限定互动阵型</button>
          <button class="action-pill action-pill-outline interactive-card" id="btn-ending-turntable">⚡ 全员炫技模式 (T)</button>
          <button class="action-pill action-pill-outline interactive-card" data-goto-slide="0">↺ 回到首页</button>
        </div>
      </div>
    `,
  },
];
