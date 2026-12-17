const express = require("express");
const courses = require("./data/courses");
const center = require("./data/center");

const app = express();
const PORT = process.env.PORT || 3000;

app.get("/", (req, res) => {
  res.json({
    message: "API Trung tâm đào tạo tin học",
    endpoints: ["/health", "/api/center", "/api/courses", "/api/courses/:id", "/api/courses/search?name=React"],
  });
});

// Chức năng 1: Kiểm tra trạng thái Server
app.get("/health", (req, res) => {
  res.json({ success: true, message: "Server đang hoạt động" });
});

// Chức năng 2: Thông tin trung tâm
app.get("/api/center", (req, res) => {
  res.json({ success: true, data: center });
});

// Chức năng 3: Danh sách khóa học, lọc bằng ?status=true hoặc ?status=false
app.get("/api/courses", (req, res) => {
  const { status } = req.query;
  let result = courses;

  if (status !== undefined) {
    if (status !== "true" && status !== "false") {
      return res.status(400).json({ success: false, message: "Tham số status phải là true hoặc false" });
    }
    result = courses.filter((c) => c.status === (status === "true"));
  }

  res.json({ success: true, total: result.length, data: result });
});

// Chức năng 5: Tìm kiếm theo tên (phải khai báo TRƯỚC /api/courses/:id)
app.get("/api/courses/search", (req, res) => {
  const { name } = req.query;

  if (typeof name !== "string" || name.trim() === "") {
    return res.status(400).json({ success: false, message: "Vui lòng nhập tham số name" });
  }

  const keyword = name.trim().normalize("NFC").toLowerCase();
  const result = courses.filter((c) => c.courseName.normalize("NFC").toLowerCase().includes(keyword));

  res.json({ success: true, total: result.length, data: result });
});

// Chức năng 4: Chi tiết khóa học
app.get("/api/courses/:id", (req, res) => {
  const id = Number(req.params.id);

  if (!Number.isInteger(id) || id <= 0) {
    return res.status(400).json({ success: false, message: "Mã khóa học phải là số nguyên dương" });
  }

  const course = courses.find((c) => c.id === id);

  if (!course) {
    return res.status(404).json({ success: false, message: `Không tìm thấy khóa học có mã ${id}` });
  }

  res.json({ success: true, data: course });
});

// Đường dẫn không tồn tại
app.use((req, res) => {
  res.status(404).json({ success: false, message: "Đường dẫn không tồn tại" });
});

app.listen(PORT, () => console.log(`Server đang chạy tại cổng ${PORT}`));
