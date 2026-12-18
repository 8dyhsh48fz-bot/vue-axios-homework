import http from 'node:http'

// 模拟数据库中的用户表数据
const users = [
  { id: 1001, name: '张三', gender: '男', age: 21, major: '软件工程', phone: '13800138001', email: 'zhangsan@example.com' },
  { id: 1002, name: '李四', gender: '女', age: 20, major: '计算机科学与技术', phone: '13800138002', email: 'lisi@example.com' },
  { id: 1003, name: '王五', gender: '男', age: 22, major: '数据科学与大数据', phone: '13800138003', email: 'wangwu@example.com' },
  { id: 1004, name: '赵六', gender: '女', age: 21, major: '人工智能', phone: '13800138004', email: 'zhaoliu@example.com' },
  { id: 1005, name: '郭增涛', gender: '男', age: 21, major: '软件工程', phone: '13800138005', email: 'guozengtao@example.com' }
]

const sendJson = (res, statusCode, payload) => {
  res.writeHead(statusCode, {
    'Content-Type': 'application/json; charset=utf-8',
    'Access-Control-Allow-Origin': '*'
  })
  res.end(JSON.stringify(payload))
}

const server = http.createServer((req, res) => {
  const url = new URL(req.url, 'http://localhost:3000')
  const pathname = url.pathname

  // 2. 获取所有用户接口：GET /api/users
  if (req.method === 'GET' && pathname === '/api/users') {
    return sendJson(res, 200, { code: 200, message: '查询成功', data: users })
  }

  // 1. 按 ID 查询用户接口：GET /api/users/:id
  const match = pathname.match(/^\/api\/users\/([^/]+)$/)
  if (req.method === 'GET' && match) {
    const id = Number(decodeURIComponent(match[1]))
    const user = users.find((u) => u.id === id)
    if (user) {
      return sendJson(res, 200, { code: 200, message: '查询成功', data: user })
    }
    return sendJson(res, 200, { code: 404, message: '查无此人', data: null })
  }

  sendJson(res, 404, { code: 404, message: '接口不存在', data: null })
})

const PORT = 3000
server.listen(PORT, () => {
  console.log(`User API server running at http://localhost:${PORT}`)
})
