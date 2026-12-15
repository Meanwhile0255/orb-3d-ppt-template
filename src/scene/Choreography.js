/**
 * 19-Slide Duo, 4-Orb Baton-Pass Relay & 8-Orb Grand Finale Choreography (Blank Template)
 * - 7 Customizable Team Members (member1 .. member7) + 8th Rainbow Nebula Mascot
 * - Every slide features multi-beat live speaking routines (Orbs stay continuously animated while speaking)
 * - Slide 19 features 5 EXCLUSIVE 8-ORB FORMATIONS auto-cycling every 3.8s
 */

export const CAST_ROSTER = [
  { key: 'member1', name: '成员 A', material: 'angrySpark' },
  { key: 'member2', name: '成员 B', material: 'jelly' },
  { key: 'member3', name: '成员 C', material: 'clay' },
  { key: 'member4', name: '成员 D', material: 'sunny' },
  { key: 'member5', name: '成员 E', material: 'neon' },
  { key: 'member6', name: '成员 F', material: 'chrome' },
  { key: 'member7', name: '成员 G', material: 'oceanGlass' },
  { key: 'mascot',  name: '团队吉祥物', material: 'nebula' },
];

/**
 * 5 Exclusive 8-Orb Formations for Slide 19 (auto-cycling every 3.8s)
 */
export const FINALE_8_FORMATIONS = [
  {
    id: 'heart',
    title: '❤️ 八球同心 3D 大爱心阵',
    desc: '8 只 3D 角色列阵巨型爱心，致谢现场评委与观众',
    actors: [
      { id: 'member4', pos: [2.65, 1.05, 0.45], rot: [0, -0.22, 0], scale: 0.56, pose: 'cheerBoth', face: 'laughArc' },
      { id: 'member2', pos: [1.65, 1.55, 0.25], rot: [0, -0.18, 0.08], scale: 0.54, pose: 'waveLeft', face: 'wink' },
      { id: 'member5', pos: [3.65, 1.55, 0.25], rot: [0, -0.28, -0.08], scale: 0.54, pose: 'wave', face: 'wink' },
      { id: 'member1', pos: [0.98, 0.72, 0.15], rot: [0, -0.14, 0.12], scale: 0.52, pose: 'highFiveRight', face: 'laughArc' },
      { id: 'member6', pos: [4.32, 0.72, 0.15], rot: [0, -0.34, -0.12], scale: 0.52, pose: 'highFiveLeft', face: 'star' },
      { id: 'member3', pos: [1.58, -0.22, 0.30], rot: [0, -0.18, 0.06], scale: 0.54, pose: 'salute', face: 'happy' },
      { id: 'member7', pos: [3.72, -0.22, 0.30], rot: [0, -0.30, -0.06], scale: 0.54, pose: 'saluteMirror', face: 'happy' },
      { id: 'mascot',  pos: [2.65, -0.98, 0.55], rot: [0, -0.22, 0], scale: 0.58, pose: 'victoryFlex', face: 'star' },
    ],
  },
  {
    id: 'pyramid',
    title: '🏔️ 八球叠罗汉三层金字塔 (4-3-1)',
    desc: '底层 4 球稳如泰山，中层 3 球屏息平衡，顶层 C 位欢呼登顶',
    actors: [
      { id: 'member1', pos: [0.95, -0.82, 0.20], rot: [0, -0.12, 0], scale: 0.55, pose: 'angryVent', face: 'angry' },
      { id: 'member3', pos: [2.08, -0.82, 0.25], rot: [0, -0.18, 0], scale: 0.55, pose: 'coolCross', face: 'cool' },
      { id: 'member6', pos: [3.22, -0.82, 0.25], rot: [0, -0.26, 0], scale: 0.55, pose: 'coolCross', face: 'cool' },
      { id: 'member7', pos: [4.35, -0.82, 0.20], rot: [0, -0.34, 0], scale: 0.55, pose: 'victoryFlex', face: 'star' },
      { id: 'member2', pos: [1.52, 0.28, 0.35], rot: [0, -0.16, -0.06], scale: 0.54, pose: 'surprisedFloat', face: 'surprised' },
      { id: 'member5', pos: [2.65, 0.28, 0.38], rot: [0, -0.22, 0.04], scale: 0.54, pose: 'surferGlide', face: 'wink' },
      { id: 'mascot',  pos: [3.78, 0.28, 0.35], rot: [0, -0.28, 0.06], scale: 0.54, pose: 'surprisedFloat', face: 'silly' },
      { id: 'member4', pos: [2.65, 1.48, 0.55], rot: [0, -0.20, 0], scale: 0.62, pose: 'cheerBoth', face: 'star' },
    ],
  },
  {
    id: 'goofy',
    title: '🤪 全员搞怪倒立大头贴',
    desc: '倒立悬空、歪头抢镜、挤眉弄眼，释放团队活力',
    actors: [
      { id: 'member2', pos: [1.45, 1.45, 0.25], rot: [0.1, -0.15, Math.PI], scale: 0.56, pose: 'sillyPeek', face: 'silly' },
      { id: 'member1', pos: [2.78, 1.58, -0.15], rot: [0.05, -0.22, Math.PI - 0.18], scale: 0.54, pose: 'angryVent', face: 'surprised' },
      { id: 'mascot',  pos: [4.15, 1.35, 0.20], rot: [0.1, -0.30, Math.PI + 0.15], scale: 0.56, pose: 'cheerBoth', face: 'laughArc' },
      { id: 'member4', pos: [2.55, 0.15, 1.65], rot: [0.12, -0.18, -0.22], scale: 0.66, pose: 'fisheyeHug', face: 'wink' },
      { id: 'member5', pos: [1.05, -0.25, 0.72], rot: [0.0, -0.05, 0.42], scale: 0.56, pose: 'dabHero', face: 'cool' },
      { id: 'member6', pos: [4.25, -0.12, 0.65], rot: [0.0, -0.40, -0.38], scale: 0.56, pose: 'sillyPeek', face: 'silly' },
      { id: 'member3', pos: [1.65, -0.95, 0.10], rot: [-0.15, -0.16, 0.18], scale: 0.52, pose: 'surprisedFloat', face: 'surprised' },
      { id: 'member7', pos: [3.62, -0.95, 0.15], rot: [-0.12, -0.30, -0.20], scale: 0.52, pose: 'wave', face: 'laughArc' },
    ],
  },
  {
    id: 'ferris',
    title: '🌟 八星摩天轮旋转星环',
    desc: '8 种元素光环首尾相连，组成旋转能量星环',
    orbitFerris: true,
    actors: [
      { id: 'member4', pos: [2.65, 1.72, 0.25], rot: [0, -0.22, 0], scale: 0.54, pose: 'cheerBoth', face: 'star' },
      { id: 'member2', pos: [3.75, 1.25, 0.25], rot: [0, -0.26, -0.2], scale: 0.54, pose: 'wave', face: 'laughArc' },
      { id: 'member5', pos: [4.22, 0.18, 0.25], rot: [0, -0.30, -0.3], scale: 0.54, pose: 'dabHero', face: 'cool' },
      { id: 'member6', pos: [3.75, -0.88, 0.25], rot: [0, -0.28, -0.15], scale: 0.54, pose: 'victoryFlex', face: 'star' },
      { id: 'mascot',  pos: [2.65, -1.28, 0.25], rot: [0, -0.22, 0], scale: 0.56, pose: 'fisheyeHug', face: 'wide' },
      { id: 'member7', pos: [1.55, -0.88, 0.25], rot: [0, -0.16, 0.15], scale: 0.54, pose: 'surferGlide', face: 'wink' },
      { id: 'member3', pos: [1.08, 0.18, 0.25], rot: [0, -0.14, 0.3], scale: 0.54, pose: 'salute', face: 'happy' },
      { id: 'member1', pos: [1.55, 1.25, 0.25], rot: [0, -0.18, 0.2], scale: 0.54, pose: 'angryVent', face: 'angry' },
    ],
  },
  {
    id: 'sentai',
    title: '⚔️ 超级战队八人必杀大集合',
    desc: '经典 V 字锋矢战队阵型，八种元素能量同步满格绽放',
    actors: [
      { id: 'member4', pos: [2.65, -0.35, 1.55], rot: [0.08, -0.20, 0], scale: 0.66, pose: 'megaPunchRight', face: 'star' },
      { id: 'member2', pos: [1.45, 0.05, 0.85], rot: [0.06, -0.12, 0.08], scale: 0.60, pose: 'dabHero', face: 'wink' },
      { id: 'member7', pos: [3.85, 0.05, 0.85], rot: [0.06, -0.32, -0.08], scale: 0.60, pose: 'megaPunchLeft', face: 'cool' },
      { id: 'member1', pos: [0.82, 0.98, 0.10], rot: [0.04, -0.08, 0.12], scale: 0.56, pose: 'angryVent', face: 'angry' },
      { id: 'member6', pos: [4.48, 0.98, 0.10], rot: [0.04, -0.38, -0.12], scale: 0.56, pose: 'victoryFlex', face: 'star' },
      { id: 'member3', pos: [1.78, 1.55, -0.45], rot: [0, -0.16, 0], scale: 0.54, pose: 'salute', face: 'cool' },
      { id: 'member5', pos: [3.52, 1.55, -0.45], rot: [0, -0.28, 0], scale: 0.54, pose: 'saluteMirror', face: 'cool' },
      { id: 'mascot',  pos: [2.65, 1.88, -0.65], rot: [0, -0.22, 0], scale: 0.58, pose: 'cheerBoth', face: 'laughArc' },
    ],
  },
];

export const SLIDE_CUES = [
  // 01: 封面 — 双人中心碰拳欢迎
  {
    mood: 'sunny',
    camPos: [0.0, 0.18, 6.2],
    camLook: [0.0, 0.12, 0.0],
    fov: 48,
    roll: 0,
    camStyle: 'skyDrop',
    domEnter: 'zoom-burst',
    warpStrength: 1.6,
    shockwave: '#FFD43B',
    clashPoint: [0.0, 0.25, 0.8],
    actors: [
      {
        id: 'member4', pos: [-0.88, 0.06, 0.35], rot: [0.04, 0.28, 0.0], scale: 0.78, pose: 'fistBumpRight', face: 'star',
        routine: [
          { pose: 'fistBumpRight', face: 'star' },
          { pose: 'wave', face: 'laughArc', rotOffset: [0, -0.18, 0.06] },
          { pose: 'dabHero', face: 'wink', microSpin: true },
        ],
      },
      {
        id: 'member7', pos: [0.88, 0.06, 0.35], rot: [0.04, -0.28, 0.0], scale: 0.78, pose: 'fistBumpLeft', face: 'star',
        routine: [
          { pose: 'fistBumpLeft', face: 'star' },
          { pose: 'waveLeft', face: 'wink', rotOffset: [0, 0.18, -0.06] },
          { pose: 'victoryFlex', face: 'laughArc', microSpin: true },
        ],
      },
    ],
  },

  // 02: 目录 — 左侧双人击掌引出四大板块
  {
    mood: 'oceanGlass',
    camPos: [0.35, 0.15, 6.8],
    camLook: [0.22, 0.05, 0.0],
    fov: 46,
    roll: 0,
    camStyle: 'orbital',
    domEnter: 'slide-right',
    warpStrength: 1.3,
    shockwave: '#38BDF8',
    actors: [
      {
        id: 'member4', pos: [-3.35, -0.15, 0.55], rot: [0.0, 0.36, 0.04], scale: 0.76, pose: 'highFiveRight', face: 'laughArc',
        routine: [
          { pose: 'highFiveRight', face: 'laughArc' },
          { pose: 'pointRight', face: 'wink', rotOffset: [0, 0.12, 0] },
          { pose: 'cheerBoth', face: 'star', microSpin: true },
        ],
      },
      {
        id: 'member7', pos: [-1.85, 0.32, -0.25], rot: [0.0, 0.24, -0.04], scale: 0.72, pose: 'highFiveLeft', face: 'laughArc',
        routine: [
          { pose: 'highFiveLeft', face: 'laughArc' },
          { pose: 'thinkNod', face: 'happy' },
          { pose: 'salute', face: 'cool' },
        ],
      },
    ],
  },

  // 03: 项目摘要 (Part 1 搭档登场)
  {
    mood: 'sunny',
    camPos: [0.55, 0.15, 5.75],
    camLook: [0.18, 0.08, 0.45],
    fov: 66,
    roll: -0.035,
    camStyle: 'skyDive',
    domEnter: 'dive-in',
    warpStrength: 1.9,
    shockwave: '#FF9100',
    actors: [
      {
        id: 'member4', pos: [-2.15, -0.12, 1.35], rot: [0.12, 0.28, -0.04], scale: 0.80, pose: 'fisheyeHug', face: 'wide',
        routine: [
          { pose: 'fisheyeHug', face: 'wide' },
          { pose: 'pointRight', face: 'wink', rotOffset: [0, 0.16, 0] },
          { pose: 'cheerBoth', face: 'laughArc', microSpin: true },
        ],
      },
      {
        id: 'member1', pos: [-3.35, 0.78, 0.25], rot: [0.08, 0.38, 0.08], scale: 0.70, pose: 'cheerBoth', face: 'star',
        routine: [
          { pose: 'cheerBoth', face: 'star' },
          { pose: 'angryVent', face: 'angry' },
          { pose: 'dabHero', face: 'cool', microSpin: true },
        ],
      },
    ],
  },

  // 04: PART 01 章节
  {
    mood: 'angrySpark',
    camPos: [-0.35, 0.12, 6.25],
    camLook: [0.22, 0.08, 0.0],
    fov: 46,
    roll: 0,
    camStyle: 'barrelWhip',
    domEnter: 'chapter-slam',
    warpStrength: 1.85,
    shockwave: '#FF5722',
    actors: [
      {
        id: 'member1', pos: [1.72, -0.24, 0.78], rot: [0.0, -0.28, 0.03], scale: 0.80, pose: 'salute', face: 'star',
        routine: [
          { pose: 'salute', face: 'star' },
          { pose: 'victoryFlex', face: 'laughArc' },
          { pose: 'angryVent', face: 'angry', microSpin: true },
        ],
      },
      {
        id: 'member4', pos: [3.52, 0.96, -0.35], rot: [0.0, -0.36, -0.04], scale: 0.76, pose: 'saluteMirror', face: 'wink',
        routine: [
          { pose: 'saluteMirror', face: 'wink' },
          { pose: 'pointLeft', face: 'happy' },
          { pose: 'cheerBoth', face: 'laughArc', microSpin: true },
        ],
      },
    ],
  },

  // 05: 痛点调研数据
  {
    mood: 'angrySpark',
    camPos: [0.62, 0.14, 6.15],
    camLook: [0.26, 0.06, 0.2],
    fov: 58,
    roll: 0.024,
    camStyle: 'fistSlam',
    domEnter: 'punch-impact',
    warpStrength: 1.8,
    shockwave: '#FF4B5C',
    actors: [
      {
        id: 'member1', pos: [-2.22, -0.22, 1.05], rot: [0.10, 0.34, 0.05], scale: 0.80, pose: 'angryVent', face: 'angry',
        routine: [
          { pose: 'angryVent', face: 'angry' },
          { pose: 'megaPunchRight', face: 'cool', rotOffset: [0, 0.1, -0.05] },
          { pose: 'surprisedFloat', face: 'surprised' },
        ],
      },
      {
        id: 'member4', pos: [-3.42, 0.72, -0.05], rot: [0.04, 0.42, -0.06], scale: 0.70, pose: 'victoryFlex', face: 'star',
        routine: [
          { pose: 'victoryFlex', face: 'star' },
          { pose: 'pointRight', face: 'wink' },
          { pose: 'cheerBoth', face: 'laughArc', microSpin: true },
        ],
      },
    ],
  },

  // 06: 个人成长与转化
  {
    mood: 'sunny',
    camPos: [0.42, 0.15, 6.55],
    camLook: [0.22, 0.05, 0.0],
    fov: 46,
    roll: 0,
    camStyle: 'orbital',
    domEnter: 'slide-right',
    warpStrength: 1.25,
    shockwave: '#FFB74D',
    actors: [
      {
        id: 'member4', pos: [-2.05, -0.15, 0.55], rot: [0.02, 0.52, -0.06], scale: 0.78, pose: 'coolCross', face: 'cool',
        routine: [
          { pose: 'coolCross', face: 'cool' },
          { pose: 'thinkNod', face: 'happy' },
          { pose: 'dabHero', face: 'wink', microSpin: true },
        ],
      },
      {
        id: 'member1', pos: [-3.32, 0.32, -0.18], rot: [0.02, -0.25, 0.08], scale: 0.74, pose: 'pointRight', face: 'wink',
        routine: [
          { pose: 'pointRight', face: 'wink' },
          { pose: 'victoryFlex', face: 'star' },
          { pose: 'wave', face: 'laughArc' },
        ],
      },
    ],
  },

  // 07: PART 02 章节 (触发 4-Orb 羁绊击掌交接)
  {
    mood: 'jelly',
    camPos: [-0.35, 0.12, 6.25],
    camLook: [0.22, 0.08, 0.0],
    fov: 46,
    roll: 0,
    camStyle: 'skyDrop',
    domEnter: 'chapter-slam',
    warpStrength: 1.85,
    shockwave: '#2EE6D6',
    actors: [
      {
        id: 'member3', pos: [1.82, -0.18, 0.72], rot: [0.0, -0.28, 0.03], scale: 0.82, pose: 'salute', face: 'star',
        routine: [
          { pose: 'salute', face: 'star' },
          { pose: 'pointLeft', face: 'wink' },
          { pose: 'coolCross', face: 'cool', microSpin: true },
        ],
      },
      {
        id: 'member2', pos: [3.26, 0.52, -0.18], rot: [0.0, -0.35, -0.05], scale: 0.78, pose: 'cheerBoth', face: 'laughArc',
        routine: [
          { pose: 'cheerBoth', face: 'laughArc' },
          { pose: 'sillyPeek', face: 'silly' },
          { pose: 'wave', face: 'wide', microSpin: true },
        ],
      },
    ],
  },

  // 08: 核心业务与周期节奏图
  {
    mood: 'jelly',
    camPos: [0.55, 0.18, 6.7],
    camLook: [0.30, 0.06, 0.0],
    fov: 48,
    roll: -0.02,
    camStyle: 'whipZoom',
    domEnter: 'zoom-burst',
    warpStrength: 1.45,
    shockwave: '#2EE6D6',
    clashPoint: [-2.65, 0.65, 0.45],
    actors: [
      {
        id: 'member2', pos: [-3.42, -0.18, 0.55], rot: [0.06, 0.42, -0.06], scale: 0.76, pose: 'highFiveRight', face: 'laughArc',
        routine: [
          { pose: 'highFiveRight', face: 'laughArc' },
          { pose: 'surferGlide', face: 'wink', rotOffset: [0, 0.12, -0.08] },
          { pose: 'cheerBoth', face: 'wide', microSpin: true },
        ],
      },
      {
        id: 'member3', pos: [-2.05, 0.42, -0.12], rot: [0.04, 0.25, 0.06], scale: 0.74, pose: 'highFiveLeft', face: 'star',
        routine: [
          { pose: 'highFiveLeft', face: 'star' },
          { pose: 'thinkNod', face: 'happy' },
          { pose: 'pointRight', face: 'wink' },
        ],
      },
    ],
  },

  // 09: 流程与实施细节
  {
    mood: 'clay',
    camPos: [0.46, 0.15, 6.6],
    camLook: [0.26, 0.05, 0.0],
    fov: 46,
    roll: 0,
    camStyle: 'orbital',
    domEnter: 'slide-right',
    warpStrength: 1.35,
    shockwave: '#2A7E8A',
    clashPoint: [-2.65, 0.15, 0.75],
    actors: [
      {
        id: 'member3', pos: [-3.48, -0.15, 0.35], rot: [0.02, 0.48, 0.0], scale: 0.76, pose: 'fistBumpRight', face: 'star',
        routine: [
          { pose: 'fistBumpRight', face: 'star' },
          { pose: 'salute', face: 'cool' },
          { pose: 'pointRight', face: 'happy', microSpin: true },
        ],
      },
      {
        id: 'member2', pos: [-1.92, 0.12, 0.35], rot: [0.02, 0.08, 0.0], scale: 0.76, pose: 'fistBumpLeft', face: 'laughArc',
        routine: [
          { pose: 'fistBumpLeft', face: 'laughArc' },
          { pose: 'wave', face: 'wink' },
          { pose: 'sillyPeek', face: 'silly', microSpin: true },
        ],
      },
    ],
  },

  // 10: 行业案例对标
  {
    mood: 'clay',
    camPos: [0.45, -0.06, 5.45],
    camLook: [0.16, 0.08, 0.48],
    fov: 74,
    roll: 0.042,
    camStyle: 'fistSlam',
    domEnter: 'punch-impact',
    warpStrength: 2.15,
    shockwave: '#2EE6D6',
    actors: [
      {
        id: 'member2', pos: [-2.08, -0.25, 1.32], rot: [0.08, 0.24, -0.08], scale: 0.80, pose: 'megaPunchRight', face: 'cool',
        routine: [
          { pose: 'megaPunchRight', face: 'cool' },
          { pose: 'fisheyeHug', face: 'wide' },
          { pose: 'dabHero', face: 'wink', microSpin: true },
        ],
      },
      {
        id: 'member3', pos: [-3.35, 0.82, 0.35], rot: [0.10, 0.36, 0.08], scale: 0.72, pose: 'megaPunchRight', face: 'star',
        routine: [
          { pose: 'megaPunchRight', face: 'star' },
          { pose: 'victoryFlex', face: 'laughArc' },
          { pose: 'salute', face: 'cool' },
        ],
      },
    ],
  },

  // 11: 四维竞争力对比
  {
    mood: 'jelly',
    camPos: [-0.45, 0.08, 6.1],
    camLook: [-0.15, 0.08, 0.2],
    fov: 54,
    roll: -0.022,
    camStyle: 'fistSlam',
    domEnter: 'punch-impact',
    warpStrength: 1.65,
    shockwave: '#2A7E8A',
    actors: [
      {
        id: 'member3', pos: [2.05, -0.18, 0.82], rot: [0.0, -0.32, 0.04], scale: 0.78, pose: 'victoryFlex', face: 'star',
        routine: [
          { pose: 'victoryFlex', face: 'star' },
          { pose: 'pointLeft', face: 'wink' },
          { pose: 'dabHero', face: 'cool', microSpin: true },
        ],
      },
      {
        id: 'member2', pos: [3.38, 0.65, -0.08], rot: [0.0, -0.38, -0.05], scale: 0.72, pose: 'wave', face: 'laughArc',
        routine: [
          { pose: 'wave', face: 'laughArc' },
          { pose: 'cheerBoth', face: 'wide' },
          { pose: 'sillyPeek', face: 'silly', microSpin: true },
        ],
      },
    ],
  },

  // 12: PART 03 章节 (触发 4-Orb 羁绊击掌交接)
  {
    mood: 'neon',
    camPos: [-0.35, 0.12, 6.25],
    camLook: [0.22, 0.08, 0.0],
    fov: 46,
    roll: 0,
    camStyle: 'barrelWhip',
    domEnter: 'chapter-slam',
    warpStrength: 1.9,
    shockwave: '#00F0FF',
    actors: [
      {
        id: 'member5', pos: [1.80, -0.18, 0.74], rot: [0.0, -0.28, 0.03], scale: 0.82, pose: 'salute', face: 'cool',
        routine: [
          { pose: 'salute', face: 'cool' },
          { pose: 'dabHero', face: 'star', microSpin: true },
          { pose: 'pointLeft', face: 'wink' },
        ],
      },
      {
        id: 'member6', pos: [3.26, 0.54, -0.20], rot: [0.0, -0.36, -0.04], scale: 0.78, pose: 'coolCross', face: 'cool',
        routine: [
          { pose: 'coolCross', face: 'cool' },
          { pose: 'victoryFlex', face: 'star' },
          { pose: 'saluteMirror', face: 'wink', microSpin: true },
        ],
      },
    ],
  },

  // 13: 目标市场与圈层拓展
  {
    mood: 'neon',
    camPos: [0.46, 0.15, 6.55],
    camLook: [0.28, 0.06, 0.0],
    fov: 48,
    roll: -0.022,
    camStyle: 'orbital',
    domEnter: 'slide-right',
    warpStrength: 1.5,
    shockwave: '#00E5FF',
    actors: [
      {
        id: 'member5', pos: [-2.12, -0.15, 0.78], rot: [0.16, 0.52, -0.15], scale: 0.78, pose: 'surferGlide', face: 'laughArc',
        routine: [
          { pose: 'surferGlide', face: 'laughArc' },
          { pose: 'pointRight', face: 'cool', rotOffset: [-0.08, -0.15, 0.1] },
          { pose: 'rocketSprint', face: 'star', microSpin: true },
        ],
      },
      {
        id: 'member6', pos: [-3.38, 0.68, -0.05], rot: [0.14, 0.46, -0.12], scale: 0.72, pose: 'surferGlide', face: 'wink',
        routine: [
          { pose: 'surferGlide', face: 'wink' },
          { pose: 'cheerBoth', face: 'star' },
          { pose: 'dabHero', face: 'cool', microSpin: true },
        ],
      },
    ],
  },

  // 14: 财务预算与现金流测算
  {
    mood: 'chrome',
    camPos: [0.64, 0.14, 6.2],
    camLook: [0.32, 0.08, 0.16],
    fov: 56,
    roll: -0.022,
    camStyle: 'skyDive',
    domEnter: 'dive-in',
    warpStrength: 1.8,
    shockwave: '#FFD43B',
    clashPoint: [-2.68, 0.68, 0.55],
    actors: [
      {
        id: 'member6', pos: [-2.10, -0.14, 0.92], rot: [-0.04, 0.25, -0.05], scale: 0.78, pose: 'highFiveLeft', face: 'star',
        routine: [
          { pose: 'highFiveLeft', face: 'star' },
          { pose: 'victoryFlex', face: 'laughArc', microSpin: true },
          { pose: 'pointRight', face: 'wink' },
        ],
      },
      {
        id: 'member5', pos: [-3.42, 0.48, 0.15], rot: [-0.04, 0.42, 0.06], scale: 0.74, pose: 'highFiveRight', face: 'laughArc',
        routine: [
          { pose: 'highFiveRight', face: 'laughArc' },
          { pose: 'dabHero', face: 'cool' },
          { pose: 'cheerBoth', face: 'star', microSpin: true },
        ],
      },
    ],
  },

  // 15: 政策支持与社会价值
  {
    mood: 'chrome',
    camPos: [-0.42, 0.14, 6.55],
    camLook: [-0.24, 0.05, 0.0],
    fov: 46,
    roll: 0,
    camStyle: 'orbital',
    domEnter: 'slide-left',
    warpStrength: 1.35,
    shockwave: '#3B7BFF',
    clashPoint: [2.65, 0.25, 0.65],
    actors: [
      {
        id: 'member5', pos: [1.92, -0.14, 0.42], rot: [0.02, -0.08, 0.0], scale: 0.76, pose: 'fistBumpRight', face: 'cool',
        routine: [
          { pose: 'fistBumpRight', face: 'cool' },
          { pose: 'pointLeft', face: 'wink' },
          { pose: 'victoryFlex', face: 'star', microSpin: true },
        ],
      },
      {
        id: 'member6', pos: [3.46, 0.14, 0.42], rot: [0.02, -0.48, 0.0], scale: 0.76, pose: 'fistBumpLeft', face: 'star',
        routine: [
          { pose: 'fistBumpLeft', face: 'star' },
          { pose: 'saluteMirror', face: 'happy' },
          { pose: 'cheerBoth', face: 'laughArc', microSpin: true },
        ],
      },
    ],
  },

  // 16: PART 04 七人全景大群像（点击任意成员卡片可全员变身）
  {
    mood: 'oceanGlass',
    camPos: [0.0, 0.55, 9.2],
    camLook: [0.0, 0.22, 0.0],
    fov: 48,
    roll: 0,
    camStyle: 'barrelWhip',
    domEnter: 'zoom-burst',
    warpStrength: 2.0,
    shockwave: '#FFD43B',
    actors: [
      {
        id: 'member1', pos: [-4.45, 1.85, -1.15], rot: [0.04, 0.26, 0.05], scale: 0.60, pose: 'angryVent', face: 'angry',
        routine: [{ pose: 'angryVent', face: 'angry' }, { pose: 'victoryFlex', face: 'star' }, { pose: 'wave', face: 'laughArc', microSpin: true }],
      },
      {
        id: 'member3', pos: [-1.52, 1.98, -1.05], rot: [0.03, 0.10, 0.0], scale: 0.62, pose: 'salute', face: 'star',
        routine: [{ pose: 'salute', face: 'star' }, { pose: 'dabHero', face: 'cool', microSpin: true }, { pose: 'thinkNod', face: 'wink' }],
      },
      {
        id: 'member5', pos: [1.52, 1.98, -1.05], rot: [0.03, -0.10, 0.0], scale: 0.62, pose: 'megaPunchLeft', face: 'cool',
        routine: [{ pose: 'megaPunchLeft', face: 'cool' }, { pose: 'cheerBoth', face: 'star', microSpin: true }, { pose: 'saluteMirror', face: 'wink' }],
      },
      {
        id: 'member7', pos: [4.45, 1.85, -1.15], rot: [0.04, -0.26, -0.05], scale: 0.60, pose: 'surferGlide', face: 'laughArc',
        routine: [{ pose: 'surferGlide', face: 'laughArc' }, { pose: 'rocketSprint', face: 'cool' }, { pose: 'waveLeft', face: 'wink', microSpin: true }],
      },
      {
        id: 'member2', pos: [-3.02, 0.58, 0.55], rot: [0.04, 0.20, -0.04], scale: 0.68, pose: 'fisheyeHug', face: 'wide',
        routine: [{ pose: 'fisheyeHug', face: 'wide' }, { pose: 'sillyPeek', face: 'silly' }, { pose: 'cheerBoth', face: 'laughArc', microSpin: true }],
      },
      {
        id: 'member4', pos: [0.0, 0.68, 1.05], rot: [0.05, 0.0, 0.0], scale: 0.76, pose: 'victoryFlex', face: 'star',
        routine: [{ pose: 'victoryFlex', face: 'star' }, { pose: 'cheerBoth', face: 'laughArc', microSpin: true }, { pose: 'dabHero', face: 'wink' }],
      },
      {
        id: 'member6', pos: [3.02, 0.58, 0.55], rot: [0.04, -0.20, 0.04], scale: 0.68, pose: 'coolCross', face: 'cool',
        routine: [{ pose: 'coolCross', face: 'cool' }, { pose: 'dabHero', face: 'star', microSpin: true }, { pose: 'wave', face: 'laughArc' }],
      },
    ],
  },

  // 17: 核心风险与应急防线
  {
    mood: 'angrySpark',
    camPos: [0.46, -0.02, 5.65],
    camLook: [0.20, 0.08, 0.35],
    fov: 66,
    roll: 0.032,
    camStyle: 'fistSlam',
    domEnter: 'punch-impact',
    warpStrength: 1.95,
    shockwave: '#38BDF8',
    actors: [
      {
        id: 'member7', pos: [-2.08, -0.20, 1.25], rot: [0.06, 0.26, -0.05], scale: 0.80, pose: 'megaPunchRight', face: 'cool',
        routine: [
          { pose: 'megaPunchRight', face: 'cool' },
          { pose: 'coolCross', face: 'star' },
          { pose: 'salute', face: 'wink', microSpin: true },
        ],
      },
      {
        id: 'member1', pos: [-3.38, 0.76, 0.18], rot: [0.08, 0.38, 0.06], scale: 0.72, pose: 'angryVent', face: 'angry',
        routine: [
          { pose: 'angryVent', face: 'angry' },
          { pose: 'megaPunchRight', face: 'cool' },
          { pose: 'victoryFlex', face: 'star', microSpin: true },
        ],
      },
    ],
  },

  // 18: 落地路线图 (12个月)
  {
    mood: 'oceanGlass',
    camPos: [0.45, 0.14, 6.25],
    camLook: [0.24, 0.06, 0.1],
    fov: 54,
    roll: -0.03,
    camStyle: 'skyDive',
    domEnter: 'slide-right',
    warpStrength: 1.85,
    shockwave: '#38BDF8',
    actors: [
      {
        id: 'member7', pos: [-2.08, -0.12, 0.85], rot: [0.28, 0.58, -0.10], scale: 0.80, pose: 'rocketSprint', face: 'cool',
        routine: [
          { pose: 'rocketSprint', face: 'cool' },
          { pose: 'pointRight', face: 'star', rotOffset: [-0.15, -0.15, 0.08] },
          { pose: 'victoryFlex', face: 'laughArc', microSpin: true },
        ],
      },
      {
        id: 'member4', pos: [-3.35, 0.68, -0.10], rot: [0.26, 0.52, -0.08], scale: 0.72, pose: 'rocketSprint', face: 'star',
        routine: [
          { pose: 'rocketSprint', face: 'star' },
          { pose: 'cheerBoth', face: 'laughArc', microSpin: true },
          { pose: 'surferGlide', face: 'wink' },
        ],
      },
    ],
  },

  // 19: 致谢封底 — 8 球每 3.8s 自动切换 5 套限定互动阵型
  {
    mood: 'jelly',
    isFinale8Show: true,
    camPos: [-0.35, 0.25, 7.65],
    camLook: [0.45, 0.15, 0.0],
    fov: 48,
    roll: 0,
    camStyle: 'skyDive',
    domEnter: 'zoom-burst',
    warpStrength: 1.8,
    shockwave: '#FFD43B',
    actors: FINALE_8_FORMATIONS[0].actors,
  },
];
