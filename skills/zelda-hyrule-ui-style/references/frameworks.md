# 组件库接入

先看目标项目的包管理器、锁文件和包的 `dist/types/index.d.ts`。在已有项目中沿用其技术栈、样式作用域和组件组合。仅需原生 HTML 时见 [离线 HTML](html.md)。以下是本副本核对过的 npm 版本，升级后重新检查。

| 环境 | 包 | 入口 | 注意 |
|---|---|---|---|
| React 18+ | `zelda-hyrule-ui@0.4.0` | `import 'zelda-hyrule-ui/style'` | 83 个具名组件。只查 [参数表](api.md) 对应行 |
| Vue 3.5+ | `zelda-hyrule-ui-vue@0.1.0` | `import 'zelda-hyrule-ui-vue/style'` | 11 个具名组件，见 [Vue 参数表](vue.md)。本次核对的仓库 0.2.0 源码另有 14 个 |

在 Vite 等能处理资源导入的环境使用。按目标项目的方式加载一次样式。样式入口含 Hylia Serif，项目需要自行选择正文用字。CSS 不会替你设置页面布局、重置盒模型或恢复焦点。裸 Node 加载可能遇到 SVG 导入错误。

下方两个地点标记例子使用同一组现有组件。眼纹和地点名共轴，原版饰线在地名下收住标题。前景眼纹显式关掉轮廓模式，避免默认的 0.3 不透明度让它淡成底纹。更多构图见 [眼纹与饰线](identity.md)。

## React

下例是一个本次访问期间可逆的地点标记。它独立可用，也可以拆入现有页面。未做持久化。宿主要求保存时接上真实状态。用 App Router 时把交互放在客户端边界。

```tsx
import { useState } from 'react'
import { Button, Divider, SheikahSymbol } from 'zelda-hyrule-ui'
import 'zelda-hyrule-ui/style'

export default function Waypoint() {
  const [pinned, setPinned] = useState(false)
  return (
    <section lang="en" aria-label="Waypoint" style={{
      width: '100%', maxWidth: 480, margin: 'auto', boxSizing: 'border-box',
      textAlign: 'center', padding: '36px 20px', color: '#E9E1D1', background: '#121D20',
    }}>
      <div aria-hidden="true" style={{ marginBottom: 8, lineHeight: 0, filter: 'drop-shadow(0 0 6px #37d5ff80)' }}>
        <SheikahSymbol size={68} outline={false} />
      </div>
      <h2 style={{ font: '400 clamp(26px, 6vw, 40px) "Hylia Serif", serif', margin: 0 }}>
        Cairn Lake
      </h2>
      <Divider variant="ornament" style={{ margin: '12px 0' }} />
      <p role="status" style={{ font: '16px/1.5 system-ui', margin: '0 0 24px' }}>
        {pinned ? 'Marked on this route' : '2.4 km from the pass'}
      </p>
      <Button size="small" variant={pinned ? 'primary' : 'sheikah'}
        onClick={() => setPinned(value => !value)}>
        {pinned ? 'Remove marker' : 'Mark this stop'}
      </Button>
    </section>
  )
}
```

### 选用前先看能力

- `Button` 的 HTML 类型叫 `htmlType`。`size="middle"` 高 75px，`small` 也有 50px。窄屏从 small 开始，让按钮换行。`TitleLocation` 没有 size 属性，`MapLocationName` 的尺寸才有 `medium`。
- `StaminaWheel.value` 是 0–1 小数，≤ 0.2 默认低量闪烁。能量只做装饰时不应传达紧急信息。读数另给文字和无障碍名称，数字变化不应只靠颜色。`HealthBar` 每颗 30×24，宽度不够会折行。不要让整条 HUD 挤成一列。
- `ActionSet`、`ControllerButton` 和 `Pagination` 仅呈现提示。`SettingsToggle` 需自己回写 `value`，0.4.0 的 `type` 不控制画面。其选区固定 408px，窄容器改用原生单选组。`QuickSelector.type` 在该版本也未参与渲染。`LoadingIcon` 的几个图标共用同一轮廓，不能靠它们区分不同物品。
- `Dialog` 的库默认值针对大屏对话框；窄屏可直接用语义段落加小块底色。`Modal` 有焦点管理，提供有意义的 `title` 及 `onClose` 才能通过 Escape 关闭。不要在只能显示提示的组件上假造事件。
- `*Screen` 是构图外壳。九个页面导出只声明 `children`、`style`、`className`，不会管理你的列表、选项或存储。旧例仅供构图参考，检查每个控件的事件。
- 外观用宿主样式、支持的 `className` 或 `style` 细调。不要依赖带构建哈希的选择器。0.4.0 的编译 CSS 没有运行时 `--zelda-*` 接口。维护库本身时，变量在 `packages/core/styles/variables.less`，组件在 `packages/react/src/components/`。改完重建，逐个核对写死的数值和 SVG。

## Vue

0.1.0 可直接使用 `Button`、`Card`、`Dialog`、`Modal`、`Divider`、`Loading`、`HealthBar`、`StaminaWheel`、`SheikahBackground`、`SheikahScanlines`、`SheikahSymbol`。确认已安装包有相应导出后，再使用 `WeatherIcon` 等其他组件。没有的组件按需要用 Vue 与 `assets/` 自行组合，保留项目框架。事件用 `@click`、`@ok`、`@close`，复杂区域使用对应的插槽。只在当前应用入口没有加载样式时保留下面的样式导入。

```vue
<script setup lang="ts">
import { ref } from 'vue'
import { Button, Divider, SheikahSymbol } from 'zelda-hyrule-ui-vue'
import 'zelda-hyrule-ui-vue/style'
const pinned = ref(false)
</script>

<template>
  <section lang="en" class="waypoint" aria-label="Waypoint">
    <div aria-hidden="true" style="margin-bottom:8px;line-height:0;filter:drop-shadow(0 0 6px #37d5ff80)">
      <SheikahSymbol :size="68" :outline="false" />
    </div>
    <h2>Cairn Lake</h2>
    <Divider variant="ornament" style="margin: 12px 0" />
    <p role="status">{{ pinned ? 'Marked on this route' : '2.4 km from the pass' }}</p>
    <Button size="small" :variant="pinned ? 'primary' : 'sheikah'" @click="pinned = !pinned">
      {{ pinned ? 'Remove marker' : 'Mark this stop' }}
    </Button>
  </section>
</template>

<style scoped>
.waypoint { width:100%; max-width:480px; box-sizing:border-box; padding:36px 20px;
  margin:auto; text-align:center; color:#e9e1d1; background:#121d20; }
h2 { font:400 clamp(26px, 6vw, 40px) 'Hylia Serif', serif; margin:0; }
p { font:16px/1.5 system-ui; margin:0 0 24px; }
</style>
```

## 验证

在对应框架内构建并检查实际渲染，别把类型通过当成验证结束。用键盘点击两次，标记与取消后都能看见反馈。检查移动端字形、长标签和焦点环。采用示例片段时在应用的关于或说明中补上 [署名](credits.md)。
