const express = require('express');
const cors = require('cors');
const multer = require('multer');
const path = require('path');
const fs = require('fs');

const app = express();
const PORT = 3000;

// 中间件
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, '..')));
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// 配置文件上传
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const uploadDir = path.join(__dirname, 'uploads');
    if (!fs.existsSync(uploadDir)) {
      fs.mkdirSync(uploadDir, { recursive: true });
    }
    cb(null, uploadDir);
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, uniqueSuffix + path.extname(file.originalname));
  }
});

const upload = multer({ 
  storage: storage,
  limits: { fileSize: 5 * 1024 * 1024 }, // 5MB 限制
  fileFilter: (req, file, cb) => {
    const allowedTypes = /jpeg|jpg|png|gif|webp/;
    const extname = allowedTypes.test(path.extname(file.originalname).toLowerCase());
    const mimetype = allowedTypes.test(file.mimetype);
    if (extname && mimetype) {
      return cb(null, true);
    }
    cb(new Error('只支持图片文件！'));
  }
});

// 数据文件路径
const DATA_FILE = path.join(__dirname, 'data', 'questions.json');

// 确保数据目录存在
const dataDir = path.join(__dirname, 'data');
if (!fs.existsSync(dataDir)) {
  fs.mkdirSync(dataDir, { recursive: true });
}

// 初始化数据文件
if (!fs.existsSync(DATA_FILE)) {
  const initialData = [
    {
      id: 1,
      title: '冷链运输温度异常如何处理？',
      category: '运输',
      tags: ['温度', '异常', '处理'],
      answer: <h4>当发现冷链运输温度异常时，请按以下步骤处理：</h4>
      
      <h4>1. 立即检查</h4>
      <ul>
        <li>确认温度记录仪数据</li>
        <li>检查冷藏设备运行状态</li>
        <li>核实异常时间段</li>
      </ul>
      
      <h4>2. 应急处理</h4>
      <ul>
        <li>开启备用制冷设备</li>
        <li>联系就近站点支援</li>
        <li>记录异常情况</li>
      </ul>
      
      <h4>3. 上报流程</h4>
      <ul>
        <li>填写《温度异常报告表》</li>
        <li>上报区域主管</li>
        <li>通知客户说明情况</li>
      </ul>,
      images: [],
      viewCount: 128,
      helpful: 45,
      notHelpful: 3,
      createdAt: new Date().toISOString()
    },
    {
      id: 2,
      title: '快件延误怎么处理？',
      category: '运输',
      tags: ['延误', '处理', '流程'],
      answer: <h4>快件延误处理流程：</h4>
      
      <h4>1. 确认延误原因</h4>
      <ul>
        <li>天气原因（暴雨、大雪等）</li>
        <li>交通管制</li>
        <li>车辆故障</li>
        <li>其他不可抗力</li>
      </ul>
      
      <h4>2. 客户沟通</h4>
      <ul>
        <li>主动联系客户说明情况</li>
        <li>告知预计送达时间</li>
        <li>提供解决方案（退款、补偿等）</li>
      </ul>,
      images: [],
      viewCount: 89,
      helpful: 32,
      notHelpful: 5,
      createdAt: new Date().toISOString()
    },
    {
      id: 3,
      title: '冷链包装标准是什么？',
      category: '包装',
      tags: ['包装', '标准', '规范'],
      answer: <h4>冷链包装标准：</h4>
      
      <h4>1. 包装材料</h4>
      <ul>
        <li>保温箱：EPS/EPP/PU材质</li>
        <li>冰袋/干冰：根据温度要求选择</li>
        <li>温度记录仪：全程监控</li>
      </ul>,
      images: [],
      viewCount: 156,
      helpful: 67,
      notHelpful: 2,
      createdAt: new Date().toISOString()
    }
  ];
  fs.writeFileSync(DATA_FILE, JSON.stringify(initialData, null, 2), 'utf8');
}

// 读取数据
function readQuestions() {
  try {
    const data = fs.readFileSync(DATA_FILE, 'utf8');
    return JSON.parse(data);
  } catch (error) {
    console.error('读取数据失败:', error);
    return [];
  }
}

// 保存数据
function saveQuestions(questions) {
  try {
    fs.writeFileSync(DATA_FILE, JSON.stringify(questions, null, 2), 'utf8');
    return true;
  } catch (error) {
    console.error('保存数据失败:', error);
    return false;
  }
}

// ===== API 路由 =====

// 获取所有问题
app.get('/api/questions', (req, res) => {
  const questions = readQuestions();
  res.json({
    success: true,
    data: questions,
    total: questions.length
  });
});

// 搜索问题
app.get('/api/questions/search', (req, res) => {
  const { q } = req.query;
  const questions = readQuestions();
  
  if (!q) {
    return res.json({
      success: true,
      data: questions,
      total: questions.length
    });
  }
  
  const results = questions.filter(question => 
    question.title.toLowerCase().includes(q.toLowerCase()) ||
    question.tags.some(tag => tag.toLowerCase().includes(q.toLowerCase()))
  );
  
  res.json({
    success: true,
    data: results,
    total: results.length,
    keyword: q
  });
});

// 获取单个问题详情
app.get('/api/questions/:id', (req, res) => {
  const { id } = req.params;
  const questions = readQuestions();
  const question = questions.find(q => q.id === parseInt(id));
  
  if (!question) {
    return res.status(404).json({
      success: false,
      message: '问题不存在'
    });
  }
  
  // 增加查询次数
  question.viewCount++;
  saveQuestions(questions);
  
  res.json({
    success: true,
    data: question
  });
});

// 获取热门问题
app.get('/api/questions/hot', (req, res) => {
  const { limit = 5 } = req.query;
  const questions = readQuestions();
  
  const hotQuestions = questions
    .sort((a, b) => b.viewCount - a.viewCount)
    .slice(0, parseInt(limit));
  
  res.json({
    success: true,
    data: hotQuestions,
    total: hotQuestions.length
  });
});

// 获取问题分类
app.get('/api/categories', (req, res) => {
  const questions = readQuestions();
  const categories = {};
  
  questions.forEach(q => {
    if (!categories[q.category]) {
      categories[q.category] = 0;
    }
    categories[q.category]++;
  });
  
  const result = Object.keys(categories).map(name => ({
    name,
    count: categories[name]
  }));
  
  res.json({
    success: true,
    data: result
  });
});

// 添加新问题
app.post('/api/questions', (req, res) => {
  const { title, category, tags, answer, images } = req.body;
  
  if (!title || !category || !answer) {
    return res.status(400).json({
      success: false,
      message: '请填写必填项'
    });
  }
  
  const questions = readQuestions();
  const newQuestion = {
    id: Date.now(),
    title,
    category,
    tags: tags || [],
    answer,
    images: images || [],
    viewCount: 0,
    helpful: 0,
    notHelpful: 0,
    createdAt: new Date().toISOString()
  };
  
  questions.push(newQuestion);
  
  if (saveQuestions(questions)) {
    res.json({
      success: true,
      message: '添加成功',
      data: newQuestion
    });
  } else {
    res.status(500).json({
      success: false,
      message: '保存失败'
    });
  }
});

// 更新问题
app.put('/api/questions/:id', (req, res) => {
  const { id } = req.params;
  const { title, category, tags, answer, images } = req.body;
  
  const questions = readQuestions();
  const index = questions.findIndex(q => q.id === parseInt(id));
  
  if (index === -1) {
    return res.status(404).json({
      success: false,
      message: '问题不存在'
    });
  }
  
  questions[index] = {
    ...questions[index],
    title: title || questions[index].title,
    category: category || questions[index].category,
    tags: tags || questions[index].tags,
    answer: answer || questions[index].answer,
    images: images || questions[index].images,
    updatedAt: new Date().toISOString()
  };
  
  if (saveQuestions(questions)) {
    res.json({
      success: true,
      message: '更新成功',
      data: questions[index]
    });
  } else {
    res.status(500).json({
      success: false,
      message: '保存失败'
    });
  }
});

// 删除问题
app.delete('/api/questions/:id', (req, res) => {
  const { id } = req.params;
  const questions = readQuestions();
  const index = questions.findIndex(q => q.id === parseInt(id));
  
  if (index === -1) {
    return res.status(404).json({
      success: false,
      message: '问题不存在'
    });
  }
  
  questions.splice(index, 1);
  
  if (saveQuestions(questions)) {
    res.json({
      success: true,
      message: '删除成功'
    });
  } else {
    res.status(500).json({
      success: false,
      message: '保存失败'
    });
  }
});

// 提交反馈
app.post('/api/feedback', (req, res) => {
  const { questionId, isHelpful } = req.body;
  
  const questions = readQuestions();
  const question = questions.find(q => q.id === parseInt(questionId));
  
  if (!question) {
    return res.status(404).json({
      success: false,
      message: '问题不存在'
    });
  }
  
  if (isHelpful) {
    question.helpful++;
  } else {
    question.notHelpful++;
  }
  
  if (saveQuestions(questions)) {
    res.json({
      success: true,
      message: '反馈成功'
    });
  } else {
    res.status(500).json({
      success: false,
      message: '保存失败'
    });
  }
});

// 上传图片
app.post('/api/upload', upload.array('images', 5), (req, res) => {
  if (!req.files || req.files.length === 0) {
    return res.status(400).json({
      success: false,
      message: '没有上传文件'
    });
  }
  
  const urls = req.files.map(file => /uploads/);
  
  res.json({
    success: true,
    message: '上传成功',
    data: urls
  });
});

// 错误处理中间件
app.use((error, req, res, next) => {
  console.error('服务器错误:', error);
  res.status(500).json({
    success: false,
    message: error.message || '服务器内部错误'
  });
});

// 启动服务器
app.listen(PORT, () => {
  console.log(🚀 服务器运行在 http://localhost:);
  console.log(📁 数据文件: );
  console.log(📂 上传目录: );
  console.log(\n按 Ctrl+C 停止服务器);
});
