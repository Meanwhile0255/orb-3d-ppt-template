# 3D 交互式网页演讲 PPT 模板（Q-Orb WebGL 3D Deck Template）

一个基于 **Three.js + Vite** 打造的电影级 3D 交互式网页演讲/答辩空白模板。自带 **8 只不同 PBR 材质与元素粒子光环的原创 3D 角色（Q-Orb）**、**6 套自动随动作无缝融合切换的 3D 叙事背景场景**、**4 球中空击掌接力转场**、**第 16 页点击成员卡片全场一键变身**，以及 **第 19 页 8 球自动变阵大型收尾秀**。

打包后采用经典单文件 IIFE 格式，**Windows / macOS 无需搭建任何本地服务器，直接双击 `dist/index.html` 即可离线全特效运行**。

---

## 核心特性

- **19 页完整答辩结构模板**：涵盖封面、4 板块交互目录、项目摘要（带数字滚动动画 KPI）、4 页电影感章节页、调研横向柱状图 + SVG 环形图、三业务 + 12 个月热力图、4 步流程图、3 大标杆对标、4 维动态分组柱状图、圈层定位、预算环形图 + 现金流盈亏平衡曲线、风险矩阵、12 个月路线图、团队全景互动页、8 球封底致谢页。
- **8 种高精度 PBR 材质 & 专属元素粒子光环**：
  - `☀️ 元气奶油 (sunny)` · `🍮 Q弹果冻 (jelly)` · `⚡ 霓虹电子 (neon)` · `🔥 暴走火花 (angrySpark)` · `🪞 液态银铬 (chrome)` · `🏛️ 建筑白瓷 (clay)` · `💎 极光海晶 (oceanGlass)` · `🌈 幻彩星云 (nebula)`
- **6 套自动随动作无缝切换的 3D 场景背景**（`SceneEnvironments.js`）：
  - `🌸 芳草花海` · `🌀 幻彩虫洞` · `🌊 蔚蓝海岸` · `🏛️ 蓝图空间` · `✨ 荣耀舞台` · `🎪 奇幻泡泡`
- **双人搭档动态编舞 + 4 球羁绊接力**：每页两位主讲角色持续演绎多段动作与 9 种 3D 表情，跨章节换人时自动触发空中交接爆发特效。
- **零垃圾回收（Zero-GC）对象池**：预编译材质 + 粒子/冲击波对象池，稳定流畅 60fps。
- **离线直开打包**：执行 `npm run build` 后生成的 `dist/` 目录可直接拷贝到 U 盘或 Windows 答辩电脑双击 `index.html` 演示，零断网/跨域风险。

---

## 快速开始

```bash
# 1. 安装依赖
npm install

# 2. 启动本地开发预览
npm run dev

# 3. 打包成可直接双击打开（file://）的离线版本
npm run build
```

打包完成后，将整个 `dist/` 文件夹复制到任意电脑，直接双击 `dist/index.html` 即可离线运行。

---

## 5 分钟替换为你自己的内容

1. **修改项目名、团队名与成员信息**
   - 打开 `src/slides/slidesData.js`，修改顶部的 `DECK_CONFIG`（项目名称、副标题、课程/比赛徽标、成员姓名、分工与口号）。
   - 同步打开 `src/scene/Choreography.js`，将 `CAST_ROSTER` 里的 `name`（`成员 A` ~ `成员 G`）改为你们团队成员的真实姓名（用于左上角实时搭档显示）。
2. **替换占位图片为你的实景图 / 效果图**
   - 将图片放入 `public/images/` 目录（例如 `public/images/cover.jpg`）。
   - 在 `src/slides/slidesData.js` 中把 `renderPhotoPlaceholder(...)` 替换为：
     ```html
     <img src="./images/cover.jpg" alt="图片描述" />
     ```
3. **自定义图表数据与文字**
   - 直接编辑 `src/slides/slidesData.js` 中对应页码的 `bars`、环形图 `segments`、热力图 `rows` 和现金流 `rev`/`cash` 数组即可，动画会自动适配新数据。

---

## 演示快捷键一览

| 快捷键 | 功能 |
| :--- | :--- |
| `→` / `↓` / `Space` / 滚轮 | 下一页（触发 3D 运镜与转场） |
| `←` / `↑` | 上一页 |
| `T` | 切换全员 5 种舞台编舞（剧情互动 / 硬核 Pose / 波浪舞 / 360° 炫技 / 元素超载） |
| `M` | 展开 / 收起「全员动作 & 8 种元素材质秀」面板 |
| `R` | 重播当前页 3D 进场动画 |
| `G` | 打开 / 关闭全部 19 页总览网格 |
| `1` `2` `3` `4` | 快速跳转至四大章节开头 |
| `S` | 开启 / 关闭 Web Audio 合成转场音效 |
| `F` | 全屏演示 |
| 鼠标点击任意 3D 角色 | 触发实时弹跳 + 粒子互动 |

---

## 目录结构

```text
├── index.html                  # 页面骨架、HUD 与控制栏
├── vite.config.js              # 兼容 file:// 直开的 IIFE 打包配置
├── public/images/              # 放置你自己的项目图片
└── src/
    ├── main.js                 # 翻页控制器、快捷键与交互绑定
    ├── audio/sfx.js            # 纯离线 Web Audio 合成转场音效
    ├── slides/slidesData.js    # 19 页空白模板内容、配置与动态 SVG 图表
    ├── styles/main.css         # 动效、玻璃拟态卡片与 6 套场景渐变
    └── scene/
        ├── SpatialWorld.js     # 3D 场景调度、运镜、4 球接力与对象池
        ├── QOrbCharacter.js    # 8 材质 PBR 角色、9 表情与元素粒子光环
        ├── Choreography.js     # 19 页双人编舞与第 19 页 8 球 5 阵型
        ├── SceneEnvironments.js# 6 套无缝渐隐切换的 3D 叙事背景
        └── MaterialTextures.js # 程序化纹理与摄影棚级 PMREM 光照
```

## License

MIT
