<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://github.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6" />
</div>

# Run and deploy your AI Studio app

This contains everything you need to run your app locally.

View your app in AI Studio: https://ai.studio/apps/drive/1t8kw7PYRf5ptzNH07w5L5bqQsO-HsK7P

## Run Locally

**Prerequisites:**  Node.js


1. Install dependencies:
   `npm install`
2. Set the `GEMINI_API_KEY` in [.env.local](.env.local) to your Gemini API key
3. Run the app:
   `npm run dev`

## HarmonyOS 打包

现在仓库已经转换为鸿蒙 Stage 工程，使用内置 Web 组件加载现有的前端页面，功能保持不变。

1. 生成 Web 资源并同步到鸿蒙工程：
   `npm run build:harmony`
2. 使用 DevEco Studio 打开当前仓库，选择 `entry` 模块作为调试目标即可在模拟器或设备上运行。

> 提示：鸿蒙的 rawfile Web 资源是构建产物，已从仓库中忽略。创建 PR 前请先执行 `npm run build:harmony`，以便在本地调试或打包时生成所需文件。
