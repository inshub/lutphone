# LUTphone

LUTphone 是一个面向 iPhone 视频创作者的 LUT 滤镜包展示与购买站点，主打 Apple Log、Rec.709 与经典胶片色彩风格。

网站以静态页面形式运行，用户可以浏览 LUT 套餐、查看风格预览、了解使用方式，并在购买后通过卡密解锁下载入口。

## 核心功能

- 展示 LUTphone 完整包与分类 LUT 套餐
- 支持 Apple Log 基础还原、Fujifilm 胶片模拟、经典胶片库存、日系电影色等多种风格
- 提供前后对比、滤镜图库、使用步骤和常见问题说明
- 支持用户购买后输入卡密解锁下载页
- 下载页按套餐展示文件名称、大小和下载入口
- 适配桌面端与移动端浏览

## 适用场景

- iPhone 15 Pro 及以上机型拍摄的 Apple Log 视频调色
- iPhone 16 系列 ProRAW 照片风格化处理
- DaVinci Resolve、Premiere Pro、Final Cut Pro、LumaFusion 等软件导入 `.cube` LUT 使用
- 短视频、旅拍、Vlog、商业样片和个人作品集调色

## 页面组成

- 首页：品牌介绍、套餐展示、滤镜风格预览、购买入口
- 解锁弹窗：输入卡密并验证
- 下载页：展示已解锁的 LUT 包与下载链接
- FAQ：说明兼容格式、使用方式、退款规则和授权边界

## 技术特点

- React + Vite 构建
- 静态站点部署，适合 GitHub Pages
- 浏览器本地完成卡密解锁
- 响应式界面，兼容手机和桌面浏览
