const mysql = require("mysql2/promise");
const fs = require("fs");
const path = require("path");
require("dotenv").config();

async function setupDatabase() {
  let connection;
  try {
    // Kết nối tới MySQL server (không cần database)
    connection = await mysql.createConnection({
      host: process.env.DB_HOST || "localhost",
      user: process.env.DB_USER || "root",
      password: process.env.DB_PASS || "",
      multipleStatements: true
    });

    console.log("✅ Kết nối tới MySQL server thành công");

    // Đọc file database.sql
    const sqlPath = path.join(__dirname, "..", "database.sql");
    const sqlScript = fs.readFileSync(sqlPath, "utf8");

    console.log("📝 Chạy script database.sql...");
    
    // Chạy toàn bộ script
    await connection.query(sqlScript);

    console.log("✅ Database setup hoàn thành!");
    console.log("✅ Các bảng đã tạo: teams1, players1, team_history1");
    console.log("✅ Sample data đã được thêm vào");

    await connection.end();
  } catch (err) {
    console.error("❌ Lỗi khi setup database:", err.message);
    console.error("Stack:", err.stack);
    process.exit(1);
  }
}

setupDatabase();
