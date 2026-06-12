# 🏨 胶囊旅馆管理系统

一个现代化的前端胶囊旅馆管理系统，使用 React 18 和 Vite 构建，所有数据存储在本地浏览器。

## 🌟 主要功能

### 📊 仪表板 (Dashboard)
- **实时数据概览** - 显示关键业务指标
  - 总房间数
  - 可用房间数
  - 已入住房间数
  - 已预订房间数
  - 客户总数
  - 活跃预订数
  - 已结账收入
  - 入住率百分比

- **房间分布统计** - 按房型展示房间数量

### 🛏️ 房间管理 (Room Management)
- ➕ 添加新胶囊房间
  - 房间号码
  - 房间类型（单人/双人/VIP）
  - 每晚价格
  
- ✏️ 编辑房间信息
  - 修改房间类型
  - 调整价格
  
- 🗑️ 删除房间
  
- 📊 房间状态追踪
  - ✅ **可用** - 房间可被预订
  - 📅 **已预订** - 有确认的预订
  - 🏠 **已入住** - 客户已入住
  - 🔧 **维护中** - 房间维护中

### 📅 预订管理 (Booking Management)
- ✍️ 创建新预订
  - 选择客户
  - 选择房间
  - 设置入住日期
  - 设置退房日期
  - 自动计算费用
  
- 🔄 预订状态管理
  - ✅ **已确认** - 新建预订
  - 🏠 **已入住** - 执行入住
  - ✌️ **已退房** - 执行退房
  - ❌ **已取消** - 取消预订
  
- 🔑 **入住处理** - 将预订状态改为已入住，房间变为已占用
  
- 🚪 **退房处理** - 完成预订，房间恢复可用
  
- ❌ **取消预订** - 退款并释放房间
  
- 📊 **预订筛选** - 按状态过滤预订记录
  
- 💰 **费用计算** - 根据天数自动计算总价

### 👥 客户管理 (Guest Management)
- ➕ 添加新客户
  - 姓名 (必填)
  - 电话号码 (必填)
  - 邮箱地址
  - 身份证号
  - 备注信息
  
- ✏️ 编辑客户信息
  - 更新任何客户信息
  
- 🗑️ 删除客户
  
- 👤 **客户头像** - 显示姓名首字母的彩色头像
  
- 📋 **客户列表** - 按卡片方式展示所有客户信息

## 🛠️ 技术栈

- **框架**: React 18.2.0
- **构建工具**: Vite 8.0.12
- **语言**: JavaScript (ES6+)
- **样式**: CSS3 with Gradient & Flexbox
- **数据存储**: localStorage API
- **包管理**: npm

## 📦 项目结构

```
src/
├── App.jsx                    # 主应用组件
├── App.css                    # 全局样式
├── components/
│   ├── Dashboard.jsx          # 仪表板组件
│   ├── RoomManagement.jsx     # 房间管理组件
│   ├── BookingManagement.jsx  # 预订管理组件
│   └── GuestManagement.jsx    # 客户管理组件
├── hooks/
│   └── useHotelData.js        # 数据管理自定义Hook
├── index.jsx                  # React 入口
└── index.css                  # 全局基础样式
```

## 🚀 快速开始

### 安装依赖
```bash
npm install
```

### 启动开发服务器
```bash
npm start
```
应用将在 http://localhost:3000 或 http://localhost:3001 运行

### 生产构建
```bash
npm build
```

### 预览生产构建
```bash
npm preview
```

## 💾 数据存储

所有数据都存储在浏览器的 localStorage 中：
- **capsule_rooms** - 房间数据
- **capsule_bookings** - 预订数据
- **capsule_guests** - 客户数据

数据会在每次操作后立即保存，浏览器关闭后仍会保留。

清除浏览器数据会导致系统数据丢失，请谨慎操作。

## 📱 响应式设计

系统支持所有设备尺寸：
- 🖥️ 桌面版 (1920px+)
- 💻 平板版 (768px-1919px)
- 📱 手机版 (480px-767px)
- 📞 超小屏 (<480px)

## 🎨 UI 特性

- **现代化设计** - 渐变色背景和圆角卡片
- **直观的导航** - 选项卡式导航
- **视觉反馈** - 悬停效果和平滑过渡
- **彩色状态标签** - 颜色编码的状态指示
- **表单验证** - 客户端表单验证
- **空状态提示** - 暂无数据时的友好提示

## 🎯 使用流程示例

### 典型的预订流程

1. **添加客户**
   - 进入 "👥 客户" 页面
   - 点击 "➕ 添加客户"
   - 填入客户信息（至少姓名和电话）
   - 提交表单

2. **查看房间**
   - 进入 "🛏️ 房间" 页面
   - 系统预加载 8 间样品房间
   - 查看房间类型和价格

3. **创建预订**
   - 进入 "📅 预订" 页面
   - 点击 "➕ 新建预订"
   - 选择客户和房间
   - 设置入住和退房日期
   - 系统自动计算费用
   - 提交预订

4. **管理预订**
   - 预订显示为 "✅ 已确认" 状态
   - 点击 "🔑 入住" 确认客户入住
   - 客户退房时点击 "🚪 退房"
   - 如需取消可点击 "❌ 取消"

5. **查看数据**
   - 进入 "📊 概览" 页面
   - 查看所有关键指标
   - 监控入住率和收入

## 🔧 自定义

### 修改默认房间类型
编辑 `src/hooks/useHotelData.js` 中的 `initializeDefaultRooms` 函数

### 添加新的房间字段
更新所有组件中的表单字段和数据结构

### 修改价格计算
在 `BookingManagement.jsx` 中的 `calculateTotalPrice` 函数

### 更改颜色主题
修改 `App.css` 中的梯度色和状态颜色值

## 📋 数据字段说明

### 房间 (Room)
```javascript
{
  id: string,              // 唯一标识
  number: string,          // 房间号码
  type: string,            // 房间类型
  price: number,           // 每晚价格 (¥)
  status: string           // 状态：available/booked/occupied/maintenance
}
```

### 预订 (Booking)
```javascript
{
  id: string,              // 唯一标识
  guestId: string,         // 客户ID
  roomId: string,          // 房间ID
  checkInDate: string,     // 入住日期 (YYYY-MM-DD)
  checkOutDate: string,    // 退房日期 (YYYY-MM-DD)
  numberOfNights: number,  // 住宿晚数
  totalPrice: number,      // 总价格 (¥)
  status: string,          // 状态：confirmed/checked-in/checked-out/cancelled
  createdAt: string        // 创建时间
}
```

### 客户 (Guest)
```javascript
{
  id: string,              // 唯一标识
  name: string,            // 姓名
  phone: string,           // 电话号码
  email: string,           // 邮箱地址
  idCard: string,          // 身份证号
  notes: string,           // 备注
  createdAt: string        // 创建时间
}
```

## 🐛 已知限制

1. 数据仅存储在本地浏览器，切换浏览器或清除缓存会丢失数据
2. 无法导出或导入数据
3. 无用户认证和权限管理
4. 无实时通知功能
5. 无打印或报表功能

## 🚀 未来改进

- [ ] 添加后端 API 支持
- [ ] 用户认证和权限管理
- [ ] 数据备份和导出功能
- [ ] 预订日历视图
- [ ] 收入报表和统计
- [ ] 客户信用卡管理
- [ ] 自动检查收超期
- [ ] 短信/邮件通知
- [ ] 多语言支持
- [ ] 暗黑主题

## 📄 许可证

MIT License

## 👨‍💻 作者

GitHub Copilot 开发

## 📞 支持

如有问题或建议，请在项目中提出 Issue。

---

**版本**: 1.0.0  
**最后更新**: 2026年6月12日
