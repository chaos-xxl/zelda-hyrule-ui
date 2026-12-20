# 颜色、字形和层次

下面的数值是网页起点。原库的画面按游戏尺度制作，按视距和容器调整，勿把 36px 对话字搬进 320px 的侧栏。需要精确比色、辉光和间距时查 [原库 Less 变量快照](core-tokens.less)，取自 `packages/core/styles/variables.less`。变量和组件实际用值有区别，例如 `@bg-card` 为 `rgba(30,30,28,.9)`，0.4.0 的 Card 基底却写死为 `rgba(0,0,0,.6)`。对齐既有产品时以对应组件的实测样式为准。

## 颜色成对选

| 用途 | 前景与背景 | 实色对比度 |
|---|---|---|
| 主要信息 | `#E9E1D1` / `#0A1628` | 13.95∶1 |
| 仪器读数及焦点 | `#3CD3FC` / `#0A1628` | 10.29∶1 |
| 选择与强调 | `#FCC413` / `#292825` | 9.16∶1 |
| 仅作大字或装饰 | `#3CD3FC` / `#66645D` | 3.36∶1 |

`#66645D` 是库的一个背景样本。在它上面，暖白正文只有 4.56∶1，暖白降到 60% 不透明度约 2.71∶1。透明底、渐变、图片和状态变化都要重看最差位置。小字一般以 4.5∶1 为下限，大字和必要界面边界按适用标准检查。不要把发光算成文字本体的对比。见 [W3C 对比度](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html)。

## 线可以比光更亮

先关掉模糊阴影，看希卡之眼的泪滴、三环和折角本身。1px 线要有看得见的实色中心。细节断掉先增大原件、修接缝，再给外缘一点低透明度的光。深靛仪器上让蓝色勾出轮廓，暖金标记当前物品。亮景上改用米白或浅蓝，文字和眼纹一起寻找暗处。题饰、数字和背景不必全部同亮。

`sheikah-bg-dark.png` 在留白和面板边沿可以读出回旋纹路。正文一带用局部深色渐变压低对比，避免把纹理连同线条一起调透明。静态扫描线若在小字上形成干扰，先撤扫描线。看 [三种接法](identity.md) 对照。

## 字体按用途分工

- Hylia Serif Beta 在这个版本里覆盖拉丁字母及部分符号，不含汉字。它适合短标题、章节编号或少量强调。时间反复跳动时选真正等宽的数字，固定宽度，勿依赖艺术字支持等宽特性。读数里的单位可以小一级。
- 中文标题可从 `"Songti SC", "Noto Serif CJK SC", "Source Han Serif SC", serif` 开始。中文正文以 `"PingFang SC","Noto Sans CJK SC","Microsoft YaHei",sans-serif` 开始。留 1.5–1.75 倍行高，长句正体。英文短提示可用已有的 Roboto Medium Italic。没有该字体时明确系统字体选择，无需联网拉字体。
- 中英混排按视觉大小和基线调。先试中文 28–40px 标题、16px 正文、14px 次要字，再根据宽度调整。实测系统回退，关键数字用 0、1、8 和最大值试排。避免假粗体和中文假斜体。可用 `font-synthesis: none`。

## 一处有分量的边界

主体浮层或选择框可用内缩 3px 的细线，配原版折角。大图页少框，列表项共享底。装饰层不能拦截点击或剪掉焦点。下面只演示控件底和内线，图形、题饰与文字还要结合场景处理。

```css
.scope, .scope *, .scope *::before, .scope *::after { box-sizing: border-box; }
.scope { color: #e9e1d1; background: #0a1628; font-synthesis: none; }
.scope .plate { position: relative; background: rgb(0 0 0 / 60%); border-radius: 4px; }
.scope .plate::after {
  content: ""; pointer-events: none; position: absolute; inset: 3px;
  border: 1px solid rgb(226 222 211 / 30%); border-radius: 2px;
}
.scope .plate[aria-pressed="true"]::after { border-color: #ffe460; }
.scope :focus-visible { outline: 2px solid #3cd3fc; outline-offset: 3px; }
@media (prefers-reduced-motion: reduce) {
  .scope *, .scope *::before, .scope *::after { animation: none !important; transition: none !important; }
}
```

套用前把 `.scope` 换成自己的样式作用域。不要让裁切容器包住外扩的焦点环。只在表示开关的按钮上用 `aria-pressed`。单选使用原生 radio 或完整的单选/标签页键盘模型。已有产品保留自己的交互语义。

## 节奏

间距可从 4、8、12、16、24、32、48px 里按分组关系选。相关信息紧凑，层级间拉开。状态变化可用一次 150–250ms 的局部变化，静态媒介和减少动效设置下仍要看得懂结果。若需要长时间阅读，停止与阅读无关的变化。
