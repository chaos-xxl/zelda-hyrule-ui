# 希卡之眼与纹样

先缩小看轮廓，再放大看接缝。眼瞳、三角睫、泪滴和带圆节点的外环是一体。横向纹线接到环上，或在它下方围住一行文字。两者通过同一条轴线、同一种线色或共同的端饰产生联系。

## 三处实测落点

下表记录的是这组试作的 CSS 尺寸。根据可用空间和背景明暗调整，不要拿它规定每一页。

| 画面 | 眼纹宽度 | 线和画面的关系 |
|---|---|---|
| [阅读手记](views/reading.jpg) · 390px | 约 70px | 居中。两侧圆节点接 1px 细线，向外走到三环。书名、进度和这条线共用中轴。金色在下方选中角和页码滑块处出现 |
| [徒步天气](views/weather.jpg) · 360px | 约 58px | 靠左，与地名及当前气温合成一组。三环线下移到预报标题两端。四角折线在同一层围住整件仪器 |
| [风过北坡](views/field.jpg) · 390px | 54px | 眼纹取浅色，放在天空较暗处，沿画家署名对齐。画名下的饰线换成暖白，接住原文对应的雨、云、晴。天空用原来的颜色 |

## 先把一条线接好

这个片段只画题饰，放在已有标题上方的深色区域。将它放进模板，按 [离线 HTML](html.md) 展开原件。目标项目有资源管线时用本地 URL 替换标记。试作时拿掉阴影，检查原件的完整性与接缝，然后再调亮度。

```html
<style>
.hyrule-band {
  --eye: url('{{asset:sheikah-symbol.svg}}');
  --end: url('{{asset:title-ornament-left.svg}}');
  display: flex;
  align-items: center;
  width: min(100%, 620px);
  margin-inline: auto;
  color: #61ddff;
  filter: drop-shadow(0 0 5px #23bdf478);
  pointer-events: none;
}
.hyrule-band .iris {
  flex: none;
  width: clamp(52px, 21%, 96px);
  aspect-ratio: 380 / 350;
  margin-inline: -1px;
  background: currentColor;
  -webkit-mask: var(--eye) center / 100% 100% no-repeat;
  mask: var(--eye) center / 100% 100% no-repeat;
}
.hyrule-band .arm {
  display: flex;
  align-items: center;
  flex: 1;
  min-width: 0;
}
.hyrule-band .arm::before {
  content: "";
  width: min(41px, 46%);
  aspect-ratio: 49.9534 / 25.0131;
  transform: translateY(7.5%);
  background: currentColor;
  -webkit-mask: var(--end) center / 100% 100% no-repeat;
  mask: var(--end) center / 100% 100% no-repeat;
}
.hyrule-band .arm::after {
  content: "";
  flex: 1;
  height: 1px;
  margin-left: -1px;
  background: currentColor;
}
.hyrule-band .arm:last-child { transform: scaleX(-1); }
</style>
<div class="hyrule-band" aria-hidden="true">
  <i class="arm"></i><i class="iris"></i><i class="arm"></i>
</div>
```

- 端饰的尖端略偏上，所以这里下移端饰高度的 7.5%，让线穿过尖端。眼纹边缘和横线轻叠 1px，防止出现白缝。右边复用左端图形做水平镜像。**不要把 SVG 横向拉长来充当线。**
- 要改成偏置构图，保留 `.iris` 的比例与颜色，把它移到标题旁。两条 `.arm` 留在下面，中央改放短标题或图形。实际标题用独立的语义元素，移除包住有效文字的 `aria-hidden`，只隐藏装饰。窄屏先缩短线，标题太长就让它独占下一行。
- 天空上试暖白或浅蓝，背后局部压暗，检查亮云、旗帜与文字是否相碰。面板上试深靛底和蓝线，让纹理显在留白里。放大原件解决辨识度问题，再考虑加辉光。
- 现有 React 和 Vue 可用 `SheikahSymbol`。本次核对的版本默认 `outline=true` 把图形降到 0.3 不透明度，适合背景。放在前景用 React `<SheikahSymbol size={64} outline={false} />` 或 Vue `<SheikahSymbol :size="64" :outline="false" />`。看实拍，勿仅凭参数名判断。

## 容易丢掉味道的三步

1. 把三环端饰换成通用细线。恢复真实端饰，缩短直线，再看它和标题的间距。
2. 把眼纹藏进角落，给全屏铺上更强的蓝色雾光。降低背景亮度，把眼挪到能看清泪滴的位置。
3. 给每个按钮都套同样的金框。把金角留给当前物件，其他按钮保留暗底、内缩细边和清楚的焦点。
