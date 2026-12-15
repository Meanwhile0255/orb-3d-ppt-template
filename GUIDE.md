# 📖 3D 交互演讲系统 · 完整操作手册（GUIDE）

本手册面向两类使用者：
- **现场演讲者**：快速上手翻页控制、全屏演播、3D 舞台彩蛋与防翻车技巧。
- **二次定制者**：5 分钟把本空白模板改成你们团队的专属答辩/路演/课程汇报网页，并导出「无需服务器、双击直开」的离线包。

> 提示：在演示网页运行期间，随时点击右上角 **`📖 操作手册`** 按钮（或右下角 `?` 图标，或按键盘 **`H`** / **`?`**）也可以直接呼出内置的交互式操作手册。

---

## 一、快速启动与环境准备

### 1. 环境要求
- 安装 [Node.js](https://nodejs.org/)（建议 `v18+` 或 `v20+`）。
- 任意现代浏览器（推荐 **Google Chrome** 或 **Microsoft Edge**，开启硬件加速体验最佳）。

### 2. 下载并运行
```bash
git clone https://github.com/Meanwhile0255/orb-3d-ppt-template.git
cd orb-3d-ppt-template
npm install
npm run dev
```
终端会出现本地预览地址（通常为 `http://localhost:5173/`），用浏览器打开即可边改代码边实时热更新。

---

## 二、现场答辩操作全攻略

### 1. 核心快捷键
| 操作目标 | 快捷键 / 手势 | 说明 |
| :--- | :--- | :--- |
| 下一页 | `→` / `↓` / `Space` / 鼠标滚轮下滚 / 触屏左滑 | 自动触发 3D 空间运镜、冲击波与 Web Audio 转场音效 |
| 上一页 | `←` / `↑` / 鼠标滚轮上滚 / 触屏右滑 | 平滑倒放回到上一页 |
| 章节直达 | 数字键 `1` / `2` / `3` / `4` | 分别跳转至四大板块开头页（或点击底部章节胶囊） |
| 首尾直达 | `Home` / `End` | 回到封面页 / 直达第 19 页 8 球致谢大秀 |
| 全屏演播 | `F` | 建议答辩开始前按下，沉浸感拉满 |
| 19 页总览 | `G` | 打开全部 19 页网格缩略导航，评委提问时一键跳页 |
| 操作手册 | `H` / `?` | 随时呼出或关闭内置操作手册 |
| 重播动画 | `R` | 重新触发本页 3D 镜头与卡片入场动效 |
| 音效开关 | `S` | 一键静音或恢复纯离线合成转场音效 |

### 2. 四大 3D 互动彩蛋（最适合在答辩高潮展示）
1. **换人羁绊接力（4 球空中击掌）**
   - 当跨章节切换主讲搭档时（如第 2→3 页、第 6→7 页、第 11→12 页），退场与进场的 4 只 3D 角色会在空中完成击掌/能量交接特效。建议换主讲人时停顿约 `0.8s` 让动画完整呈现。
2. **全员 5 种编舞模式（`T` 键）**
   - 按 `T` 可循环切换：`剧情多段动态` → `全员硬核 Pose` → `欢呼波浪舞` → `360° 炫技` → `元素超载爆发`。
3. **左下角「动作 / 8 材质秀」面板（`M` 键）**
   - 可实时让全场角色统一体验 8 种 PBR 材质（`Q弹果冻`、`霓虹电子`、`暴走火花`、`液态银铬`、`建筑白瓷`、`元气奶油`、`极光海晶`、`幻彩星云`），点「还原」立刻恢复各自本命形态。
4. **两页专属互动高光**
   - **第 16 页（团队全景群像）**：点击页面下方任意一位成员卡片，舞台上 7 只 3D 角色会立刻同步变成 TA 的专属材质；再点一次即可还原。
   - **第 19 页（8 球封底致谢秀）**：8 只角色（7 位成员 + 1 只幻彩星云吉祥物）每 **3.8 秒**自动切换 5 套专属大阵（3D 大爱心 / 叠罗汉金字塔 / 搞怪倒立大头贴 / 八星摩天轮 / 超级战队 V 字阵），也可点击页面按钮手动切换。

---

## 三、5 分钟替换成你的专属 PPT

### 第 1 步：修改项目信息与成员名单
打开 **`src/slides/slidesData.js`**，只需编辑顶部的 `DECK_CONFIG`：

```js
export const DECK_CONFIG = {
  projectName: '你的项目名',
  projectSubtitle: '一句话说明核心亮点与定位',
  eyebrow: 'YOUR PROJECT · 2026',
  eventBadge: '创新创业大赛 / 课程期末答辩 / 产品发布会',
  departmentBadge: '你的组织 / 学院 / 部门',
  teamName: '你的团队名',
  date: '2026 年 12 月',
  slogan: '“写一句有感染力的收尾口号”',
  members: [
    { name: '张三', code: '项目负责', role: 'Part 1 · 调研', duty: '统筹与调研', mat: '🔥 暴走火花', matKey: 'angrySpark', cls: 'chip-angry' },
    // ... 按顺序修改全部 7 位成员
  ],
};
```

然后同步打开 **`src/scene/Choreography.js`**，修改顶部 `CAST_ROSTER` 里的 `name`（对应左上角实时搭档显示）：

```js
export const CAST_ROSTER = [
  { key: 'member1', name: '张三', material: 'angrySpark' },
  { key: 'member2', name: '李四', material: 'jelly' },
  // ...
];
```

### 第 2 步：替换占位图片为你自己的图片
1. 将你的图片（支持 `.jpg` / `.png` / `.webp`）放入 **`public/images/`** 目录，例如 `public/images/cover.jpg`。
2. 在 **`src/slides/slidesData.js`** 中找到对应的 `renderPhotoPlaceholder(...)`，整段替换为标准 `<img>` 标签：

```html
<!-- 替换前 -->
${renderPhotoPlaceholder('封面主视觉图（建议 16:9）', '...', '📷')}

<!-- 替换后 -->
<img src="./images/cover.jpg" alt="项目主视觉图" />
```

> 注意：图片路径务必使用 **`./images/...`**（以点斜杠开头），这样离线双击 `dist/index.html` 时也能 100% 正常加载！

### 第 3 步：修改动态图表数据
模板内置 4 套自动播放动画的图表，都在 **`src/slides/slidesData.js`** 中直接改数字即可：
- **第 5 页**：修改 `bars`（横向百分比条）和 `renderDonutSVG(...)`（环形占比图）。
- **第 8 页**：修改 `rows` 中各月 `'旺季'` / `'平季'` / `''` 状态，自动渲染 12 个月热力图。
- **第 11 页**：修改 `dims` 数组的 `ours` / `trad` / `p2p` 三组评分（10 分制）。
- **第 14 页**：修改 `budgetDonut` 预算占比与顶部 `renderCashFlowChartSVG()` 内的 `months` / `rev` / `cash` 数组。

### 第 4 步：自定义角色动作与 3D 背景联动（进阶）
- 打开 **`src/scene/Choreography.js`**，每一页的 `actors` 都配有 `routine` 数组，可自由增减动作（每 3–4 秒自动衔接下一段）。
- 打开 **`src/scene/SceneEnvironments.js`**，可在 `POSE_TO_ENV` 映射表中自由决定哪个动作对应哪套 3D 叙事背景（`meadow` / `wormhole` / `coast` / `blueprint` / `spotlight` / `carnival`）。

---

## 四、导出「零服务器双击直开」离线包（强烈推荐答辩前做！）

为了避免答辩现场没网、没装 Node.js、或 Windows 本地端口被拦截，本模板已在 `vite.config.js` 中预置了 **经典单文件 IIFE 打包插件**：

```bash
npm run build
```

打包完成后，将整个 **`dist/`** 文件夹拷贝到 U 盘或答辩电脑：
- **macOS**：直接双击 `dist/index.html` 用 Chrome / Safari 打开。
- **Windows**：直接双击 `dist/index.html` 用 Edge / Chrome 打开（不会再出现 `ERR_CONNECTION_REFUSED` 或 CORS 跨域拦截）。

---

## 五、常见问题排查（FAQ）

1. **双击 `index.html` 后页面空白怎么办？**
   - 请确认你双击的是 **`npm run build` 生成的 `dist/index.html`**，而不是项目根目录下的源码 `index.html`（源码目录的 `index.html` 仅供 `npm run dev` 开发预览）。
2. **部分老旧电脑 3D 画面掉帧怎么办？**
   - 在 Chrome / Edge 设置中确认开启了 **「使用图形加速（Hardware Acceleration）」**，并尽量使用电源模式而非省电模式。
3. **团队不足 7 人怎么调整？**
   - 在 `DECK_CONFIG.members` 与 `Choreography.js` 的第 16 页 `actors` 数组中删减对应项，或在 CSS `.squad-seven-grid` 中把 `repeat(7, minmax(0, 1fr))` 改为你们的实际人数即可。
4. **答辩时想关闭左下角「动作/材质秀」或顶部提示条？**
   - 底部提示条会在 5.5 秒后自动淡出；如需完全隐藏，可在 `src/styles/main.css` 给 `#ip-lab-dock` 或 `#hint-toast` 添加 `display: none`。
