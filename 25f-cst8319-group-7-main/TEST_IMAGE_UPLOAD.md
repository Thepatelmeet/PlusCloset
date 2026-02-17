# 图片上传功能测试指南

## 📋 测试步骤

### 1. 准备测试图片

找一张您想上传的图片（JPG、PNG等），或者使用现有的示例图片：
```
frontend/public/images/listings/boot1.jpg
```

### 2. 访问创建商品页面

打开浏览器访问：
```
http://localhost:5173/create-listing
```

### 3. 填写表单

**必填字段：**
- **分类（Category Tab）**: 点击 "Clothing"、"Shoes"、"Bags" 或 "Accessories" 任意一个
- **尺码（Size Range）**: 如果选择Clothing或Shoes，点击一个尺码按钮
- **商品类型（Item Type）**:
  - Clothing: 从下拉菜单选择（如"Dresses"）
  - Shoes/Bags/Accessories: 点击一个类型按钮（如"Heels"、"Handbag"）
- **品牌（Brand）**: 输入品牌名称（如"Mango"）
- **描述（Description）**: 输入商品描述
- **状态（Condition）**: 选择三个单选按钮之一
  - New with Tags (NWT)
  - New without Tags (NWT)
  - Excellent Used Condition (EUC)
- **价格（Price）**: 输入价格（如 45.99）
- **图片（Pictures）**: **点击 "Front" 图片框** 上传至少一张图片

### 4. 上传图片

1. 点击 **"Front"** 图片框（第一个方框）
2. 在文件选择器中选择一张图片
3. 您应该看到图片预览显示在方框中
4. 可选：继续上传更多图片（Back, Brand/Size, Special Feature等）

### 5. 提交表单

点击底部的 **"UPLOAD"** 按钮

**预期结果：**
- 看到提示："Listing created successfully!"
- 表单被清空
- 图片预览消失

### 6. 验证图片上传成功

#### 方法1：查看文件系统
```bash
ls -la frontend/public/images/listings/
```
您应该看到新的UUID命名的图片文件，例如：
```
-rw-r--r--  1 user  staff  1234567  Nov 18 10:00 a1b2c3d4-e5f6-7890-abcd-1234567890ab.jpg
```

#### 方法2：查看我的商品页面
1. 访问：`http://localhost:5173/my-listings`
2. 点击 **"Active Listings"** 标签
3. 您应该看到：
   - 新创建的商品卡片
   - **卡片顶部显示上传的图片**
   - 商品信息（Brand, Size, Category, Type, Condition, Price）

#### 方法3：检查数据库
```sql
-- 查看最新的listing
SELECT * FROM listings ORDER BY id DESC LIMIT 1;

-- 查看listing的图片（替换listing_id为上面查询的id）
SELECT * FROM listing_images WHERE listing_id = <listing_id>;
```

您应该看到`listing_images`表中的记录，`path`字段类似：
```
/images/listings/a1b2c3d4-e5f6-7890-abcd-1234567890ab.jpg
```

## 🐛 常见问题

### 问题1：没有看到图片
**检查：**
1. 确保后端服务器在运行（`http://localhost:8080`）
2. 检查浏览器控制台是否有错误
3. 确认`frontend/public/images/listings/`目录存在
4. 检查图片文件是否成功保存

### 问题2：上传失败
**检查：**
1. 图片大小是否超过10MB
2. 文件是否是图片格式（JPG, PNG, GIF等）
3. 查看后端日志是否有错误

### 问题3：提交后显示错误
**检查：**
1. 是否填写了所有必填字段
2. 是否至少上传了一张图片（Front）
3. 查看浏览器控制台的网络请求

## 🧪 高级测试

### 测试多张图片上传
1. 上传所有5个图片框的图片
2. 提交后检查数据库是否有5条`listing_images`记录

### 测试不同分类
1. 测试Clothing分类（有尺码选择）
2. 测试Shoes分类（有鞋码选择，Side图片替代Back）
3. 测试Bags分类（无尺码要求）
4. 测试Accessories分类（无尺码要求）

### 测试草稿保存
1. 填写部分信息并上传图片
2. 点击 **"SAVE DRAFT"** 按钮
3. 访问 `http://localhost:5173/my-drafts`
4. 确认草稿已保存并包含图片

## ✅ 成功标准

图片上传功能正常工作的标志：
- ✅ 可以选择并预览图片
- ✅ 提交后图片保存到`frontend/public/images/listings/`
- ✅ 数据库中有`listing_images`记录
- ✅ My Listings页面显示上传的图片
- ✅ 图片可以正常显示（不是broken image图标）
