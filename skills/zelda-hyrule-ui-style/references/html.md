# 离线 HTML

按用户指定的交付方式工作。单 HTML 可以不依赖框架和构建服务。用系统字体处理中文。真实字体、图标和用户原图按需嵌入，省掉未出现的文件。普通网页可以使用相对路径，交付时要带齐依赖。

## 内联这份技能的材料

技能目录已附本地材料。写模板时，文件名用 `{{asset:原文件名}}`，不要读出整段 Base64 让模型复述。下面只演示嵌入方法。要做能一眼看出的题饰，先看 [眼纹与三环线的片段](identity.md)。

```html
<style>
@font-face {
  font-family: 'Hylia Serif';
  src: url('{{asset:HyliaSerif.ttf}}') format('truetype');
  font-weight: 400;
  font-style: normal;
  font-display: swap;
}
</style>
<img width="50" height="25" src="{{asset:title-ornament-left.svg}}" alt="">
<span aria-hidden="true" style="display:inline-block;width:24px;aspect-ratio:1">
  {{svg:quest-marker.svg}}
</span>
```

```sh
# SKILL_DIR 指向含有 SKILL.md 的实际目录
node "$SKILL_DIR/scripts/embed.mjs" --list
node "$SKILL_DIR/scripts/embed.mjs" --verify
node "$SKILL_DIR/scripts/embed.mjs" source.html result.html
```

脚本使用 Node 18+ 标准库，只解析 `scripts/materials.json` 中的文件，核对 SHA-256，目标已存在时拒绝覆盖。只需材料清单时用 `--list`。没有 Node 时可用目标项目已有工具读 `assets/` 文件并按同样 MIME 内联。用户原图由项目自己的转换工具处理，勿把用户文件加进技能清单。

## 从任务出发找素材

| 场景 | 可考虑的源文件，按需使用 |
|---|---|
| 首屏眼纹与折角 | `sheikah-symbol.svg`、`title-ornament-left.svg`、`text-ornament-corner.svg` |
| 作品名、章节标题 | `title-ornament-left.svg`、`title-ornament-right.svg`、`text-divider-ornament.svg` |
| 当前目标、选中对象 | `quest-marker.svg`、`item-corner.svg`、`map-quest-marker.svg` |
| 环境与读数 | `weather-clear.svg`、`weather-rain.svg`、`weather-cloudy.svg`、`weather-storm.svg`、`stamina-wheel.svg` |
| 收藏与回忆 | `illustration-memories.svg`、`ability-camera.svg`、`compendium-materials.svg` |
| 设备与定位 | `sheikah-bg-dark.png`、`sensor-icon.svg`、`map-icon-shrine.svg` |

字体在 `assets/fonts/`，图标在 `assets/svg/`，纹理在 `assets/img/`。按文件的 viewBox 比例给出容器尺寸。有些原件设置了 `preserveAspectRatio="none"`，只给方形宽高会拉伸。希卡之眼用 `380 / 350`，三环端饰用 `49.9534 / 25.0131`。放大查看接缝，缩小检查眼纹和线条仍然可见。

- `{{asset:文件名}}` 生成 data URL，放在 `src` 或 `url(...)`。纯展示用 `img` 加尺寸，装饰图给空 alt。大图尽量只内联一次，多处复用可放进 CSS 自定义属性。
- `{{svg:文件名.svg}}` 展开完整 SVG 元素，直接放在 HTML 内容区，加容器控制比例和可访问名称。适合处理细节或单独着色。脚本给每次出现的图形分配独立 ID，同步重写滤镜与剪裁引用。只支持本清单的原件。运行时复制渲染结果仍会重复 ID，需要重复使用时优先用图片或模板中的多个标记。

本地副本丢失时，仓库材料位于 `packages/core/assets/`。npm 实包是 `dist/files/文件名.哈希.扩展名`，只包含被该版本组件引用的外置文件。有些图标直接写在组件代码里。不要把项目相对路径硬编码进独立 HTML。文件不全时明确说明缺口，继续处理其余内容。

## 输出可用的界面

- 真实数据和语言优先。表单按用户输入重新渲染时保留焦点与光标。用户内容当纯文本处理。状态、说明和错误提示同语言。
- 允许保存时，区分初次、已清空和加载失败。用本地日期做“今天”，跨日重新计算。计时器存截止时刻，用时差重算，切后台恢复时校正。暂停时冻结剩余量。不要用每秒减一模拟实际时间。
- `file://` 下的存储可用性取决于环境。存储失败保留会话内操作且明示未持久化。不要显示假成功。计数变为零也要能恢复。
- 重新打开最终文件，核对字体、图片、图标、语言、键盘、读数与交互。离线版不要远程字体、CDN、外链 favicon 或引用仓库中未打包的文件。对外署名链接可留在折叠说明，点击之前不应发起连接。
