# 📖 如何使用 Domain WHOIS Bookmarklet

## 🚀 快速安装（3步完成）

### 第一步：显示书签栏

不同浏览器的快捷键：
- **Chrome / Edge / Brave**: 按 `Ctrl + Shift + B`
- **Firefox**: 按 `Ctrl + Shift + B`
- **Safari**: 按 `Cmd + Shift + B`

### 第二步：安装书签

#### 方法A：拖拽安装（推荐⭐）

1. 打开 `install.html` 文件（双击打开）
2. **拖动** 页面上的蓝色按钮 "📊 Domain WHOIS" 到浏览器书签栏
3. 完成！

#### 方法B：手动创建

1. 在书签栏空白处**右键** → 选择"**添加网页**"（或"**新建书签**"）

2. 填写书签信息：
   - **名称**: `Domain WHOIS`
   - **网址/URL**: 从下面复制代码

3. **从哪里复制代码？**
   - 打开 `domain-whois.js` 文件
   - 全选并复制所有代码
   - 在网址栏粘贴时，浏览器会自动处理成一行

   **或者**使用更简单的外部加载方式：
   ```javascript
   javascript:(function(){const s=document.createElement('script');s.src='file:///e:/github/bookmarklet/domain-whois.js';document.body.appendChild(s);})();
   ```

### 第三步：使用书签

1. 打开任意包含域名链接的网页（或打开 `test.html` 测试）
2. 点击书签栏中的 "Domain WHOIS" 书签
3. 查看弹出的域名列表！

---

## 🎨 界面说明

新界面采用**表格布局**，类似你的截图：

| 列名 | 说明 |
|------|------|
| ▶ | 展开/收起按钮 |
| ☑️ | 复选框（可选中域名） |
| 序号 | 域名编号 |
| 图标 | 网站 Favicon |
| **域名** | 可点击的域名链接 |
| **日期** | 注册日期（年.月）格式 |
| **分类** | 自动识别的网站类型 |
| 天数 | 域名年龄 |

### 特色功能

✅ **点击展开** - 点击 ▶ 图标展开详细 WHOIS 信息  
✅ **日期显示** - 绿色高亮的注册日期  
✅ **分类标签** - 带 emoji 图标的网站分类  
✅ **域名年龄** - 显示域名注册天数  
✅ **详细信息** - 注册商、名称服务器、状态等

---

## 🧪 测试

### 本地测试

1. 打开 `test.html` 文件
2. 点击页面上的 "🚀 快速测试" 按钮
   - 或使用快捷键 `Ctrl + D`
3. 查看提取到的 30+ 个域名

### 在线测试

访问任意网站后点击书签，例如：
- 新闻网站（提取新闻链接）
- GitHub 项目页面（提取依赖域名）
- 购物网站（提取品牌域名）

---

## 🎯 显示的信息

### 主列表显示

- 📊 **序号** - 域名编号
- 🎨 **Favicon** - 网站图标
- 🌐 **域名名称** - 可点击访问
- 📅 **(年.月)** - 注册日期，绿色高亮
- 🏷️ **分类** - 自动识别类型：
  - 🔍 搜索引擎
  - 📺 视频流媒体
  - 👥 社交媒体
  - 🛒 电商平台
  - 💻 开发平台
  - ☁️ 云服务
  - 🔞 成人内容
  - 🌐 其他网站

### 展开详情显示

点击行首的 ▶ 图标查看：

- 🌐 **Domain Name** - 完整域名
- 📊 **Status** - 域名状态
- 📅 **Registration** - 注册日期
- 🔄 **Last Changed** - 最后更新
- ⏰ **Expiration** - 过期日期
- 🖥️ **Nameservers** - DNS 服务器
- 🏢 **Registrar** - 注册商
- 👤 **Registrant** - 注册人（如果公开）

---

## 🔧 自定义分类

想添加更多分类？编辑 `domain-whois.js` 中的 `getDomainCategory` 函数：

```javascript
function getDomainCategory(domain) {
    const categories = {
        'yourdomain.com': { icon: '🎨', text: 'Your Category' },
        // 添加更多...
    };
    // ...
}
```

---

## ❓ 常见问题

### Q: 为什么有些域名没有日期？

A: 可能原因：
1. RDAP API 查询失败
2. 域名未注册或隐私保护
3. API 速率限制

### Q: 能提取多少个域名？

A: 没有限制，自动提取页面中所有域名（从链接、图片、文本）

### Q: 书签在哪些浏览器可用？

A: 所有现代浏览器：
- ✅ Chrome
- ✅ Edge
- ✅ Firefox
- ✅ Safari
- ✅ Brave
- ✅ Opera

### Q: 数据从哪里来？

A: 使用免费的公开 API：
1. **RDAP API** - https://rdap.org （主要）
2. **DomainsDB** - https://api.domainsdb.info （备用）

### Q: 是否安全/隐私？

A: ✅ 完全安全：
- 代码在浏览器本地运行
- 不收集任何个人数据
- 只查询公开的 WHOIS 信息
- 开源，代码可审查

---

## 📱 浏览器特定说明

### Chrome / Edge / Brave

1. 按 `Ctrl + Shift + B` 显示书签栏
2. 右键书签栏 → "添加网页"
3. 名称：`Domain WHOIS`
4. 网址：粘贴代码

### Firefox

1. 按 `Ctrl + Shift + B` 显示书签工具栏
2. 右键工具栏 → "新建书签"
3. 名称：`Domain WHOIS`
4. 位置：书签工具栏
5. 网址：粘贴代码

### Safari (Mac)

1. 按 `Cmd + Shift + B` 显示收藏夹栏
2. 书签菜单 → "添加书签"
3. 先添加任意页面为书签
4. 右键该书签 → "编辑地址"
5. 替换为 bookmarklet 代码

---

## 🎉 开始使用

1. ✅ 打开 `install.html`
2. ✅ 拖动按钮到书签栏
3. ✅ 打开 `test.html` 测试
4. ✅ 在任意网页使用

**就是这么简单！** 🚀

