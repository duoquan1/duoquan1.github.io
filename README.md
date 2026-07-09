# 星宇电气 MCCB 独立站

基于桌面产品图册 `/Users/a666/Desktop/产品图册.pdf` 制作的中英文双语独立站。

## 文件结构

```
website/
├── index.html          # 独立站首页（单页应用）
├── style.css           # 样式表
├── main.js             # 语言切换、产品渲染、Lightbox、表单
└── assets/
    ├── page_*.png      # 原始产品图册页面（高清）
    └── optimized/        # 优化后的网页用图（JPG，1200px宽）
```

## 核心功能

1. 中英文双语切换（默认中文，适合华裔批发商）
2. 8 款 MCCB 产品系列展示
3. 产品图册页面点击放大（Lightbox）
4. 应用场景（矿山、重工业、农业、光伏、商业、住宅）
5. 南美 10 国市场覆盖与电压适配表
6. 快速询盘表单（跳转邮件客户端）
7. 响应式布局，适配手机/平板/桌面

## 产品列表

| 产品 | 型号 | 特点 |
|------|------|------|
| NF63-CW | 3P · 63A | 无熔丝三相断路器，CE/CCC |
| HIGH CURRENT | 3P · 150A | 大电流高分断 |
| ABE 103b | 3P · 63A | 模块化 100AF，巴西 380V/60Hz |
| ABE 102b | 2P · 100A | 两极，DC 250V Ready |
| EZC100H | 3P · 100A | 旗舰，100kA@220V 高分断 |
| NF100-CS | 3P · 100A | 无熔丝高分断，IEC BS |
| Compact NSX | DIN 导轨 | 紧凑型住宅/商业配电 |
| Compact NSX CAUTION | 安全警示型 | 工业/矿山/高海拔安全合规 |

## 部署方式

### 方式一：本地预览

```bash
cd /Users/a666/.qclaw/workspace/website
python3 -m http.server 8000
# 浏览器打开 http://127.0.0.1:8000
```

### 方式二：静态托管

将 `website` 目录内所有文件上传到任意静态托管平台：
- GitHub Pages
- Cloudflare Pages
- Vercel / Netlify
- 腾讯云 COS / 阿里云 OSS

### 方式三：部署包

`/Users/a666/Desktop/星宇电气MCCB独立站.zip` 可直接解压上传到服务器。

## 联系方式占位

当前网站使用占位联系信息：
- 邮箱：`sales@xingyuelectric.com`
- WhatsApp：`+86 189 0000 0000`
- 工厂地址：`中国浙江省温州市电气产业园区`

**实际使用前请替换为真实信息。**

## 待优化项

- 替换真实公司邮箱、WhatsApp、地址
- 表单后端对接：当前为 `mailto:` 方案，适合小规模；量大建议接入表单服务（如 Formspree、腾讯问卷、自建后端）
- 补充真实产品认证证书（PDF/图片）
- 补充工厂实景照片、产线视频
- 如需 SEO，可在 `<head>` 中添加 Open Graph、结构化数据

## 生成时间

2026-07-08
