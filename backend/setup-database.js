const mysql = require("mysql2/promise");
const fs = require("fs");
const path = require("path");
const dotenv = require("dotenv");

dotenv.config();

async function initializeDatabase() {
  console.log("🔄 Initializing database from database_correct.sql...");

  // Create initial connection without database
  const connection = await mysql.createConnection({
    host: process.env.DB_HOST || "localhost",
    user: process.env.DB_USER || "root",
    password: process.env.DB_PASS || "",
  });

  try {
    // 1. Create database if it doesn't exist
    console.log("📝 Creating database 'hethongbongda'...");
    await connection.query(
      "CREATE DATABASE IF NOT EXISTS hethongbongda CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci"
    );
    console.log("✅ Database 'hethongbongda' ready");

    // 2. Switch to the database
    await connection.query("USE hethongbongda");
    console.log("✅ Using database 'hethongbongda'");

    // 3. Read SQL file
    const sqlFile = path.join(__dirname, "../database_clean.sql");
    if (!fs.existsSync(sqlFile)) {
      throw new Error(`SQL file not found: ${sqlFile}`);
    }

    const sql = fs.readFileSync(sqlFile, "utf8");
    console.log("📄 Loaded SQL from database_clean.sql");

    // 4. Execute SQL file - use query instead of execute
    const statements = sql
      .split(";")
      .map((s) => s.trim())
      .filter((s) => s.length > 0 && !s.startsWith("--") && !s.startsWith("/"));

    console.log(`📋 Found ${statements.length} SQL statements to execute`);

    for (let i = 0; i < statements.length; i++) {
      const stmt = statements[i].trim();
      if (stmt.length === 0 || stmt.startsWith("--")) continue;
      
      try {
        await connection.query(stmt);
      } catch (err) {
        // Ignore certain non-fatal errors
        if (
          err.message.includes("FOREIGN_KEY_CHECKS") ||
          err.message.includes("already exists")
        ) {
          continue;
        }
        console.warn(`⚠️  Statement ${i + 1} warning:`, err.message.substring(0, 80));
      }
    }

    // 5. Verify tables
    console.log("\n🔍 Verifying tables...");
    const [tables] = await connection.query(
      "SELECT TABLE_NAME FROM INFORMATION_SCHEMA.TABLES WHERE TABLE_SCHEMA = 'hethongbongda' ORDER BY TABLE_NAME"
    );

    console.log("✅ Tables created:");
    tables.forEach((t) => console.log(`   - ${t.TABLE_NAME}`));

    // 6. Count data
    console.log("\n📊 Data summary:");
    const [teamResult] = await connection.query(
      "SELECT COUNT(*) as count FROM teams1"
    );
    const [playerResult] = await connection.query(
      "SELECT COUNT(*) as count FROM players1"
    );
    const [historyResult] = await connection.query(
      "SELECT COUNT(*) as count FROM team_history1"
    );

    const teamCount = teamResult[0].count;
    const playerCount = playerResult[0].count;
    const historyCount = historyResult[0].count;

    console.log(`   - Teams: ${teamCount}`);
    console.log(`   - Players: ${playerCount}`);
    console.log(`   - History Records: ${historyCount}`);

    // 7. Verify tournament_type split
    const [phuongResult] = await connection.query(
      "SELECT COUNT(*) as count FROM teams1 WHERE tournament_type = 'phuong'"
    );
    const [sinhvienResult] = await connection.query(
      "SELECT COUNT(*) as count FROM teams1 WHERE tournament_type = 'sinhvien'"
    );

    const phuongCount = phuongResult[0].count;
    const sinhvienCount = sinhvienResult[0].count;

    console.log(`\n🏆 Tournament Type Distribution:`);
    console.log(`   - Giải Phương: ${phuongCount} teams`);
    console.log(`   - Giải Sinh Viên: ${sinhvienCount} teams`);

    console.log("\n✅ ✅ ✅ DATABASE SETUP COMPLETE ✅ ✅ ✅");
    console.log(
      "🚀 Ready to start backend server with: npm start (or node server.js)"
    );

    process.exit(0);
  } catch (error) {
    console.error("❌ Database setup failed:", error.message);
    process.exit(1);
  } finally {
    await connection.end();
  }
}

initializeDatabase();
