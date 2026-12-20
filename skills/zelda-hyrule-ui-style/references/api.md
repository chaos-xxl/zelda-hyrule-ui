# React 参数速查

数据取自 zelda-hyrule-ui@0.4.0 的类型声明，83 个组件、380 个组件自身声明的字段。按组件名搜索。问号表示可选。未列出继承自原生元素的通用字段。Button 继承 button 属性但以 htmlType 代替 type。Card 继承 div 属性，自定义 title。

DialogChoiceOption 含 label 和 value 两个字符串。ActionItem 含 button 和 label 两个字符串。回调里的 MenuSection、RuneType、CompendiumFilter 取同一组件当前值的枚举。类型声明只说明能否传值，实际行为和窄屏注意事项看 [框架接入](frameworks.md)。

## ActionSet

`actions: ActionItem[]` · `className?: string` · `style?: React.CSSProperties`

## AimingReticle

`variant?: "bow" | "sheikahAbility"` · `size?: number` · `className?: string` · `style?: React.CSSProperties`

## AttackDefenseValues

`type: "attack" | "defense"` · `value: number` · `modifier?: "normal" | "bonus" | "penalty"` · `className?: string` · `style?: React.CSSProperties`

## BonusEffectIcon

`icon: "attackUp" | "defenseUp" | "speedUp" | "heatResist" | "coldResist" | "electricResist" | "quietUp" | "fireResist" | "durabilityUp" | "criticalHit" | "longThrow" | "climbSpeedUp" | "swimSpeedUp" | "bonusHeart" | "staminaUp"` · `arrow?: boolean` · `size?: number` · `className?: string` · `style?: React.CSSProperties`

## Button

`variant?: "primary" | "sheikah" | "ghost" | "danger"` · `size?: "small" | "middle" | "large"` · `htmlType?: "button" | "reset" | "submit"` · `block?: boolean` · `loading?: boolean` · `disabled?: boolean` · `icon?: React.ReactNode` · `children?: React.ReactNode`

## Card

`variant?: "default" | "item" | "sheikah" | "golden"` · `title?: React.ReactNode` · `selected?: boolean` · `children?: React.ReactNode`

## ControllerButton

`button: "A" | "B" | "X" | "Y" | "L" | "R" | "ZL" | "ZR" | "Plus" | "Minus"` · `label?: string` · `size?: number` · `className?: string` · `style?: React.CSSProperties`

## Dialog

`type?: "sheikah" | "speech" | "written"` · `speaker?: string` · `children?: React.ReactNode` · `showContinue?: boolean` · `className?: string` · `style?: React.CSSProperties`

## DialogChoice

`options: DialogChoiceOption[]` · `selectedIndex?: number` · `onSelect?: (value: string, index: number) => void` · `className?: string` · `style?: React.CSSProperties`

## DialogFloating

`text: string` · `type?: "name" | "dialog"` · `className?: string` · `style?: React.CSSProperties`

## DirectionalArrow

`direction?: "left" | "right" | "up" | "down"` · `variant?: "triangle" | "outline" | "solid" | "large"` · `size?: number` · `className?: string` · `style?: React.CSSProperties`

## Divider

`variant?: "sheikah" | "golden" | "subtle" | "ornament"` · `className?: string` · `style?: React.CSSProperties`

## DivineBeast

`beast: "ruta" | "medoh" | "naboris" | "rudania"` · `recharging?: boolean` · `charges?: number` · `size?: number` · `className?: string` · `style?: React.CSSProperties`

## EffectDuration

`name: string` · `timeRemaining: string` · `icon?: React.ReactNode` · `className?: string` · `style?: React.CSSProperties`

## GameOverScreen

`children?: React.ReactNode` · `className?: string` · `style?: React.CSSProperties`

## HealthBar

`current: number` · `max: number` · `bonus?: number` · `className?: string` · `style?: React.CSSProperties`

## HorseSpur

`type?: "normal" | "ancient" | "endura"` · `used?: boolean` · `size?: number` · `className?: string` · `style?: React.CSSProperties`

## Illustration

`illustration: "rupee" | "sword" | "slate" | "memories"` · `opacity?: number` · `className?: string` · `style?: React.CSSProperties`

## ItemBG

`state?: "empty" | "filled" | "selected" | "equipped" | "sheikahSelect"` · `size?: number` · `children?: React.ReactNode` · `onClick?: () => void` · `className?: string` · `style?: React.CSSProperties`

## ItemEnchantment

`quality: 0 | 2 | 1 | 3` · `className?: string` · `style?: React.CSSProperties`

## Loading

`tip?: string` · `size?: "small" | "middle" | "large"` · `className?: string` · `style?: React.CSSProperties`

## LoadingHeart

`shown?: boolean` · `className?: string` · `style?: React.CSSProperties`

## LoadingIcon

`icon: "shrine" | "orb" | "rupee" | "korok" | "stamina"` · `showQuantity?: boolean` · `quantity?: number` · `size?: number` · `className?: string` · `style?: React.CSSProperties`

## LoadingScreen

`children?: React.ReactNode` · `className?: string` · `style?: React.CSSProperties`

## Logo

`variant?: "mark" | "full"` · `width?: number` · `height?: number` · `className?: string` · `style?: React.CSSProperties`

## MapBeacon

`color: "blue" | "green" | "pink" | "red" | "yellow"` · `flare?: boolean` · `size?: number` · `className?: string` · `style?: React.CSSProperties`

## MapCursor

`rightSide?: boolean` · `action?: boolean` · `locationName?: string` · `className?: string` · `style?: React.CSSProperties`

## MapGrid

`variant?: "small" | "large"` · `columns?: number` · `rows?: number` · `className?: string` · `style?: React.CSSProperties`

## MapHeroLocation

`vision?: boolean` · `rotation?: number` · `className?: string` · `style?: React.CSSProperties`

## MapIcon

`icon: "shrine" | "lab" | "tower" | "resurrection"` · `size?: number` · `className?: string` · `style?: React.CSSProperties`

## MapLocationName

`name: string` · `size?: "small" | "medium" | "large"` · `className?: string` · `style?: React.CSSProperties`

## MapQuestMarker

`pulse?: boolean` · `size?: number` · `className?: string` · `style?: React.CSSProperties`

## MenuScreen

`children?: React.ReactNode` · `className?: string` · `style?: React.CSSProperties`

## MenuSections

`activeSection?: "weapons" | "bows" | "shields" | "clothing" | "materials" | "food" | "special"` · `onSelect?: (section: MenuSection) => void` · `className?: string` · `style?: React.CSSProperties`

## Modal

`open: boolean` · `title?: React.ReactNode` · `width?: number | string` · `maskClosable?: boolean` · `footer?: React.ReactNode | null` · `onClose?: () => void` · `onOk?: () => void` · `children?: React.ReactNode` · `className?: string`

## ModalButton

`selected?: boolean` · `children: React.ReactNode` · `onClick?: () => void` · `className?: string` · `style?: React.CSSProperties`

## ModalTimer

`time: string` · `red?: boolean` · `className?: string` · `style?: React.CSSProperties`

## ModalTutorial

`text: string` · `continueLabel?: string` · `visible?: boolean` · `onContinue?: () => void` · `className?: string` · `style?: React.CSSProperties`

## NumberInput

`value: number` · `min?: number` · `max?: number` · `onChange?: (value: number) => void` · `className?: string` · `style?: React.CSSProperties`

## Pagination

`totalPages: number` · `currentPage: number` · `className?: string` · `style?: React.CSSProperties`

## QuestDescription

`title: string` · `description: React.ReactNode` · `location?: string` · `npc?: string` · `cleared?: string` · `className?: string` · `style?: React.CSSProperties`

## QuestListItem

`title: string` · `location?: string` · `questType?: "main" | "memory" | "shrine" | "side"` · `state?: "default" | "completed" | "marked" | "unmarked"` · `hovered?: boolean` · `onClick?: () => void` · `className?: string` · `style?: React.CSSProperties`

## QuestNotification

`showLabel?: boolean` · `label?: string` · `className?: string` · `style?: React.CSSProperties`

## QuestScreen

`children?: React.ReactNode` · `className?: string` · `style?: React.CSSProperties`

## QuestTypeIcon

`type: "main" | "memory" | "shrine" | "side"` · `size?: number` · `className?: string` · `style?: React.CSSProperties`

## QuickSelector

`type?: "weapons" | "bow"` · `className?: string` · `style?: React.CSSProperties`

## QuickSelectorScreen

`children?: React.ReactNode` · `className?: string` · `style?: React.CSSProperties`

## RupeeCounter

`amount: number` · `color?: "blue" | "gold" | "green" | "purple" | "red" | "silver"` · `showLabel?: boolean` · `className?: string` · `style?: React.CSSProperties`

## RupeeType

`type: "blue" | "gold" | "green" | "purple" | "red" | "silver"` · `size?: number` · `className?: string` · `style?: React.CSSProperties`

## Scrollbar

`location: number` · `maxSections: number` · `width?: number` · `className?: string` · `style?: React.CSSProperties`

## Sensor

`active?: boolean` · `plus?: boolean` · `size?: number` · `className?: string` · `style?: React.CSSProperties`

## SettingsToggle

`type?: "track" | "button" | "off" | "center" | "left" | "right" | "on"` · `selected?: boolean` · `label?: string` · `options?: string[]` · `value?: string` · `onChange?: (value: string) => void` · `className?: string` · `style?: React.CSSProperties`

## SheikahAbility

`ability: "camera" | "roundBomb" | "cubeBomb" | "magnesis" | "stasis" | "cryonis"` · `recharging?: boolean` · `plus?: boolean` · `size?: number` · `className?: string` · `style?: React.CSSProperties`

## SheikahAlbumButton

`label: string` · `selected?: boolean` · `onClick?: () => void` · `className?: string` · `style?: React.CSSProperties`

## SheikahBackground

`color?: "darkBlue" | "blueGrey"` · `children?: React.ReactNode` · `className?: string` · `style?: React.CSSProperties`

## SheikahCompendiumEntry

`revealed?: boolean` · `hovered?: boolean` · `image?: React.ReactNode` · `number?: number` · `onClick?: () => void` · `className?: string` · `style?: React.CSSProperties`

## SheikahCompendiumFilters

`activeFilter?: "weapons" | "materials" | "creatures" | "enemies" | "treasure"` · `onSelect?: (filter: CompendiumFilter) => void` · `className?: string` · `style?: React.CSSProperties`

## SheikahMapScreen

`children?: React.ReactNode` · `className?: string` · `style?: React.CSSProperties`

## SheikahRune

`activeRune?: "camera" | "roundBomb" | "cubeBomb" | "magnesis" | "stasis" | "cryonis"` · `runes?: RuneType[]` · `onSelect?: (rune: RuneType) => void` · `className?: string` · `style?: React.CSSProperties`

## SheikahScanlines

`opacity?: number` · `animated?: boolean` · `className?: string` · `style?: React.CSSProperties`

## SheikahSymbol

`outline?: boolean` · `size?: number` · `className?: string` · `style?: React.CSSProperties`

## SheikahTextTitle

`title: string` · `description?: string` · `className?: string` · `style?: React.CSSProperties`

## ShopListItem

`name: string` · `price: number` · `hovered?: boolean` · `onClick?: () => void` · `className?: string` · `style?: React.CSSProperties`

## ShopPriceQuantity

`price: number` · `quantity: number` · `className?: string` · `style?: React.CSSProperties`

## ShopScreen

`children?: React.ReactNode` · `className?: string` · `style?: React.CSSProperties`

## SoundMeter

`level?: "high" | "low"` · `size?: number` · `className?: string` · `style?: React.CSSProperties`

## StaminaWheel

`value: number` · `size?: number` · `bonus?: boolean` · `className?: string` · `style?: React.CSSProperties`

## Starburst

`size?: number` · `className?: string` · `style?: React.CSSProperties`

## StatsStack

`type: "weapon" | "armor" | "shield" | "healing"` · `value: number` · `comparison?: number` · `trait?: string` · `className?: string` · `style?: React.CSSProperties`

## StatusHealing

`type: "stamina" | "5+Hearts" | "5Hearts" | "4Hearts" | "3Hearts" | "2Hearts" | "1Hearts" | "0Hearts" | "fullRecovery" | "bonusHearts"` · `className?: string` · `style?: React.CSSProperties`

## SystemScreen

`children?: React.ReactNode` · `className?: string` · `style?: React.CSSProperties`

## Temperature

`value?: "regular" | "cold" | "hot"` · `size?: number` · `className?: string` · `style?: React.CSSProperties`

## TextOrnamentCorner

`position?: "topLeft" | "topRight" | "bottomRight" | "bottomLeft"` · `showTriforce?: boolean` · `size?: number` · `className?: string` · `style?: React.CSSProperties`

## TimerOrnament

`side?: "left" | "right"` · `className?: string` · `style?: React.CSSProperties`

## TitleLocation

`name: string` · `className?: string` · `style?: React.CSSProperties`

## TitleLocationLarge

`name: string` · `className?: string` · `style?: React.CSSProperties`

## TitleOrnament

`side?: "left" | "right"` · `scale?: number` · `className?: string` · `style?: React.CSSProperties`

## TitlePointOfInterest

`title: string` · `subtitle?: string` · `variant?: "poi" | "bossName" | "poiWithHealth"` · `healthPercent?: number` · `className?: string` · `style?: React.CSSProperties`

## TitleQuest

`name: string` · `questType?: "main" | "shrine" | "side"` · `complete?: boolean` · `className?: string` · `style?: React.CSSProperties`

## TitleScreen

`children?: React.ReactNode` · `className?: string` · `style?: React.CSSProperties`

## TitleShrine

`name: string` · `subtitle?: string` · `className?: string` · `style?: React.CSSProperties`

## Toast

`message: string` · `visible?: boolean` · `duration?: number` · `onClose?: () => void` · `className?: string` · `style?: React.CSSProperties`

## WeatherIcon

`weather: "clear" | "storm" | "rain" | "cloudy"` · `glowing?: boolean` · `size?: number` · `className?: string` · `style?: React.CSSProperties`
