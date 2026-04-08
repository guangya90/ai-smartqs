const fs = require('fs');
const path = require('path');

// 数据文件路径（使用 /tmp 目录，因为 Vercel 是只读的）
const DATA_DIR = '/tmp/data';
const DATA_FILE = path.join(DATA_DIR, 'questions.json');

// 确保数据目录存在
if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
}

// 初始化数据文件
if (!fs.existsSync(DATA_FILE)) {
  const initialData = [
    {
      id: 1,
      title: '冷链运输温度异常如何处理？',
      category: '运输',
      tags: ['温度', '异常', '处理'],
      answer: `<h4>当发现冷链运输温度异常时，请按以下步骤处理：</h4>
      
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
      </ul>`,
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
      answer: `<h4>快件延误处理流程：</h4>
      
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
      </ul>`,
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
      answer: `<h4>冷链包装标准：</h4>
      
      <h4>1. 包装材料</h4>
      <ul>
        <li>保温箱：EPS/EPP/PU材质</li>
        <li>冰袋/干冰：根据温度要求选择</li>
        <li>温度记录仪：全程监控</li>
      </ul>`,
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
    return [];
  }
}

// 保存数据
function saveQuestions(questions) {
  try {
    fs.writeFileSync(DATA_FILE, JSON.stringify(questions, null, 2), 'utf8');
    return true;
  } catch (error) {
    return false;
  }
}

// Vercel Serverless Function
export default function handler(req, res) {
  // 设置 CORS
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    res.status(200).end();
    return;
  }

  const { method } = req;
  const path = req.url.split('?')[0];

  try {
    // GET /api/questions - 获取所有问题
    if (method === 'GET' && path === '/api/questions') {
      const questions = readQuestions();
      res.status(200).json({
        success: true,
        data: questions,
        total: questions.length
      });
      return;
    }

    // GET /api/questions/search - 搜索问题
    if (method === 'GET' && path === '/api/questions/search') {
      const { q } = req.query;
      const questions = readQuestions();
      
      if (!q) {
        res.status(200).json({
          success: true,
          data: questions,
          total: questions.length
        });
        return;
      }
      
      const results = questions.filter(question => 
        question.title.toLowerCase().includes(q.toLowerCase()) ||
        question.tags.some(tag => tag.toLowerCase().includes(q.toLowerCase()))
      );
      
      res.status(200).json({
        success: true,
        data: results,
        total: results.length,
        keyword: q
      });
      return;
    }

    // GET /api/questions/hot - 获取热门问题
    if (method === 'GET' && path === '/api/questions/hot') {
      const { limit = 5 } = req.query;
      const questions = readQuestions();
      
      const hotQuestions = questions
        .sort((a, b) => b.viewCount - a.viewCount)
        .slice(0, parseInt(limit));
      
      res.status(200).json({
        success: true,
        data: hotQuestions,
        total: hotQuestions.length
      });
      return;
    }

    // GET /api/questions/:id - 获取问题详情
    if (method === 'GET' && path.match(/^\/api\/questions\/\d+$/)) {
      const id = parseInt(path.split('/')[3]);
      const questions = readQuestions();
      const question = questions.find(q => q.id === id);
      
      if (!question) {
        res.status(404).json({
          success: false,
          message: '问题不存在'
        });
        return;
      }
      
      // 增加查询次数
      question.viewCount++;
      saveQuestions(questions);
      
      res.status(200).json({
        success: true,
        data: question
      });
      return;
    }

    // GET /api/categories - 获取分类
    if (method === 'GET' && path === '/api/categories') {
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
      
      res.status(200).json({
        success: true,
        data: result
      });
      return;
    }

    // POST /api/questions - 添加问题
    if (method === 'POST' && path === '/api/questions') {
      const { title, category, tags, answer, images } = req.body;
      
      if (!title || !category || !answer) {
        res.status(400).json({
          success: false,
          message: '请填写必填项'
        });
        return;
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
        res.status(200).json({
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
      return;
    }

    // PUT /api/questions/:id - 更新问题
    if (method === 'PUT' && path.match(/^\/api\/questions\/\d+$/)) {
      const id = parseInt(path.split('/')[3]);
      const { title, category, tags, answer, images } = req.body;
      
      const questions = readQuestions();
      const index = questions.findIndex(q => q.id === id);
      
      if (index === -1) {
        res.status(404).json({
          success: false,
          message: '问题不存在'
        });
        return;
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
        res.status(200).json({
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
      return;
    }

    // DELETE /api/questions/:id - 删除问题
    if (method === 'DELETE' && path.match(/^\/api\/questions\/\d+$/)) {
      const id = parseInt(path.split('/')[3]);
      const questions = readQuestions();
      const index = questions.findIndex(q => q.id === id);
      
      if (index === -1) {
        res.status(404).json({
          success: false,
          message: '问题不存在'
        });
        return;
      }
      
      questions.splice(index, 1);
      
      if (saveQuestions(questions)) {
        res.status(200).json({
          success: true,
          message: '删除成功'
        });
      } else {
        res.status(500).json({
          success: false,
          message: '保存失败'
        });
      }
      return;
    }

    // POST /api/feedback - 提交反馈
    if (method === 'POST' && path === '/api/feedback') {
      const { questionId, isHelpful } = req.body;
      
      const questions = readQuestions();
      const question = questions.find(q => q.id === parseInt(questionId));
      
      if (!question) {
        res.status(404).json({
          success: false,
          message: '问题不存在'
        });
        return;
      }
      
      if (isHelpful) {
        question.helpful++;
      } else {
        question.notHelpful++;
      }
      
      if (saveQuestions(questions)) {
        res.status(200).json({
          success: true,
          message: '反馈成功'
        });
      } else {
        res.status(500).json({
          success: false,
          message: '保存失败'
        });
      }
      return;
    }

    // 404
    res.status(404).json({
      success: false,
      message: '接口不存在'
    });

  } catch (error) {
    console.error('服务器错误:', error);
    res.status(500).json({
      success: false,
      message: error.message || '服务器内部错误'
    });
  }
}
