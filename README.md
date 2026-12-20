# Inkwell v0.1.1
本地优先的酒馆角色卡与世界书编辑器。静态网页，无服务器依赖。

## 部署
将本目录全部文件上传到 GitHub 仓库根目录。GitHub Settings → Pages → Deploy from a branch → main / root → Save。也可使用 Cloudflare Pages，构建命令留空，输出目录为根目录。开发时可用 `python -m http.server 8000`，通过 localhost 访问。

## 数据
使用 IndexedDB，数据仅保存在当前浏览器与站点来源。定期导出完整备份。导入文件创建副本。不要清理站点数据。导出角色卡 V2 JSON 或独立世界书 JSON。未知字段尽量保留；跨格式条目复制仅映射基础参数，需核对高级参数。

## 当前限制
纯文本和文档模式目前共用文本编辑器，预览为纯文本。尚无 Markdown 渲染、拖拽排序、历史版本、批量操作、来源同步、PNG 导入、完整高级参数编辑。尚未在 TT 酒馆和 iPad 实机测试。请先使用测试角色卡验证。

## V0.1.2
手机端左侧工作台/角色卡导航，世界书左右抽屉与遮罩；PNG 角色卡导入导出（tEXt chara / ccv3）；内嵌正则使用 data.extensions.regex_scripts，保留导入规则的其他字段，不执行替换代码。无独立正则库。沿用原 IndexedDB。更新前请备份。TT 酒馆兼容性及 Safari 实机待验证。

## v0.1.3
Merged narrow-screen navigation, expanded worldbook parameters, collapsible character definitions and outlined controls.

## v0.1.4
移动侧栏过渡与目录位置记忆、Markdown 基础预览及文档排版工具、实时字符统计、酒馆参数术语与正则双栏及放大编辑。

## v0.1.5
Mobile drawer viewport sizing, compact editor and regex controls, directory group management.

## v0.1.6
- 开场白长文本编辑、实时字符统计及备用开场白管理。
- 世界书目录、标签和排版工具轻量化。
- 移动侧栏改用固定边缘定位及安全区适配；Safari 原生工具栏仍需实机验证。

### v0.1.7
- Unified entry menus, tab close controls and document toolbar across screen sizes.
- Applied writing font, size and line spacing to text, document and preview modes; retained monospace for regex.

### v0.1.8
编辑器字体预览、字号行距联动、宋体与文楷在线字体、自定义 HTTPS 字体及本地字体上传。在线字体依赖 Google Fonts 网络访问；失败时提示并回退。上传字体保存在本机工作区及完整备份中。

### 0.3.2
风格优先限定语料范围，长度在该范围内筛选；不足时使用同风格近似长度。功能性字段例外。单字段刷新、多行编辑和自动预览；预览去除外层 Markdown 围栏。语料仍为扩充中的初版，出处未逐条校勘。

### V0.3.6
统一静态资源版本参数，偏好设置显示版本号及返回欢迎页入口。账号及云同步仍需真实环境验收。
