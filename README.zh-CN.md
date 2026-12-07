# 枕月仙人的妙妙屋 · 独立造物，杂志式呈现

[English](./README.md) | [日本語](./README.ja.md) | [中文](./README.zh-CN.md)

[进入妙妙屋](https://jayson-sheyue.github.io/?lang=zh)

一份独立开源软件与趣味实验的个人作品集，以时尚艺术杂志的方式呈现。自 2026-12-07 起，默认采用大幅 **WONDER HOUSE.** 刊头、米白与炭黑基底、钴蓝结构色、克制的酸橙色标记、衬线标题与充分留白。

## 当前功能

- 手动切换的封面、编辑选集、作品索引与制作手记。桌面双列画廊，手机单列阅读。
- 按系统提供安装入口，支持平台筛选、搜索、分类展开，以及各产品已有的网页版和源码链接。
- 两个页签的详情抽屉：**图文说明**与**安装包与源码**；支持图片灯箱放大。
- 中日英三语、浅深双主题。语言按 URL `lang` → 已保存偏好 → 浏览器语言 → 中文兜底选择；初始为浅色，偏好保存在 `localStorage`。
- 纯静态 HTML、CSS 与原生 ES Modules，无前端构建步骤。产品在代码中注册，公开页面没有管理面板或「模块沙盒」入口。

## 视觉约定

当前视觉由 [styles/editorial.css](./styles/editorial.css) 负责，必须在兼容基础样式 [styles/main.css](./styles/main.css) **之后**加载；修改 [index.html](./index.html) 时保留这一顺序。

| 角色 | 浅色 | 深色 |
| --- | --- | --- |
| 画布 | `#F3F2EE` | `#181B19` |
| 文字 | `#171817` | `#F1F2EA` |
| 钴蓝结构色 | `#2548D8` | `#2548D8` |
| 酸橙点睛色 | `#D6F36A` | `#D6F36A` |

使用平整表面、细分隔线、明确的操作层级与可读的文字对比。旧羊皮纸、水彩、手绘双描边和画架装饰已退出默认规范，勿将基础 CSS 中的历史装饰重新复制到新组件，也不要恢复封面自动轮播。已有产品图中的旧框可保留，直到用户明确要求更新该产品素材。

## 文件与产品更新

| 文件 / 目录 | 职责 |
| --- | --- |
| `index.html`、`scripts/app.js` | 页面结构、封面、筛选、详情抽屉与灯箱 |
| `catalog/i18n.js` | `en` / `ja` / `zh` 全局文案 |
| `catalog/modules.js` | `INITIAL_MODULES`、分类与产品资料 |
| `styles/editorial.css` | 基础 CSS 之后的杂志视觉层 |
| `assets/showcase/` | 产品画廊，通常为 2400 × 1500 PNG（16:10） |
| `assets/editorial/` | 干净的封面截图 |

新增产品时编辑 [catalog/modules.js](./catalog/modules.js) 中的 `INITIAL_MODULES`，设置唯一 `id`、已有 `category`、`span: 'standard'`、平台与下载资料以及三语 `i18n`；按需设置 `pinned` / `pinnedRank`。画廊配置如下：

```js
mediaGallery: [{
  type: 'image',
  src: {
    en: './assets/showcase/mytool-slide1-en.png',
    ja: './assets/showcase/mytool-slide1-ja.png',
    zh: './assets/showcase/mytool-slide1-zh.png',
  },
  label: { en: 'Main view', ja: 'メイン画面', zh: '主界面' },
}],
```

截图须使用对应语言的真实应用界面。默认采用中性平面衬底，完整保留截图、不拉伸、不裁掉控件，标题与说明由 HTML 渲染。维护技能中的 `frame_showcase_plate.py` 默认输出新版杂志展板，支持单图或双图。Leaflight 新主图以**蔷薇**主题为主；其他产品保持自身界面配色。功能、平台、本地保存与外部请求等描述须与实际能力一致。

## 预览与发布

在小站目录中运行：

```bash
python3 -m http.server 4173 --bind 127.0.0.1
node --check catalog/modules.js
node --check catalog/i18n.js
node --check scripts/app.js
```

预览[中文](http://localhost:4173/?lang=zh)、[日本語](http://localhost:4173/?lang=ja)与[English](http://localhost:4173/?lang=en)。视觉改动需检查桌面与手机、浅深主题、图片加载、键盘焦点、对比度、筛选搜索、分类展开、抽屉、灯箱与下载菜单；窄屏刊头应完整显示，并尊重减少动态效果偏好。

只发布本地验收后明确获批的版本与范围。在当前线上仓库的独立副本中应用获批文件或字段，保留其他草稿。文案、图片或文档更新不会自动授权同步安装包或修改其他产品；要求链接不变时，应与线上基线逐项比较全部安装包与版本字段。旧全量镜像发布脚本还会同步 Release，不适合此类限定范围的更新。

推送后确认 GitHub Pages 构建的是目标提交，且变更后的线上文件与验收产物一致；仅有 HTTP 200 不代表新版已上线。
