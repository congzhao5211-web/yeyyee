# dawn.CC.FM

一个面向深夜聆听场景的 R&B 音乐网站，聚合 Dark R&B、Neo Soul、Alternative R&B、Lo-fi Soul 等风格，并提供歌曲筛选、歌手试听、情绪电台、收藏与播放控制等交互。

## 在线访问

- GitHub Pages: https://congzhao5211-web.github.io/yeyyee/
- Repository: https://github.com/congzhao5211-web/yeyyee

## 主要功能

- 响应式唱片与深海蓝视觉界面
- R&B 分类筛选与站内搜索
- 歌手卡片及 30 秒试听入口
- 情绪电台、本周热榜、收藏和播放进度交互
- GitHub Pages 静态构建与独立单页构建

## 技术栈

- React 19
- TypeScript
- vinext / Vite
- Tailwind CSS
- Lucide React

## 本地运行

需要 Node.js `>=22.13.0`。

```bash
npm install
npm run dev
```

构建并测试：

```bash
npm run build
npm test
```

生成 GitHub Pages 静态文件：

```bash
npm run pages:build
```

## 项目结构

```text
app/                 页面、组件与样式源码
public/              字体、图片与公开资源
docs/                GitHub Pages 构建产物
scripts/             Pages 与单页构建脚本
standalone/          独立单页版本
tests/               渲染结果测试
index.html           当前线上单文件入口
```

## 音频与图片来源

示例音频和外部素材的来源说明见 [`public/audio/NOTICE.md`](public/audio/NOTICE.md)。站内第三方音乐、艺人名称和封面仅用于作品展示，其权利归各自权利人所有。

## License

本仓库暂未附加开源许可证；未经许可，请勿将完整项目作为自己的作品重新发布。
