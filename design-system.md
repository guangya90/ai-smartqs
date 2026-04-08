# 冷链快递智能问答系统 - 设计系统

## 项目概述

**项目名称：** 冷链快递智能问答助手
**产品类型：** Tool - 企业内部知识库问答系统
**目标用户：** 冷链快递一线员工
**核心价值：** 快速解决重复性问题，减轻总部运营压力

---

## 设计系统

### 【产品模式】

**Pattern:** Tool - Knowledge Base Q&A System

**用户画像：**
- 一线快递员、仓库管理员
- 工作场景：移动端为主，快速查询
- 痛点：重复性问题多，等待人工回复慢
- 期望：即时获得准确答案

**核心流程：**
1. 输入问题关键词
2. 系统模糊匹配推荐相关问题
3. 用户选择具体问题
4. 展示详细解答
5. 反馈是否解决

---

### 【视觉风格】

**Style:** Minimalism + Professional

**设计原则：**
- ✅ 清晰的信息层级
- ✅ 高效的交互流程
- ✅ 专业的视觉呈现
- ✅ 移动端优先
- ❌ 避免装饰性元素
- ❌ 避免复杂动画

**视觉特征：**
- 干净的白色背景
- 清晰的卡片分隔
- 蓝色主色调（专业、信任）
- 圆角设计（友好、现代）
- 适度的阴影和边框

---

### 【色彩系统】

**Primary Colors:**
```css
--primary-500: #3B82F6;  /* Blue 500 - 主色调 */
--primary-600: #2563EB;  /* Blue 600 - 悬停状态 */
--primary-100: #DBEAFE;  /* Blue 100 - 浅色背景 */
--primary-50: #EFF6FF;   /* Blue 50 - 超浅背景 */
```

**Secondary Colors:**
```css
--secondary-500: #6366F1; /* Indigo 500 - 强调色 */
--secondary-100: #E0E7FF; /* Indigo 100 - 浅色背景 */
```

**Neutral Colors:**
```css
--gray-900: #111827;  /* 标题文本 */
--gray-700: #374151;  /* 正文文本 */
--gray-500: #6B7280;  /* 次要文本 */
--gray-300: #D1D5DB;  /* 边框 */
--gray-100: #F3F4F6;  /* 背景色 */
--gray-50: #F9FAFB;   /* 超浅背景 */
--white: #FFFFFF;     /* 卡片背景 */
```

**Semantic Colors:**
```css
--success-500: #10B981;  /* 成功状态 */
--success-100: #D1FAE5;  /* 成功背景 */
--warning-500: #F59E0B;  /* 警告状态 */
--warning-100: #FEF3C7;  /* 警告背景 */
--error-500: #EF4444;    /* 错误状态 */
--error-100: #FEE2E2;    /* 错误背景 */
```

**使用规则：**
- 主按钮：primary-500 背景，白色文字
- 次要按钮：gray-100 背景，gray-700 文字
- 链接：primary-500，悬停 primary-600
- 成功提示：success-500 图标 + success-100 背景
- 错误提示：error-500 图标 + error-100 背景

---

### 【字体系统】

**Font Family:**
```css
/* 中文优先 */
font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", 
             "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei",
             "Helvetica Neue", Helvetica, Arial, sans-serif;
```

**Font Scale:**
```css
/* 标题 */
--text-h1: 32px;    /* 页面主标题 */
--text-h2: 24px;    /* 区块标题 */
--text-h3: 20px;    /* 卡片标题 */
--text-h4: 18px;    /* 小标题 */

/* 正文 */
--text-body: 16px;  /* 正文内容 */
--text-sm: 14px;    /* 辅助文字 */
--text-xs: 12px;    /* 标签、提示 */

/* 行高 */
--leading-tight: 1.25;   /* 标题 */
--leading-normal: 1.5;   /* 正文 */
--leading-relaxed: 1.75; /* 长文本 */
```

**Font Weight:**
```css
--font-normal: 400;   /* 正文 */
--font-medium: 500;   /* 强调 */
--font-semibold: 600; /* 小标题 */
--font-bold: 700;     /* 大标题 */
```

---

### 【间距系统】

**Spacing Scale (8px 基础):**
```css
--space-1: 4px;   /* 紧凑间距 */
--space-2: 8px;   /* 元素内间距 */
--space-3: 12px;  /* 小组件间距 */
--space-4: 16px;  /* 标准间距 */
--space-5: 20px;  /* 中等间距 */
--space-6: 24px;  /* 区块间距 */
--space-8: 32px;  /* 大区块间距 */
--space-10: 40px; /* 页面边距 */
--space-12: 48px; /* 大标题间距 */
```

---

### 【组件系统】

#### 1. 搜索框组件

**设计规格：**
```css
.search-input {
  width: 100%;
  height: 48px;           /* 最小触摸目标 */
  padding: 0 16px;
  font-size: 16px;
  border: 2px solid #D1D5DB;
  border-radius: 12px;
  background: #FFFFFF;
  transition: all 0.2s ease;
}

.search-input:focus {
  border-color: #3B82F6;
  box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
  outline: none;
}

.search-input::placeholder {
  color: #9CA3AF;
}
```

**交互状态：**
- 默认：灰色边框
- 聚焦：蓝色边框 + 浅蓝色阴影
- 输入中：显示清除按钮
- 加载中：显示加载动画

---

#### 2. 问题推荐卡片

**设计规格：**
```css
.question-card {
  padding: 16px;
  background: #FFFFFF;
  border: 1px solid #E5E7EB;
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.15s ease;
}

.question-card:hover {
  border-color: #3B82F6;
  background: #EFF6FF;
  transform: translateY(-2px);
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
}

.question-card:active {
  transform: translateY(0);
}
```

**内容结构：**
```
┌─────────────────────────────────────┐
│ 📦 问题标题                          │
│ 问题简短描述...                      │
│                                     │
│ 🏷️ 标签1  🏷️ 标签2  📊 查询次数: 128 │
└─────────────────────────────────────┘
```

---

#### 3. 答案展示区域

**设计规格：**
```css
.answer-container {
  padding: 24px;
  background: #FFFFFF;
  border-radius: 12px;
  border: 1px solid #E5E7EB;
}

.answer-header {
  display: flex;
  align-items: center;
  gap: 12px;
  padding-bottom: 16px;
  border-bottom: 1px solid #E5E7EB;
  margin-bottom: 16px;
}

.answer-content {
  font-size: 16px;
  line-height: 1.75;
  color: #374151;
}

.answer-content h4 {
  font-size: 18px;
  font-weight: 600;
  color: #111827;
  margin-top: 16px;
  margin-bottom: 8px;
}

.answer-content ul {
  margin-left: 24px;
  margin-top: 8px;
}

.answer-content li {
  margin-bottom: 4px;
}
```

---

#### 4. 按钮组件

**Primary Button:**
```css
.btn-primary {
  height: 44px;           /* 最小触摸目标 */
  padding: 0 24px;
  font-size: 16px;
  font-weight: 500;
  color: #FFFFFF;
  background: #3B82F6;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.15s ease;
}

.btn-primary:hover {
  background: #2563EB;
}

.btn-primary:active {
  background: #1D4ED8;
  transform: scale(0.98);
}

.btn-primary:disabled {
  background: #9CA3AF;
  cursor: not-allowed;
}
```

**Secondary Button:**
```css
.btn-secondary {
  height: 44px;
  padding: 0 24px;
  font-size: 16px;
  font-weight: 500;
  color: #374151;
  background: #F3F4F6;
  border: 1px solid #D1D5DB;
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.15s ease;
}

.btn-secondary:hover {
  background: #E5E7EB;
  border-color: #9CA3AF;
}
```

---

### 【布局系统】

#### 页面结构

```
┌─────────────────────────────────────────────┐
│  Header (Logo + 导航)                       │
├─────────────────────────────────────────────┤
│                                             │
│  Hero Section                               │
│  - 标题                                     │
│  - 搜索框                                   │
│  - 热门问题                                 │
│                                             │
├─────────────────────────────────────────────┤
│                                             │
│  Main Content                               │
│  - 问题推荐列表                             │
│  - 答案展示区域                             │
│                                             │
├─────────────────────────────────────────────┤
│                                             │
│  Footer                                     │
│  - 联系方式                                 │
│  - 反馈入口                                 │
│                                             │
└─────────────────────────────────────────────┘
```

#### 响应式断点

```css
/* Mobile First */
.container {
  width: 100%;
  padding: 0 16px;
  max-width: 100%;
}

/* Tablet (≥768px) */
@media (min-width: 768px) {
  .container {
    max-width: 768px;
    margin: 0 auto;
    padding: 0 24px;
  }
}

/* Desktop (≥1024px) */
@media (min-width: 1024px) {
  .container {
    max-width: 1024px;
    padding: 0 32px;
  }
}

/* Large Desktop (≥1440px) */
@media (min-width: 1440px) {
  .container {
    max-width: 1200px;
  }
}
```

---

### 【动画系统】

**Transition Timing:**
```css
--duration-fast: 150ms;    /* 微交互 */
--duration-normal: 200ms;  /* 标准过渡 */
--duration-slow: 300ms;    /* 复杂动画 */

--ease-out: cubic-bezier(0.4, 0, 0.2, 1);
--ease-in: cubic-bezier(0.4, 0, 1, 1);
--ease-in-out: cubic-bezier(0.4, 0, 0.2, 1);
```

**常用动画：**
```css
/* 淡入淡出 */
.fade-enter {
  opacity: 0;
  transform: translateY(10px);
}

.fade-enter-active {
  opacity: 1;
  transform: translateY(0);
  transition: all 200ms ease-out;
}

/* 卡片悬停 */
.card-hover {
  transition: all 150ms ease-out;
}

.card-hover:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
}

/* 按钮点击 */
.btn-press:active {
  transform: scale(0.98);
}
```

---

### 【图标系统】

**图标库：** Lucide React (推荐)

**常用图标：**
```javascript
import { 
  Search,       // 搜索
  MessageCircle, // 消息
  HelpCircle,   // 帮助
  ChevronRight, // 箭头
  Check,        // 完成
  X,            // 关闭
  ThumbsUp,     // 有帮助
  ThumbsDown,   // 无帮助
  Clock,        // 时间
  Tag,          // 标签
  TrendingUp,   // 热门
} from 'lucide-react';
```

**图标规格：**
```css
--icon-sm: 16px;  /* 小图标 */
--icon-md: 20px;  /* 标准图标 */
--icon-lg: 24px;  /* 大图标 */
--icon-xl: 32px;  /* 装饰图标 */
```

---

### 【可访问性】

#### 对比度要求
- ✅ 正文文本：至少 4.5:1
- ✅ 大文本（≥18px）：至少 3:1
- ✅ 图标：至少 3:1

#### 键盘导航
- ✅ Tab 顺序符合视觉顺序
- ✅ 所有交互元素可聚焦
- ✅ 聚焦状态清晰可见
- ✅ 支持 Enter/Space 激活

#### ARIA 标签
```html
<!-- 搜索框 -->
<input 
  type="text" 
  role="searchbox"
  aria-label="搜索问题"
  placeholder="输入问题关键词..."
/>

<!-- 问题列表 -->
<ul role="listbox" aria-label="相关问题">
  <li role="option">问题1</li>
  <li role="option">问题2</li>
</ul>

<!-- 答案区域 -->
<div role="region" aria-label="答案详情">
  <!-- 答案内容 -->
</div>
```

---

### 【反模式（避免）】

❌ **视觉层面：**
- 不要使用 emoji 作为图标
- 不要使用低对比度颜色（< 4.5:1）
- 不要使用纯装饰性动画
- 不要混用多种风格

❌ **交互层面：**
- 不要使用 0ms 瞬间过渡
- 不要依赖 hover 作为唯一交互方式
- 不要隐藏重要信息在折叠区域
- 不要使用过小的触摸目标（< 44px）

❌ **布局层面：**
- 不要在移动端使用横向滚动
- 不要使用固定像素宽度容器
- 不要禁用页面缩放
- 不要忽略安全区域

---

## 页面设计方案

### 页面 1: 首页（搜索页）

**布局结构：**
```
┌─────────────────────────────────────────────┐
│  🚚 冷链快递智能助手              [帮助]    │
├─────────────────────────────────────────────┤
│                                             │
│  ┌─────────────────────────────────────┐   │
│  │  🔍 搜索问题...                      │   │
│  └─────────────────────────────────────┘   │
│                                             │
│  🔥 热门问题                                │
│  ┌─────────────────────────────────────┐   │
│  │ 如何处理温度异常？                   │   │
│  │ 快件延误怎么处理？                   │   │
│  │ 冷链包装标准是什么？                 │   │
│  └─────────────────────────────────────┘   │
│                                             │
│  📂 问题分类                                │
│  ┌──────┐ ┌──────┐ ┌──────┐ ┌──────┐     │
│  │ 运输 │ │ 包装 │ │ 温控 │ │ 客诉 │     │
│  └──────┘ └──────┘ └──────┘ └──────┘     │
│                                             │
└─────────────────────────────────────────────┘
```

---

### 页面 2: 问题列表页

**布局结构：**
```
┌─────────────────────────────────────────────┐
│  ← 返回    搜索结果 (12个相关问题)          │
├─────────────────────────────────────────────┤
│                                             │
│  搜索: "温度异常"                           │
│                                             │
│  ┌─────────────────────────────────────┐   │
│  │ 📦 冷链运输温度异常如何处理？        │   │
│  │ 当发现温度异常时，应立即...         │   │
│  │ 🏷️ 运输  🏷️ 温控  📊 128次         │   │
│  └─────────────────────────────────────┘   │
│                                             │
│  ┌─────────────────────────────────────┐   │
│  │ 📦 温度记录仪数据如何导出？          │   │
│  │ 温度记录仪数据导出步骤...           │   │
│  │ 🏷️ 温控  🏷️ 数据  📊 89次          │   │
│  └─────────────────────────────────────┘   │
│                                             │
│  ┌─────────────────────────────────────┐   │
│  │ 📦 温度报警阈值如何设置？            │   │
│  │ 温度报警阈值设置方法...             │   │
│  │ 🏷️ 温控  🏷️ 设置  📊 67次          │   │
│  └─────────────────────────────────────┘   │
│                                             │
└─────────────────────────────────────────────┘
```

---

### 页面 3: 答案详情页

**布局结构：**
```
┌─────────────────────────────────────────────┐
│  ← 返回    问题详情                         │
├─────────────────────────────────────────────┤
│                                             │
│  📦 冷链运输温度异常如何处理？              │
│  🏷️ 运输  🏷️ 温控  📊 查询 128 次         │
│                                             │
│  ────────────────────────────────────────  │
│                                             │
│  📝 解答：                                  │
│                                             │
│  当发现冷链运输温度异常时，请按以下步骤处理：│
│                                             │
│  1. 立即检查                               │
│     - 确认温度记录仪数据                   │
│     - 检查冷藏设备运行状态                 │
│     - 核实异常时间段                       │
│                                             │
│  2. 应急处理                               │
│     - 开启备用制冷设备                     │
│     - 联系就近站点支援                     │
│     - 记录异常情况                         │
│                                             │
│  3. 上报流程                               │
│     - 填写《温度异常报告表》               │
│     - 上报区域主管                         │
│     - 通知客户说明情况                     │
│                                             │
│  📎 相关文档：                              │
│  - 温度异常处理流程.pdf                    │
│  - 冷链运输操作规范.docx                   │
│                                             │
│  ────────────────────────────────────────  │
│                                             │
│  这个答案有帮助吗？                         │
│  [👍 有帮助]  [👎 没帮助]                  │
│                                             │
└─────────────────────────────────────────────┘
```

---

## 技术实现建议

### 技术栈选择

**前端框架：** React 18 + TypeScript
**UI 库：** Tailwind CSS + Headless UI
**图标库：** Lucide React
**状态管理：** React Query (数据获取) + Zustand (全局状态)
**路由：** React Router v6

### 核心功能模块

```typescript
// 1. 搜索模块
interface SearchState {
  query: string;
  results: Question[];
  isLoading: boolean;
  error: string | null;
}

// 2. 问题模块
interface Question {
  id: string;
  title: string;
  description: string;
  tags: string[];
  viewCount: number;
  createdAt: Date;
}

// 3. 答案模块
interface Answer {
  id: string;
  questionId: string;
  content: string;
  attachments: Attachment[];
  helpful: number;
  notHelpful: number;
}

// 4. 反馈模块
interface Feedback {
  questionId: string;
  answerId: string;
  isHelpful: boolean;
  comment?: string;
  createdAt: Date;
}
```

### API 接口设计

```typescript
// 搜索问题
GET /api/questions/search?q={keyword}&page={page}&limit={limit}

// 获取问题详情
GET /api/questions/{id}

// 获取热门问题
GET /api/questions/hot?limit={limit}

// 获取问题分类
GET /api/categories

// 提交反馈
POST /api/feedback
{
  questionId: string,
  answerId: string,
  isHelpful: boolean,
  comment?: string
}
```

---

## 性能优化建议

### 1. 搜索优化
- ✅ 防抖输入（300ms）
- ✅ 缓存搜索结果
- ✅ 虚拟滚动长列表
- ✅ 懒加载答案详情

### 2. 加载优化
- ✅ 骨架屏加载状态
- ✅ 图片懒加载
- ✅ 代码分割
- ✅ 预加载热门问题

### 3. 交互优化
- ✅ 即时反馈（< 100ms）
- ✅ 乐观更新
- ✅ 离线缓存
- ✅ 错误重试

---

## 测试清单

### 视觉测试
- [ ] 所有文本对比度 ≥ 4.5:1
- [ ] 触摸目标 ≥ 44px
- [ ] 图标清晰无模糊
- [ ] 移动端布局正确

### 交互测试
- [ ] 搜索响应时间 < 300ms
- [ ] 所有按钮有反馈
- [ ] 键盘导航流畅
- [ ] 屏幕阅读器友好

### 功能测试
- [ ] 模糊匹配准确
- [ ] 问题推荐相关
- [ ] 答案展示完整
- [ ] 反馈提交成功

### 兼容性测试
- [ ] iOS Safari
- [ ] Android Chrome
- [ ] 微信内置浏览器
- [ ] 桌面 Chrome/Firefox

---

## 下一步行动

1. **确认设计方案** - 是否需要调整色彩、布局或功能？
2. **开始开发** - 我可以为你生成完整的 React 代码
3. **创建原型** - 我可以生成 HTML 原型页面
4. **补充细节** - 需要更多组件设计或交互细节？

请告诉我你想从哪一步开始！
