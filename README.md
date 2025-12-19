# 🔍 Domain WHOIS Bookmarklet

一键提取网页中所有域名并查询 WHOIS 信息的书签工具。

![Demo](https://img.shields.io/badge/bookmarklet-domain%20whois-blue)

## ✨ 功能特点

- 🚀 **快速提取** - 自动从链接、图片、文本中提取所有域名
- 📊 **WHOIS 查询** - 显示注册日期、注册商、名称服务器等信息
- 🎨 **美观界面** - 现代化的可展开详情界面，带 favicon 图标
- 🔒 **隐私优先** - 完全在浏览器中运行，不发送数据到第三方服务器
- 🌐 **多 API 支持** - 使用 RDAP API，备用 DomainsDB API
- 📱 **响应式设计** - 适配桌面和移动设备

## 📦 文件说明

- `domain-whois.js` - 完整的 bookmarklet 源代码（可读版本）
- `bookmarklet-inline.txt` - 压缩的内联版本（直接使用）
- `index.html` - 安装指南页面

## 🚀 快速开始

### 方法一：内联版本（推荐）

1. 打开 `bookmarklet-inline.txt` 文件
2. 复制全部内容
3. 在浏览器中创建新书签
4. 将复制的内容粘贴到书签的 URL 字段
5. 命名为 "Domain WHOIS" 或任意你喜欢的名字

### 方法二：托管版本

如果你想使用更新方便的托管版本：

1. 将 `domain-whois.js` 上传到 GitHub Pages、Cloudflare Pages 等
2. 创建书签，URL 为：

```javascript
javascript:(function(){const s=document.createElement('script');s.src='https://your-domain.com/domain-whois.js';document.body.appendChild(s);})();
```

3. 替换 `https://your-domain.com/domain-whois.js` 为你的实际 URL

## 📖 使用方法

1. 访问任何包含域名链接的网页
2. 点击书签栏中的 "Domain WHOIS" 书签
3. 查看弹出的域名列表
4. 点击任意域名查看详细的 WHOIS 信息

## 🎯 使用场景

- 批量检查网站链接的域名注册信息
- 快速了解页面中所有域名的年龄
- 研究竞争对手的域名策略
- 检查可疑链接的域名注册时间
- 收集域名注册商信息

## 🔧 技术实现

### API 使用

1. **主要 API**: RDAP (Registration Data Access Protocol)
   - 免费、标准化的域名查询协议
   - URL: `https://rdap.org/domain/{domain}`
   - 返回 JSON 格式的域名注册信息

2. **备用 API**: DomainsDB
   - URL: `https://api.domainsdb.info/v1/domains/search`
   - 用于 RDAP 查询失败时的备用方案

### 提取逻辑

```javascript
// 从链接提取
document.querySelectorAll('a[href]')

// 从图片提取
document.querySelectorAll('img[src]')

// 从文本提取
document.body.innerText
```

### 显示信息

- 域名
- 注册日期（包括年份和天数）
- 更新日期
- 过期日期
- 状态
- 名称服务器
- 注册商信息

## 🎨 界面截图

界面展示了：
- 序号
- Favicon 图标
- 域名
- 注册日期（年.月）和天数
- 可展开的详细 WHOIS 信息

## 🔒 隐私说明

- 所有代码在本地浏览器中运行
- WHOIS 查询直接发送到公开的 RDAP/DomainsDB API
- 不收集、存储或传输任何用户数据
- 不使用任何跟踪或分析工具

## ⚙️ 自定义

如果你想修改 bookmarklet，编辑 `domain-whois.js` 文件：

```javascript
// 修改样式
#domain-whois-modal { ... }

// 更改 API
const response = await fetch(`https://your-api.com/...`);

// 添加更多提取逻辑
document.querySelectorAll('your-selector').forEach(...);
```

然后重新压缩代码（可以使用在线工具如 jscompress.com）。

## 🛠️ 开发

```bash
# 克隆仓库
git clone https://github.com/yourusername/bookmarklet.git

# 在浏览器中打开测试页面
open index.html

# 修改源代码
vim domain-whois.js

# 测试
# 在浏览器中加载修改后的脚本
```

## 📝 注意事项

1. **API 限制**: RDAP API 可能有速率限制，大量查询可能失败
2. **浏览器兼容**: 支持所有现代浏览器（Chrome、Firefox、Safari、Edge）
3. **CORS 问题**: 某些网站可能阻止跨域请求
4. **域名格式**: 只识别标准格式的域名（如 example.com）

## 🤝 贡献

欢迎提交 Issue 和 Pull Request！

## 📄 许可证

MIT License

## 🙏 致谢

- RDAP Protocol
- DomainsDB API
- Google Favicon Service

## 📮 联系方式

如有问题或建议，请提交 Issue。

---

**Enjoy using Domain WHOIS Bookmarklet! 🎉**

