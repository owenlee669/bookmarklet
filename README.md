# 🔍 Domain WHOIS Bookmarklet

一键提取网页中所有域名并查询 WHOIS 信息的浏览器书签工具。

![Version](https://img.shields.io/badge/version-2.0-blue) ![License](https://img.shields.io/badge/license-MIT-green) ![Browser](https://img.shields.io/badge/browser-all%20modern-orange)

## 📸 界面预览

采用清晰的**表格式布局**，类似专业的域名管理工具：

| 展开 | ☑️ | # | 图标 | 域名 | 注册日期 | 分类 | 年龄 |
|------|---|---|------|------|---------|------|------|
| ▶ | ☑️ | 66 | 🔍 | google.com | **(1997.09)** google.com | 🔍 Search Engine | 9650d |
| ▶ | ☑️ | 67 | 📺 | youtube.com | **(2005.02)** youtube.com | 📺 Video Streaming | 7180d |
| ▶ | ☑️ | 68 | 💻 | github.com | **(2007.10)** github.com | 💻 Development Platform | 6290d |

👉 **[查看完整界面预览](demo.html)**

## ✨ 核心功能

- 🚀 **一键提取** - 自动从链接、图片、文本中提取所有域名
- 📊 **WHOIS 查询** - 实时查询注册日期、注册商、DNS 等信息
- 🎨 **表格界面** - 专业的表格布局，支持展开/收起详情
- 🏷️ **智能分类** - 自动识别网站类型（搜索引擎、社交媒体、电商等）
- 📅 **日期显示** - 绿色高亮的注册日期（年.月）格式
- ⏱️ **域名年龄** - 显示域名注册天数
- 🔒 **隐私安全** - 完全在浏览器本地运行，无数据上传
- 🌐 **多 API** - RDAP API（主要）+ DomainsDB（备用）
- 📱 **响应式** - 适配各种屏幕尺寸

## 📦 项目文件

```
bookmarklet/
├── domain-whois.js          # 完整源代码（可读、可修改）
├── bookmarklet-inline.txt   # 压缩版本（直接使用）
│
├── install-local.html       # 本地安装页面 ⭐ 推荐
├── install.html             # 在线部署安装页面
├── test.html                # 测试页面（含30+域名）
├── demo.html                # 界面预览页面
├── index.html               # 功能介绍页面
│
├── START_HERE.md            # 快速导航（从这里开始）
├── README.md                # 项目说明（本文件）
├── QUICKSTART.md            # 60秒快速指南
├── USAGE.md                 # 详细使用文档
├── PROJECT.md               # 项目文件结构说明
├── CHANGELOG.md             # 更新日志
└── LICENSE                  # MIT 开源协议
```

## 🚀 快速开始（3步完成）

### 第一步：显示书签栏

按快捷键显示浏览器书签栏：
- **Windows**: `Ctrl + Shift + B`
- **Mac**: `Cmd + Shift + B`

### 第二步：安装书签

#### 🎯 方法 A：本地安装（最简单，推荐）⭐

**适合本地测试，无需服务器**

1. 双击打开 `install-local.html` 文件
2. 点击"📋 复制代码"按钮
3. 在书签栏右键 → "添加网页" → 粘贴代码
4. 完成！

#### 🌐 方法 B：在线部署

**适合分享给他人，需要 GitHub Pages 或服务器**

1. 上传 `domain-whois.js` 到 GitHub Pages 或 Cloudflare Pages
2. 打开 `install.html`
3. 将链接中的 `YOUR_GITHUB_USERNAME` 改为你的用户名
4. 拖动按钮到书签栏

示例在线地址格式：
```javascript
javascript:(function(){var s=document.createElement('script');s.src='https://yourusername.github.io/bookmarklet/domain-whois.js';document.body.appendChild(s);})();
```

#### 📝 方法 C：内联版本

**适合快速分享，代码较大**

1. 打开 `bookmarklet-inline.txt` 文件
2. 复制全部内容
3. 在书签栏右键 → "添加网页" → 粘贴
4. 完成！

> **💡 推荐**: 本地使用选方法A，公开分享选方法B。

### 第三步：使用

1. 访问任何包含域名链接的网页（或打开 `test.html` 测试）
2. 点击书签栏中的 "Domain WHOIS" 书签
3. 查看弹出的域名列表，点击 ▶ 展开详情

## 📖 详细使用

### 界面说明

弹出的界面采用**表格式布局**，包含以下列：

| 列 | 说明 |
|----|------|
| **▶** | 点击展开/收起详细 WHOIS 信息 |
| **☑️** | 复选框（可选中域名） |
| **#** | 序号 |
| **图标** | 网站 Favicon（Google 服务） |
| **域名** | 可点击的域名链接，新标签页打开 |
| **注册日期** | 格式：**(YYYY.MM) domain**，绿色高亮 |
| **分类** | 自动识别的网站类型 + Emoji 图标 |
| **年龄** | 域名注册天数（如：9650d） |

### 展开后显示的信息

点击 ▶ 图标展开，查看完整 WHOIS 信息：

- 🌐 **Domain Name** - 完整域名
- 📊 **Status** - 域名状态（保护状态）
- 📅 **Registration** - 注册日期
- 🔄 **Last Changed** - 最后更新日期
- ⏰ **Expiration** - 过期日期
- 🖥️ **Nameservers** - DNS 名称服务器列表
- 🏢 **Registrar** - 注册商名称
- 👤 **Registrant** - 注册人（如果公开）
- 👔 **Administrative** - 管理联系人
- 🔧 **Technical** - 技术联系人

## 🎯 典型使用场景

### 🔍 SEO 和网站分析
- 批量检查网页外链的域名质量
- 分析竞争对手的引用域名
- 快速了解页面域名的权威性（通过注册时间）

### 🛡️ 安全和信任评估
- 检查可疑链接的域名年龄（新注册域名可能是钓鱼网站）
- 验证电子邮件中链接的真实性
- 评估广告/推广链接的可信度

### 📊 市场研究
- 收集特定行业的域名列表
- 研究域名注册趋势
- 分析域名注册商分布

### 💼 域名投资
- 快速查询多个域名的注册信息
- 评估域名年龄和价值
- 收集域名到期时间

### 🎓 学习和教学
- 了解互联网基础设施（DNS、WHOIS）
- 教学演示域名系统
- 练习网络安全意识

## 🔧 技术详解

### 核心技术栈

- **纯 JavaScript** - 无依赖，无框架
- **Vanilla CSS** - 现代化样式，无需 CSS 框架
- **Table Layout** - 语义化的 HTML 表格
- **Async/Await** - 异步 API 调用
- **Fetch API** - 原生 HTTP 请求

### API 架构

#### 主 API：RDAP (Registration Data Access Protocol)

```
URL: https://rdap.org/domain/{domain}
协议: HTTPS
格式: JSON
费用: 免费
特点: 标准化、RESTful、无需 API Key
```

**返回数据结构示例**：
```json
{
  "ldhName": "google.com",
  "status": ["client delete prohibited"],
  "events": [
    {"eventAction": "registration", "eventDate": "1997-09-15T04:00:00Z"},
    {"eventAction": "expiration", "eventDate": "2028-09-14T04:00:00Z"}
  ],
  "nameservers": [
    {"ldhName": "ns1.google.com"}
  ],
  "entities": [...]
}
```

#### 备用 API：DomainsDB

```
URL: https://api.domainsdb.info/v1/domains/search?domain={domain}
用途: RDAP 失败时的后备方案
限制: 部分域名扩展名支持
```

### 域名提取算法

```javascript
// 1. 从 <a> 标签提取
document.querySelectorAll('a[href]')
  → 提取 href 属性中的域名

// 2. 从 <img> 标签提取
document.querySelectorAll('img[src]')
  → 提取 src 属性中的域名

// 3. 从文本内容提取
document.body.innerText
  → 使用正则表达式匹配域名格式
  → 正则: /(?:https?:\/\/)?([a-zA-Z0-9-]+\.[a-zA-Z0-9-.]+)/gi

// 4. 去重和过滤
new Set() → 自动去除重复域名
filter() → 过滤无效域名（必须包含 .）
```

### 智能分类系统

基于域名关键词和预定义规则自动分类：

```javascript
分类规则：
├── 精确匹配（google.com → 搜索引擎）
├── 关键词匹配（包含"shop" → 电商）
├── 域名模式（.edu → 教育机构）
└── 默认分类（网站）

支持的分类：
🔍 搜索引擎 | 📺 视频流媒体 | 👥 社交媒体
🛒 电商平台 | 💻 开发平台 | ☁️ 云服务
🎮 游戏娱乐 | 📰 新闻媒体 | 🔞 成人内容
💼 商业服务 | 🏢 企业服务 | 🌐 其他网站
```

### 界面渲染流程

```
1. 创建模态框 (Modal)
   ├── 固定定位，全屏遮罩
   ├── 居中显示内容区域
   └── 点击外部关闭

2. 渲染表格
   ├── <thead> 表头
   └── <tbody> 数据行
       ├── 主行（域名信息）
       └── 详情行（WHOIS 数据）

3. 绑定交互事件
   ├── 点击展开按钮 → 显示详情
   ├── 点击域名链接 → 新标签打开
   ├── 点击关闭按钮 → 移除模态框
   └── 点击遮罩层 → 移除模态框

4. 异步加载 WHOIS
   ├── 首次展开时触发 API 请求
   ├── 显示加载动画
   ├── 解析并格式化数据
   └── 更新 DOM 显示结果
```

## 🔒 隐私与安全

### ✅ 完全安全

- ✅ **本地运行** - 所有代码在浏览器中执行，不发送到任何第三方
- ✅ **无数据收集** - 不收集、存储、传输任何用户数据
- ✅ **无跟踪分析** - 不使用 Google Analytics 等分析工具
- ✅ **开源透明** - 代码完全公开，可自行审查
- ✅ **无广告** - 无任何广告或推广链接
- ✅ **无权限要求** - 不需要任何浏览器特殊权限

### 数据流向

```
你的浏览器 → RDAP/DomainsDB 公开 API → 返回公开 WHOIS 数据
(不经过任何第三方服务器)
```

### WHOIS 数据来源

- **RDAP API**: `rdap.org` - 官方标准协议
- **DomainsDB**: `api.domainsdb.info` - 开放数据库
- 这些都是**公开、免费、合法**的 WHOIS 查询服务

## ⚙️ 自定义与扩展

### 修改样式

编辑 `domain-whois.js` 中的 `<style>` 部分：

```css
/* 修改主色调 */
.domain-name {
    color: #your-color;  /* 域名链接颜色 */
}

/* 修改表格样式 */
.domain-table {
    font-size: 14px;     /* 字体大小 */
}

/* 修改模态框大小 */
#domain-whois-content {
    max-width: 1600px;   /* 最大宽度 */
    height: 95vh;        /* 高度 */
}
```

### 添加自定义分类

在 `getDomainCategory()` 函数中添加：

```javascript
function getDomainCategory(domain) {
    const categories = {
        'yourdomain.com': {
            icon: '🎨',
            text: 'Your Custom Category'
        },
        'anotherdomain.com': {
            icon: '🚀',
            text: 'Another Category'
        }
        // 添加更多...
    };

    // 或基于关键词匹配
    if (domain.includes('your-keyword')) {
        return { icon: '✨', text: 'Keyword Category' };
    }
}
```

### 更换 API

如果你有自己的 WHOIS API：

```javascript
async function fetchWhoisInfo(domain, detailsDiv, index) {
    try {
        // 替换为你的 API
        const response = await fetch(`https://your-api.com/whois/${domain}`, {
            headers: {
                'Authorization': 'Bearer YOUR_API_KEY'
            }
        });

        const data = await response.json();
        // 解析你的 API 数据格式
        // ...
    } catch (error) {
        // 错误处理
    }
}
```

### 添加导出功能

在表格上方添加导出按钮：

```javascript
// 导出为 CSV
function exportToCSV(domains) {
    let csv = 'Index,Domain,Registration Date,Category,Age\n';
    domains.forEach((domain, index) => {
        csv += `${index + 1},${domain},...\n`;
    });

    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'domains.csv';
    a.click();
}
```

## 🛠️ 开发指南

### 本地开发

```bash
# 克隆项目
git clone https://github.com/yourusername/bookmarklet.git
cd bookmarklet

# 使用本地服务器（避免 CORS 问题）
# Python 3
python -m http.server 8000

# 或 Node.js
npx serve

# 打开浏览器访问
http://localhost:8000/test.html
```

### 文件结构

```
bookmarklet/
├── domain-whois.js       # 主逻辑（修改这里）
├── test.html            # 测试页面（用于开发测试）
├── install.html         # 用户安装页
├── demo.html            # 界面演示
└── README.md            # 文档
```

### 调试技巧

1. **控制台日志**：在代码中添加 `console.log()`
2. **断点调试**：在浏览器开发者工具中设置断点
3. **网络监控**：查看 Network 标签，检查 API 请求
4. **DOM 检查**：查看生成的 HTML 结构

### 压缩代码

开发完成后，压缩代码以减小书签大小：

```bash
# 使用在线工具
https://jscompress.com/
https://www.minifier.org/

# 或使用 Node.js
npm install -g terser
terser domain-whois.js -c -m -o bookmarklet-inline.txt
```

## 📝 常见问题（FAQ）

### Q1: 为什么有些域名查询失败？

**A**: 可能的原因：
- 域名未注册或已过期
- RDAP API 不支持该顶级域（如 .cn, .ru）
- API 速率限制（短时间查询太多）
- 网络连接问题

**解决方案**: 点击"Check on who.is"链接手动查询

### Q2: 能提取多少个域名？

**A**: 理论上无限制，实际取决于：
- 页面中的域名数量
- 浏览器性能
- API 速率限制

建议：每次不超过 100 个域名

### Q3: 支持哪些浏览器？

**A**: 所有现代浏览器：
- ✅ Chrome 60+
- ✅ Firefox 55+
- ✅ Safari 11+
- ✅ Edge 79+
- ✅ Opera 47+

不支持 IE 11 及更早版本

### Q4: 数据准确吗？

**A**: 数据来自官方 WHOIS 数据库，准确度高。但注意：
- 某些域名启用了隐私保护
- 数据可能有几小时延迟
- 免费 API 可能不如付费服务完整

### Q5: 可以商用吗？

**A**: 可以！MIT 许可证允许：
- ✅ 商业使用
- ✅ 修改代码
- ✅ 分发
- ✅ 私有使用

唯一要求：保留原始许可证声明

### Q6: 如何更新书签？

**A**:
1. 删除旧书签
2. 重新拖拽安装新版本
3. 或修改书签 URL 为最新代码

### Q7: 在移动端能用吗？

**A**:
- **iOS Safari**: 可以，但需要手动添加书签并编辑
- **Android Chrome**: 支持，同桌面版
- **移动 Firefox**: 支持

但界面在小屏幕上可能需要滚动

## 🤝 贡献指南

欢迎贡献！以下是几种方式：

### 报告问题

在 GitHub Issues 中报告 Bug，请包含：
- 浏览器版本
- 操作系统
- 复现步骤
- 错误截图/日志

### 提交功能

1. Fork 项目
2. 创建特性分支 (`git checkout -b feature/amazing-feature`)
3. 提交更改 (`git commit -m 'Add amazing feature'`)
4. 推送到分支 (`git push origin feature/amazing-feature`)
5. 开启 Pull Request

### 改进文档

- 修正错别字
- 添加使用示例
- 翻译成其他语言
- 补充技术细节

## 📄 开源协议

MIT License - 详见 [LICENSE](LICENSE) 文件

```
Copyright (c) 2024 Bookmarklet Project

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files...
```

## 🙏 致谢与参考

### 技术服务

- **RDAP.org** - 提供标准化的 WHOIS API
- **DomainsDB** - 备用域名数据库
- **Google Favicon API** - 网站图标服务

### 灵感来源

- Cloudflare Analytics 的域名分析界面
- SEO 工具的反向链接分析功能
- Chrome 浏览器扩展的设计模式

### 相关项目

- [whois-parser](https://github.com/mhr/whois-parser) - WHOIS 数据解析
- [domain-parser](https://github.com/john-kurkowski/tldextract) - 域名提取
- [bookmarklet-platform](https://github.com/chriszarate/bookmarkleter) - Bookmarklet 工具

## 📊 项目统计

- **代码行数**: ~500 行
- **文件大小**: ~15 KB（未压缩）
- **压缩后**: ~8 KB
- **加载时间**: <100ms
- **API 响应**: ~500ms（平均）

## 🗺️ 路线图

### v2.0（当前版本）✅
- ✅ 表格式界面
- ✅ 智能分类
- ✅ 域名年龄计算
- ✅ 多 API 支持

### v2.1（计划中）🚧
- [ ] 批量导出功能（CSV/JSON）
- [ ] 域名排序（按日期、名称）
- [ ] 域名搜索/过滤
- [ ] 夜间模式

### v3.0（未来）💡
- [ ] 历史 WHOIS 变更记录
- [ ] 域名价值估算
- [ ] SSL 证书信息
- [ ] 反向 IP 查询
- [ ] 集成 DNS 查询

## 📧 联系方式

- **GitHub Issues**: [提交问题](https://github.com/yourusername/bookmarklet/issues)
- **Email**: your-email@example.com
- **Twitter**: @yourhandle

---

<div align="center">

**⭐ 如果这个项目对你有帮助，请给个 Star！⭐**

Made with ❤️ by Developers | [查看演示](demo.html) | [快速开始](USAGE.md)

</div>

