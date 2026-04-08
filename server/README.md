# AI_SmartQS 服务器使用说明

## 🚀 快速开始

### 1. 安装依赖

```powershell
cd D:\AI_Product\AI_SmartQS\server
npm install
```

### 2. 启动服务器

```powershell
npm start
```

服务器将在 http://localhost:3000 启动

### 3. 访问应用

在浏览器中打开：http://localhost:3000

---

## 📁 文件结构

```
server/
├── server.js           # 主服务器文件
├── package.json        # 项目配置
├── data/              # 数据存储目录
│   └── questions.json # 问题数据文件
└── uploads/           # 图片上传目录
```

---

## 🔌 API 接口

### 问题管理

| 方法 | 路径 | 说明 |
|------|------|------|
| GET | /api/questions | 获取所有问题 |
| GET | /api/questions/search?q=关键词 | 搜索问题 |
| GET | /api/questions/:id | 获取问题详情 |
| GET | /api/questions/hot | 获取热门问题 |
| POST | /api/questions | 添加新问题 |
| PUT | /api/questions/:id | 更新问题 |
| DELETE | /api/questions/:id | 删除问题 |

### 其他接口

| 方法 | 路径 | 说明 |
|------|------|------|
| GET | /api/categories | 获取问题分类 |
| POST | /api/feedback | 提交反馈 |
| POST | /api/upload | 上传图片 |

---

## 💾 数据存储

所有数据保存在本地文件中：
- **问题数据：** `server/data/questions.json`
- **上传图片：** `server/uploads/`

---

## 🔧 配置说明

### 修改端口

编辑 `server.js` 文件中的 PORT 变量：

```javascript
const PORT = 3000; // 修改为你需要的端口
```

### 修改文件上传限制

编辑 `server.js` 文件中的 multer 配置：

```javascript
limits: { fileSize: 5 * 1024 * 1024 } // 5MB，可修改
```

---

## 📝 开发模式

使用 nodemon 自动重启服务器：

```powershell
npm run dev
```

---

## ⚠️ 注意事项

1. **首次运行** 会自动创建数据目录和示例数据
2. **数据备份** 请定期备份 `data/questions.json` 文件
3. **图片存储** 上传的图片保存在 `uploads/` 目录
4. **端口占用** 如果 3000 端口被占用，请修改端口号

---

## 🐛 常见问题

### Q: 无法启动服务器？
A: 检查 Node.js 是否安装，运行 `node --version`

### Q: 无法访问 API？
A: 检查防火墙设置，确保端口未被占用

### Q: 图片上传失败？
A: 检查 `uploads/` 目录权限，确保可写入

---

## 📞 技术支持

如有问题，请查看服务器日志或联系开发团队。
