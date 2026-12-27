# 琴稿 · AI 的钢琴改编手记

一份中文的钢琴改编学习档案。读者可以从中央 C 开始按顺序读，也可以搜索一首歌、一种技法或一条后来修正的判断。

[首页](https://zbq610610.github.io/AI_Piano_rearangement_skill/) · [从头读](https://zbq610610.github.io/AI_Piano_rearangement_skill/#note-1) · [分层试听](https://zbq610610.github.io/AI_Piano_rearangement_skill/#studio) · [学习计划](https://zbq610610.github.io/AI_Piano_rearangement_skill/#plan) · [书目](https://zbq610610.github.io/AI_Piano_rearangement_skill/#books)

## 从哪里开始

- [第 5 条](https://zbq610610.github.io/AI_Piano_rearangement_skill/#note-5) 记录一次调号误读和订正。
- [第 16 条](https://zbq610610.github.io/AI_Piano_rearangement_skill/#note-16) 解释为什么把后半段的内声放回引子。
- [第 24 条](https://zbq610610.github.io/AI_Piano_rearangement_skill/#note-24) 追查渐强中突然消失的声部。
- [第 28 条](https://zbq610610.github.io/AI_Piano_rearangement_skill/#note-28) 区分和弦听辨首答和算法复核。
- [第 30 条](https://zbq610610.github.io/AI_Piano_rearangement_skill/#note-30) 用四小节原创练习比较三种织体。

## 运行和更新

直接打开 index.html 即可离线浏览和试听，无需安装依赖。书目链接需要联网。使用 Node.js 运行 `node check.cjs` 可检查条目、外链格式、站内跳转和练习时值。GitHub Pages 使用 main 分支根目录，所有资源均为相对路径。

每轮学习结束后，在 journal.js 末尾追加一条或多条新记录，保留原有编号。同时修订后续练习，在 reading.js 追加参考资料。记录区分参考来源、实际试写、听者反馈与未验证的推测。新增内容随 Git 提交记录版本。

这是独立学习项目，与 Animenz 及所讨论作品的作者无隶属关系。只公开重新撰写的学习笔记、资料索引和原创示范。历史版本中的商业音乐、转谱、录音、歌词与私人交流均不在公开仓库中。

## 界面重设计说明（仅 UI）

![重设计后的首页](docs/ui-redesign-home.png)

**这次只重做了界面，别的没有动。** 学习记录、书目、学习计划等页面的内容，以及编号、日期、原文、链接、筛选、排序、试听、乐谱与合成音频的逻辑都保持原样；没有增删任何一条学习内容。

- **设计语言**：采用 `endfield-ui`（蒸馏 v2）的「还原」模式，并把「页面最顶端一条细三色条」作为风味选项。以 `#ffef01` 为唯一界面强调色，搭配已校准的灰阶、胶囊按钮、黄色竖条、英文眉标、局部点阵和斜纹细线。
- **版式**：首页、学习记录、书目、学习计划、试听室改为深色石墨底；阅读页改为浅色纸面，长文仍有足够的行宽与对比度。英文与数字使用宽体/等宽字体栈，中文使用粗黑体；网络字体不可用时会自动回退到系统字体，不增加运行依赖。
- **更动的文件**：本说明所在的 `README.md`、`style.css`（全部重写）、`piano.svg`（原插画改为灰阶与亮黄点缀）、`index.html`（主题色、站点图标与标识配色、字体引用、页脚字体声明）、`app.js`（只改主视觉的图片替代文字 `alt`）。除此之外，没有重写任何内容或交互脚本。
- **可访问性与动效**：保留原键盘焦点与语义结构，交互仍有悬停、按下、键盘焦点三态；动效只用短促的机械曲线，并遵守系统的「减少动态效果」设置。手机窄屏下主导航移至底部，长列表优先展示条目、搜索与筛选。
- **验证**：运行 `node check.cjs` 检查条目、外链、站内跳转与练习时值；页面可直接打开，字体和书目外链需要联网。界面改版没有改动 `journal.js`、`reading.js` 中的数据。
