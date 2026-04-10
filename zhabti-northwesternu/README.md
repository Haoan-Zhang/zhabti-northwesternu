# zhabti-northwesternu

这是一个可直接部署到 **GitHub + Vercel** 的简易问卷自动分析网页。

## 你需要做什么

### 方式 1：直接上传到 GitHub（最适合你现在）
1. 下载这个项目压缩包并解压。
2. 打开你的 GitHub 仓库：`zhabti-northwesternu`
3. 选择 **uploading an existing file**
4. 把整个项目文件拖进去上传
5. 上传完成后点击 **Commit changes**

### 方式 2：本地 git push
```bash
npm install
npm run dev
```

## Vercel 部署
1. 打开 Vercel
2. 点击 **Import Project**
3. 选择 GitHub 上的 `zhabti-northwesternu`
4. 直接点 **Deploy**

## 后续你最常改的地方

### 1. 修改题目
文件：`src/app/page.tsx`

看这里：
```ts
const questions = [ ... ]
```

### 2. 修改结果分析逻辑
文件：`src/app/page.tsx`

看这里：
```ts
function getResult(score: number)
```

### 3. 修改网页标题和描述
文件：`src/app/layout.tsx`

### 4. 修改网页样式
文件：`src/app/globals.css`

## 本项目特点
- 纯前端问卷网页
- 无需数据库
- 可直接部署到 Vercel
- 支持自动计算总分
- 支持显示分析结果
- 适合先做第一版
