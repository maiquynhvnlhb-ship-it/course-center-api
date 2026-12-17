# Course Center API

Backend Node.js + Express cung cấp thông tin trung tâm và khóa học.

- GitHub: (điền link)
- Backend: (điền link Render)

## Chạy trên máy (cần Node.js 18 trở lên)

    npm install
    npm start

Mở http://localhost:3000/health

## API

| Endpoint | Chức năng | Mã trả về |
|---|---|---|
| GET /health | Kiểm tra Server | 200 |
| GET /api/center | Thông tin trung tâm | 200 |
| GET /api/courses | Tất cả khóa học | 200 |
| GET /api/courses?status=true | Khóa học đang mở | 200, 400 |
| GET /api/courses/:id | Chi tiết khóa học | 200, 400, 404 |
| GET /api/courses/search?name=React | Tìm theo tên | 200, 400 |

## Kiểm thử bằng Postman

Import file `postman_collection.json`. Biến `baseUrl` mặc định là http://localhost:3000, đổi thành link Render sau khi triển khai.

## Đưa lên GitHub

Tạo repository trống tên `course-center-api` trên GitHub, rồi chạy:

    git init
    git add .
    git commit -m "Backend trung tam tin hoc"
    git branch -M main
    git remote add origin https://github.com/TEN_TAI_KHOAN/course-center-api.git
    git push -u origin main

## Triển khai lên Render

1. Đăng nhập https://render.com bằng GitHub.
2. Chọn New > Web Service, chọn repository `course-center-api`.
3. Language: Node. Build Command: `npm install`. Start Command: `npm start`. Instance Type: Free.
4. Bấm Deploy, đợi trạng thái Live, sao chép link dạng https://ten-app.onrender.com
5. Mở `<link>/health` và thử lại các API.

Gói Free sẽ tạm ngủ khi không có truy cập, lần gọi đầu có thể mất khoảng một phút.
