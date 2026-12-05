# 静音人格 · MUTE

> 你不是情绪稳定，你只是把崩溃调成了静音。

一个纯前端的人格测试：**20 道计分题 + 2 道收尾题，3 分钟，16 种静音方式 + 1 个隐藏人格**。
不登录、不上传、没有后端，所有计算都在浏览器里完成。

**在线地址**：https://wang-stares.github.io/mute-personality/
（首次部署需在仓库 Settings → Pages 里开启一次，步骤见文末）

---

## 为什么是「静音」

MBTI 告诉你「你是谁」，SBTI 告诉你「你有多好笑」。

但还有一件事没被说破：

> 大多数人不是没有情绪，只是学会了先处理场面。
> 被否掉方案说「我再改改」，被冒犯先笑一下，回家关上门才开始响。

「静音人格」测的不是性格，是你**把情绪收起来的习惯**——
当场还是事后、一个人还是找人、憋着还是直说、戴不戴「我很好」的面具。

四条轴，十六种组合，每种都配了一句「你不敢说的那句话」。
如果你静音得太彻底，还有一个不在图鉴里的第 17 种。

## 它长什么样

- **首页**：一句钩子 + 一条逐渐被静音的声波
- **测试**：22 屏，2 个不计分的收尾问题，用来生成只属于你的那句结果
- **结果**：人格名 / 静音指数 / 四维分布 / 一句台词 / 三句建议 / 最懂你的人
- **海报**：Canvas 现场绘制 1080×1440，可直接下载发朋友圈
- **图鉴**：16 种全览，点开看完整解读
- **分享闭环**：链接带 `?t=CODE`，朋友打开第一屏就看到「你的朋友是 XX，你是哪一种」

## 文件结构

```
index.html                     页面结构
style.css                      全部样式
app.js                         题库、计分逻辑、结果页、Canvas 海报、图鉴
.github/workflows/pages.yml    可选的 Actions 部署（手动触发）
```

零框架、零依赖、零构建，直接打开就能跑。

## 本地预览

```bash
git clone https://github.com/wang-stares/mute-personality.git
cd mute-personality
python3 -m http.server 8000    # 打开 http://localhost:8000
```

## 部署到 GitHub Pages

1. 打开仓库 **Settings → Pages**
2. **Build and deployment → Source** 选 `Deploy from a branch`
3. **Branch** 选 `main`，目录选 `/ (root)`，点 **Save**

大约 1 分钟后 https://wang-stares.github.io/mute-personality/ 即可访问，之后每次 push 都会自动更新。

> 也可以把 Source 改成 `GitHub Actions`，再在 Actions 页手动运行 `Deploy to GitHub Pages (manual)`。

## 说清楚

这不是心理测评。没有量表、没有常模、没有专家背书，结果不构成任何诊断。
它只是一面镜子，加一句替你说出口的话。

如果你最近真的很难——持续低落、失眠、对什么都提不起兴趣超过两周，
请去找专业帮助。标签是点缀，不是答案。

## License

MIT
