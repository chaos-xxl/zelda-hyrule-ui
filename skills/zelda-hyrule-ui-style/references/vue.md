# Vue 参数速查

数据取自 zelda-hyrule-ui-vue@0.1.0 的类型声明，11 个组件、31 个组件自身声明的字段。按组件名搜索。问号表示可选。只列出 Props 接口，不计插槽、事件与透传属性。模板属性可用连字符形式，如 html-type。

Button 支持 #icon，Card 支持 #title。Modal 的 #title、#footer 可放复杂内容，事件为 @close、@ok，宿主负责更新 open。详细示例见 [框架接入](frameworks.md)。

## Button

`variant?: "primary" | "sheikah" | "ghost" | "danger"` · `size?: "small" | "middle" | "large"` · `htmlType?: "button" | "reset" | "submit"` · `block?: boolean` · `loading?: boolean` · `disabled?: boolean`

## Card

`variant?: "default" | "item" | "sheikah" | "golden"` · `title?: string` · `selected?: boolean`

## Dialog

`type?: "sheikah" | "speech" | "written"` · `speaker?: string` · `showContinue?: boolean`

## Divider

`variant?: "sheikah" | "golden" | "subtle" | "ornament"`

## HealthBar

`current: number` · `max: number` · `bonus?: number`

## Loading

`tip?: string` · `size?: "small" | "middle" | "large"`

## Modal

`open: boolean` · `title?: string` · `width?: number | string` · `maskClosable?: boolean` · `footer?: null | false`

## SheikahBackground

`color?: "darkBlue" | "blueGrey"`

## SheikahScanlines

`opacity?: number` · `animated?: boolean`

## SheikahSymbol

`outline?: boolean` · `size?: number`

## StaminaWheel

`value: number` · `size?: number` · `bonus?: boolean`
