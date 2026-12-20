# 从操作反查组件

先决定动作和状态由谁负责。以下名称来自 React 0.4.0。Vue 看 [实包清单](vue.md)，未导出的部分用原生语义元素和 [本地材料](html.md) 组合。参数与枚举在 [React 速查](api.md)。只需一项时按组件名搜索就好。

| 任务 | 候选组件 | 还需要自己实现 |
|---|---|---|
| 作品、地点、章节标题 | `TitleLocation`、`TitlePointOfInterest`、`TitleOrnament`、`Divider` | 真实标题层级、图像焦点、标题断行与安全区。汉字优先用系统宋体 |
| 书架、收藏、物品选择 | `ItemBG`、`Card`、`SheikahCompendiumEntry` | 当前项、已收藏、已读的区别，键盘与详情联动。`Card.selected` 只管外观 |
| 任务清单 | `QuestListItem`、`QuestDescription`、`TitleQuest` | 选项、完成记录和撤销。地点或人物不存在时留空，切勿补设定 |
| 观察记录与筛选 | `SheikahCompendiumFilters`、`MenuSections` | 仅在内置分类和用户的真实分类相符时用。自定义分类用语义按钮或单选组 |
| 天气、仪表 | `WeatherIcon`、`Temperature`、`Sensor` | `WeatherIcon.weather` 是天气枚举。`Temperature.value` 表示冷热状态，温度数值与单位另排。区分当前读数和所选预报 |
| 计时、进度 | `StaminaWheel`、`TimerOrnament` | 提供文字值和时间来源。比例夹在 0 到 1，分母为零给出说明。计时器暂停、后台返回和结束各测一次 |
| 地图、旅行轨迹 | `MapLocationName`、`MapBeacon`、`MapQuestMarker`、`MapIcon` | 地图坐标、缩放、可点击的名称和列表替代。没有地图或坐标时用地点清单 |
| 通知、说明和确认 | `QuestNotification`、`Dialog`、`Modal` | 通知要有真实事件。阅读说明可用 details。需要用户确认才用模态层，给出执行与取消、焦点回位 |
| 数量与设置 | `NumberInput`、`SettingsToggle`、`Button` | 回写受控值，说明范围并保存。空间不足时换原生控件，保留功能、状态和焦点 |
| 步骤与分页 | `Pagination`、`ActionSet` | 它们是显示件。0.4.0 的分页指示最多 6 项，当前页从 1 起。真实翻页要有上页、下页按钮和页码反馈 |
| 读取与等待 | `Loading`、`LoadingHeart`、`LoadingIcon` | 从异步请求取得状态。未知进度不要显示精确百分比，失败时保留输入和重试入口 |

## 组合示意

- **一项选择**。所有条目保留稳定 ID。存储当前 ID，详情、题饰和列表都从同一份数据派生。删除当前条目后选择合理邻项或回到列表，焦点也应回去。
- **一项数量**。输入草稿与已确认值分开，避免用户刚删掉一位数字就丢失原值。输入框要支持键盘、粘贴与取消。方向键在控件内部工作时不要被全局快捷键打断。
- **一个窄容器**。用容器实际宽度计算列数，留出选中角标和焦点环的外扩空间。设一格最小宽度 60px、间隙 6px 时，8 格需 522px。实际只有 300px 就先减少列数。长标题允许换行，网格列用 `minmax(0,1fr)`。

## 小屏实测

使用 288px 宽、无外边距、border-box 的空容器，关闭动画，以简短的示例文案在 Chromium 和 WebKit 测量。下表是组件或容器的水平滚动范围，不等于设计稿宽度。右栏参数在同一环境消除了短文案的横向超宽。长文案和高度仍需逐项检查。适用 React 0.4.0，希卡之眼也验证了 Vue 0.1.0。

| 观察到的范围 | 小容器里可以先试 |
|---|---|
| `DialogChoice` 360、`DialogFloating` 310、`ModalTimer` 300、`SheikahAlbumButton` 420 | `style={{ maxWidth: '100%' }}`。长文案时留意内部固定高度与字重 |
| `Toast` 610 | `style={{ maxWidth: '100%', height: 'auto', padding: '20px' }}`。消息可能很长时改用可换行的状态行 |
| `Scrollbar` 500 | `width={260}` 是本例数值，实际应测量轨道宽度 |
| `SheikahSymbol` 380 | `size={96}`，Vue 用 `:size="96"`。按内容区实际大小选 |
| `Starburst` 302 | 原盒宽 200，但特效层延展到外侧。本例在静止时 `size={100}`。装饰层独立限界，减少动效时可省掉 |
| `SheikahRune` 376、`SheikahCompendiumFilters` 291 | `style={{ flexWrap: 'wrap' }}`，检查折行后的顺序和高亮 |
| `SettingsToggle` 423 | 内部选区固定 408px，仅限外框宽度仍会截断标签。换成可重排的原生单选组 |

## 做现有项目的局部改造

先记住宿主暴露的 props、事件、标识、依赖和样式入口。沿用项目数据，组件内限定样式。避免改写全局 body、按钮和标题选择器。改后在实际父级里检查，验证操作能影响组件外原来的数据。原场景里“选中”和“加星”若是两个动作，就让它们继续独立。

## 维护组件库本身

- 查仓库同类组件、导出入口、样式与实际构建。React 在 `packages/react/src/components`，Vue 在 `packages/vue/src/components`，共用材料在 `packages/core`。源文件结构以目标 checkout 为准。
- 有明确的 Figma 节点或用户原件才标注为精确还原。记录出处，保持路径、视区和必要的滤镜。新创作细节和原件分开说明。库没有真实素材时明确降级为有文本的普通控件。
- 导出与类型同步。分别验证默认、激活、禁用、空、长文案、键盘、减少动效和窄容器。库版本更新时根据发布产物重建文档，保留上一版对照。交付验收见 [检查清单](check.md)。
