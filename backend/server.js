const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const mysql = require("mysql2/promise");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const multer = require("multer");
const path = require("path");
const fs = require("fs");

dotenv.config();

const app = express();

// ======================
// MIDDLEWARE
// ======================
app.use(cors());
app.use(express.json());
app.use('/uploads', express.static(path.resolve(__dirname, '../loi123/public/uploads')));

// ======================
// MYSQL CONNECT
// ======================
const pool = mysql.createPool({
  host: process.env.DB_HOST || "localhost",
  user: process.env.DB_USER || "root",
  password: process.env.DB_PASS || "",
  database: process.env.DB_NAME || "hethongbongda",
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
});

const uploadDir = path.resolve(__dirname, "../loi123/public/uploads/team-logos");
fs.mkdirSync(uploadDir, { recursive: true });

const storage = multer.diskStorage({
  destination: uploadDir,
  filename: (req, file, cb) => {
    const safeName = file.originalname.replace(/[^a-zA-Z0-9.-]/g, "_");
    cb(null, `${Date.now()}-${safeName}`);
  }
});

const upload = multer({
  storage,
  fileFilter: (req, file, cb) => {
    const allowedTypes = [
      "image/png",
      "image/jpeg",
      "image/jpg",
      "image/webp",
      "image/svg+xml"
    ];
    if (allowedTypes.includes(file.mimetype)) {
      cb(null, true);
    } else {
      cb(new Error("Chỉ cho phép ảnh PNG/JPG/JPEG/WebP/SVG."));
    }
  }
});

// ======================
// JWT TOKEN
// ======================
function generateToken(user) {
  return jwt.sign(
    {
      id: user.id,
      username: user.username,
      role: user.role,
    },
    process.env.JWT_SECRET || "football_secret",
    {
      expiresIn: "8h",
    }
  );
}

// ======================
// FIND USER
// ======================
async function findUserByUsername(username) {
  const [rows] = await pool.execute(
    "SELECT * FROM users WHERE LOWER(username) = LOWER(?)",
    [username]
  );

  return rows[0];
}

// ======================
// REGISTER
// ======================
app.post("/register", async (req, res) => {
  try {
    const { username, password, full_name } = req.body;

    if (!username || !password) {
      return res.status(400).json({
        message: "Thiếu tài khoản hoặc mật khẩu",
      });
    }

    // CHECK USER EXIST
    const existing = await findUserByUsername(username);

    if (existing) {
      return res.status(409).json({
        message: "Username already exists",
      });
    }

    // HASH PASSWORD
    const hashedPassword = await bcrypt.hash(password, 10);

    // INSERT USER
    const [result] = await pool.execute(
      `
      INSERT INTO users
      (username, password, full_name, role)
      VALUES (?, ?, ?, ?)
      `,
      [
        username,
        hashedPassword,
        full_name || null,
        "user",
      ]
    );

    const [createdRows] = await pool.execute(
      `SELECT id, username, full_name, role FROM users WHERE id = ?`,
      [result.insertId]
    );

    const createdUser = createdRows[0];

    const token = generateToken(createdUser);

    console.log(`✅ Registered user: ${createdUser.username} (id=${createdUser.id})`);

    res.status(201).json({
      message: "Đăng ký thành công",
      user: createdUser,
      token,
    });

  } catch (err) {
    console.error(err);

    res.status(500).json({
      message: "Server error",
    });
  }
});

// ======================
// LOGIN
// ======================
app.post("/login", async (req, res) => {
  try {
    const { username, password } = req.body;

    if (!username || !password) {
      return res.status(400).json({
        message: "Thiếu tài khoản hoặc mật khẩu",
      });
    }

    // FIND USER
    const user = await findUserByUsername(username);

    if (!user) {
      return res.status(401).json({
        message: "Sai tài khoản hoặc mật khẩu",
      });
    }

    // CHECK PASSWORD
    const storedPassword = user.password || "";
    const isBcryptHash = typeof storedPassword === "string" && /^\$2[aby]\$\d{2}\$[./A-Za-z0-9]{53}$/.test(storedPassword);

    let ok = false;
    if (isBcryptHash) {
      ok = await bcrypt.compare(password, storedPassword);
    } else {
      // Support legacy or imported plain-text passwords
      ok = password === storedPassword;
      if (ok) {
        const hashed = await bcrypt.hash(password, 10);
        await pool.execute("UPDATE users SET password = ? WHERE id = ?", [hashed, user.id]);
      }
    }

    if (!ok) {
      return res.status(401).json({
        message: "Sai tài khoản hoặc mật khẩu",
      });
    }

    // TOKEN
    const token = generateToken(user);

    res.json({
      message: "Đăng nhập thành công",

      user: {
        id: user.id,
        username: user.username,
        full_name: user.full_name,
        role: user.role,
      },

      token,
    });

  } catch (err) {
    console.error(err);

    res.status(500).json({
      message: "Server error",
    });
  }
});

// ======================
// AUTH MIDDLEWARE
// ======================
function authMiddleware(req, res, next) {
  const auth = req.headers.authorization;

  if (!auth || !auth.startsWith("Bearer ")) {
    return res.status(401).json({
      message: "No token",
    });
  }

  const token = auth.split(" ")[1];

  try {
    const payload = jwt.verify(
      token,
      process.env.JWT_SECRET || "football_secret"
    );

    req.user = payload;

    next();

  } catch (err) {
    return res.status(401).json({
      message: "Invalid token",
    });
  }
}

// ======================
// CURRENT USER
// ======================
app.get("/me", authMiddleware, async (req, res) => {
  try {
    const user = await findUserByUsername(
      req.user.username
    );

    if (!user) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    res.json({
      id: user.id,
      username: user.username,
      full_name: user.full_name,
      role: user.role,
    });

  } catch (err) {
    console.error(err);

    res.status(500).json({
      message: "Server error",
    });
  }
});

// ==========================================
// USER MANAGEMENT (ADMIN ONLY)
// ==========================================
// Get all users
app.get('/users', authMiddleware, async (req, res) => {
  try {
    // Check if user is admin
    const user = await findUserByUsername(req.user.username);
    if (user.role !== 'admin') {
      return res.status(403).json({ message: 'Forbidden' });
    }

    const [rows] = await pool.execute('SELECT id, username, full_name, role FROM users ORDER BY id');
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});

// Add new user (admin only)
app.post('/users', authMiddleware, async (req, res) => {
  try {
    // Check if user is admin
    const user = await findUserByUsername(req.user.username);
    if (user.role !== 'admin') {
      return res.status(403).json({ message: 'Forbidden' });
    }

    const { username, password, full_name, role } = req.body;

    if (!username || !password || !full_name) {
      return res.status(400).json({ message: 'Missing required fields' });
    }

    const existing = await findUserByUsername(username);
    if (existing) {
      return res.status(409).json({ message: 'Username already exists' });
    }

    const hashed = await bcrypt.hash(password, 10);
    const [result] = await pool.execute(
      'INSERT INTO users (username, password, full_name, role) VALUES (?, ?, ?, ?)',
      [username, hashed, full_name, role || 'user']
    );

    res.status(201).json({ 
      message: 'User created',
      user: { id: result.insertId, username, full_name, role: role || 'user' }
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});

// Update user (admin only)
app.put('/users/:id', authMiddleware, async (req, res) => {
  try {
    // Check if user is admin
    const currentUser = await findUserByUsername(req.user.username);
    if (currentUser.role !== 'admin') {
      return res.status(403).json({ message: 'Forbidden' });
    }

    const { id } = req.params;
    const { password, full_name, role } = req.body;

    let updateQuery = 'UPDATE users SET ';
    const params = [];

    if (full_name) {
      updateQuery += 'full_name = ?';
      params.push(full_name);
    }

    if (role) {
      if (params.length > 0) updateQuery += ', ';
      updateQuery += 'role = ?';
      params.push(role);
    }

    if (password) {
      if (params.length > 0) updateQuery += ', ';
      const hashed = await bcrypt.hash(password, 10);
      updateQuery += 'password = ?';
      params.push(hashed);
    }

    if (params.length === 0) {
      return res.status(400).json({ message: 'No fields to update' });
    }

    updateQuery += ' WHERE id = ?';
    params.push(id);

    await pool.execute(updateQuery, params);
    res.json({ message: 'User updated' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});

// Delete user (admin only)
app.delete('/users/:id', authMiddleware, async (req, res) => {
  try {
    // Check if user is admin
    const user = await findUserByUsername(req.user.username);
    if (user.role !== 'admin') {
      return res.status(403).json({ message: 'Forbidden' });
    }

    const { id } = req.params;

    // Prevent deleting yourself
    const [targetUser] = await pool.execute('SELECT id FROM users WHERE id = ?', [id]);
    if (targetUser.length === 0) {
      return res.status(404).json({ message: 'User not found' });
    }

    if (targetUser[0].id === user.id) {
      return res.status(400).json({ message: 'Cannot delete yourself' });
    }

    await pool.execute('DELETE FROM users WHERE id = ?', [id]);
    res.json({ message: 'User deleted' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});

// ======================
// STANDINGS
// ======================
app.get("/standings", async (req, res) => {
  try {
    console.log("📌 Fetching standings...");
    const [rows] = await pool.execute(`
      SELECT
        id,
        name,
        logo_type,
        matches,
        points,
        goals,
        conceded,
        form
      FROM teams
      ORDER BY
        points DESC,
        (goals - conceded) DESC
    `);

    console.log("✅ Standings fetched:", rows?.length || 0);
    res.json(rows || []);

  } catch (err) {
    console.error("❌ /standings ERROR:", err.code, "-", err.message);

    if (err.code === "ER_NO_SUCH_TABLE") {
      console.log("📝 Table 'teams' does not exist yet, returning empty array");
      return res.json([]);
    }

    console.log("⚠️ Returning empty standings array due to error");
    res.json([]);
  }
});

// POST /standings - Create new team standing
app.post("/standings", authMiddleware, async (req, res) => {
  try {
    const { name, logo_type, matches, points, goals, conceded, form } = req.body;

    if (!name) {
      return res.status(400).json({ error: "Tên đội là bắt buộc" });
    }

    const [result] = await pool.execute(
      `INSERT INTO teams (name, logo_type, matches, points, goals, conceded, form)
       VALUES (?, ?, ?, ?, ?, ?, ?)`,
      [name, logo_type || "", matches || 0, points || 0, goals || 0, conceded || 0, form || ""]
    );

    res.json({ id: result.insertId, name, logo_type, matches, points, goals, conceded, form });
  } catch (err) {
    console.error("❌ POST /standings ERROR:", err.message);
    res.status(500).json({ error: "Lỗi khi tạo bảng xếp hạng" });
  }
});

// PUT /standings/:id - Update team standing
app.put("/standings/:id", authMiddleware, async (req, res) => {
  try {
    const { id } = req.params;
    const { name, logo_type, matches, points, goals, conceded, form } = req.body;

    if (!name) {
      return res.status(400).json({ error: "Tên đội là bắt buộc" });
    }

    const [result] = await pool.execute(
      `UPDATE teams 
       SET name = ?, logo_type = ?, matches = ?, points = ?, goals = ?, conceded = ?, form = ?
       WHERE id = ?`,
      [name, logo_type || "", matches || 0, points || 0, goals || 0, conceded || 0, form || "", id]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ error: "Không tìm thấy đội để cập nhật" });
    }

    res.json({ success: true, message: "Cập nhật bảng xếp hạng thành công" });
  } catch (err) {
    console.error("❌ PUT /standings ERROR:", err.message);
    res.status(500).json({ error: "Lỗi khi cập nhật bảng xếp hạng: " + err.message });
  }
});

// DELETE /standings/:id - Delete team standing
app.delete("/standings/:id", authMiddleware, async (req, res) => {
  try {
    const { id } = req.params;

    await pool.execute(`DELETE FROM teams WHERE id = ?`, [id]);

    res.json({ success: true, message: "Xóa bảng xếp hạng thành công" });
  } catch (err) {
    console.error("❌ DELETE /standings ERROR:", err.message);
    res.status(500).json({ error: "Lỗi khi xóa bảng xếp hạng" });
  }
});

// ======================
// MATCHES
// ======================
app.get("/matches", async (req, res) => {
  try {
    console.log("📌 Fetching matches...");
    
    const [rows] = await pool.execute(`
      SELECT
        id,
        round,
        doi1,
        doi2,
        score,
        date,
        time,
        scorers1,
        scorers2,
        assists1,
        assists2,
        cards1,
        cards2
      FROM matches
      ORDER BY date DESC, time DESC
    `);

    console.log("✅ Matches fetched:", rows?.length || 0);
    res.json(rows || []);

  } catch (err) {
    console.error("❌ /matches ERROR:", err.code, "-", err.message);

    if (err.code === "ER_NO_SUCH_TABLE") {
      console.log("📝 Table 'matches' does not exist yet, returning empty array");
      return res.json([]);
    }

    console.log("⚠️ Returning empty matches array due to error");
    res.json([]);
  }
});

// ======================
// MATCH DETAIL
// ======================
app.get("/matches/:id", async (req, res) => {
  try {
    const { id } = req.params;

    const [rows] = await pool.execute(
      `
      SELECT *
      FROM matches
      WHERE id = ?
      `,
      [id]
    );

    if (rows.length === 0) {
      return res.status(404).json({
        message: "Không tìm thấy trận đấu",
      });
    }

    res.json(rows[0]);

  } catch (err) {
    console.error(err);

    res.status(500).json({
      message: "Server error",
    });
  }
});

// ======================
// ADD MATCH (ADMIN ONLY)
// ======================
app.post("/matches", authMiddleware, async (req, res) => {
  try {
    // Check if user is admin
    const user = await findUserByUsername(req.user.username);
    if (user.role !== 'admin') {
      return res.status(403).json({ message: 'Chỉ Admin mới có quyền' });
    }

    const { round, doi1, doi2, score, date, time } = req.body;

    if (!round || !doi1 || !doi2 || !date || !time) {
      return res.status(400).json({ message: 'Thiếu thông tin trận đấu' });
    }

    const [result] = await pool.execute(
      `
      INSERT INTO matches (round, doi1, doi2, score, date, time)
      VALUES (?, ?, ?, ?, ?, ?)
      `,
      [round, doi1, doi2, score || '0-0', date, time]
    );

    res.status(201).json({
      message: 'Thêm trận đấu thành công',
      match: {
        id: result.insertId,
        round,
        doi1,
        doi2,
        score: score || '0-0',
        date,
        time
      }
    });

  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});

// ======================
// UPDATE MATCH (ADMIN ONLY)
// ======================
app.put("/matches/:id", authMiddleware, async (req, res) => {
  try {
    // Check if user is admin
    const user = await findUserByUsername(req.user.username);
    if (user.role !== 'admin') {
      return res.status(403).json({ message: 'Chỉ Admin mới có quyền' });
    }

    const { id } = req.params;
    const { round, doi1, doi2, score, date, time } = req.body;

    let updateQuery = 'UPDATE matches SET ';
    const params = [];

    if (round !== undefined) {
      updateQuery += 'round = ?';
      params.push(round);
    }

    if (doi1 !== undefined) {
      if (params.length > 0) updateQuery += ', ';
      updateQuery += 'doi1 = ?';
      params.push(doi1);
    }

    if (doi2 !== undefined) {
      if (params.length > 0) updateQuery += ', ';
      updateQuery += 'doi2 = ?';
      params.push(doi2);
    }

    if (score !== undefined) {
      if (params.length > 0) updateQuery += ', ';
      updateQuery += 'score = ?';
      params.push(score);
    }

    if (date !== undefined) {
      if (params.length > 0) updateQuery += ', ';
      updateQuery += 'date = ?';
      params.push(date);
    }

    if (time !== undefined) {
      if (params.length > 0) updateQuery += ', ';
      updateQuery += 'time = ?';
      params.push(time);
    }

    if (params.length === 0) {
      return res.status(400).json({ message: 'Không có dữ liệu để cập nhật' });
    }

    updateQuery += ' WHERE id = ?';
    params.push(id);

    await pool.execute(updateQuery, params);
    res.json({ message: 'Cập nhật trận đấu thành công' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});

// ======================
// DELETE MATCH (ADMIN ONLY)
// ======================
app.delete("/matches/:id", authMiddleware, async (req, res) => {
  try {
    // Check if user is admin
    const user = await findUserByUsername(req.user.username);
    if (user.role !== 'admin') {
      return res.status(403).json({ message: 'Chỉ Admin mới có quyền' });
    }

    const { id } = req.params;

    // Check if match exists
    const [rows] = await pool.execute('SELECT id FROM matches WHERE id = ?', [id]);
    if (rows.length === 0) {
      return res.status(404).json({ message: 'Không tìm thấy trận đấu' });
    }

    // Delete related match events first
    await pool.execute('DELETE FROM match_events WHERE match_id = ?', [id]);

    // Delete the match
    await pool.execute('DELETE FROM matches WHERE id = ?', [id]);
    res.json({ message: 'Xóa trận đấu thành công' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});

// ==========================================
// ĐÃ SỬA: TOP SCORERS (VUA PHÁ LƯỚI TỪ BẢNG MATCH_EVENTS)
// ==========================================
app.get("/scorers", async (req, res) => {
  try {
    const [rows] = await pool.execute(`
      SELECT player_name, team_name, COUNT(*) AS total_goals 
      FROM match_events 
      WHERE event_type = 'goal' 
      GROUP BY player_name, team_name 
      ORDER BY total_goals DESC
      LIMIT 20
    `);
    res.json(rows || []);
  } catch (err) {
    console.error("❌ /scorers ERROR:", err.message);
    res.json([]);
  }
});

// ==========================================
// ĐÃ SỬA: TOP ASSISTS (KIẾN TẠO TỪ BẢNG MATCH_EVENTS)
// ==========================================
app.get("/assists", async (req, res) => {
  try {
    const [rows] = await pool.execute(`
      SELECT player_name, team_name, COUNT(*) AS total_assists 
      FROM match_events 
      WHERE event_type = 'assist' 
      GROUP BY player_name, team_name 
      ORDER BY total_assists DESC
      LIMIT 20
    `);
    res.json(rows || []);
  } catch (err) {
    console.error("❌ /assists ERROR:", err.message);
    res.json([]);
  }
});

// ==========================================
// ĐÃ SỬA: YELLOW CARDS (THẺ VÀNG TỪ BẢNG MATCH_EVENTS)
// ==========================================
app.get("/yellow-cards", async (req, res) => {
  try {
    const [rows] = await pool.execute(`
      SELECT player_name, team_name, COUNT(*) AS total_yellow 
      FROM match_events 
      WHERE event_type = 'yellow_card' 
      GROUP BY player_name, team_name 
      ORDER BY total_yellow DESC
      LIMIT 20
    `);
    res.json(rows || []);
  } catch (err) {
    console.error("❌ /yellow-cards ERROR:", err.message);
    res.json([]);
  }
});

// ==========================================
// ĐÃ SỬA: RED CARDS (THẺ ĐỎ TỪ BẢNG MATCH_EVENTS)
// ==========================================
app.get("/red-cards", async (req, res) => {
  try {
    const [rows] = await pool.execute(`
      SELECT player_name, team_name, COUNT(*) AS total_red 
      FROM match_events 
      WHERE event_type = 'red_card' 
      GROUP BY player_name, team_name 
      ORDER BY total_red DESC
      LIMIT 20
    `);
    res.json(rows || []);
  } catch (err) {
    console.error("❌ /red-cards ERROR:", err.message);
    res.json([]);
  }
});

// POST /match-events - Create new event (goal, assist, card)
app.post("/match-events", authMiddleware, async (req, res) => {
  try {
    const { match_id, player_name, team_name, event_type, minute } = req.body;

    console.log("📥 POST /match-events - Nhận dữ liệu:", { match_id, player_name, team_name, event_type, minute });

    if (!player_name || !team_name || !event_type) {
      return res.status(400).json({ error: "Thiếu thông tin bắt buộc: player_name, team_name, event_type" });
    }

    // Ensure numeric values
    const parsedMatchId = match_id ? parseInt(match_id) : null;
    const parsedMinute = minute !== null && minute !== undefined && minute !== "" ? parseInt(minute) : null;

    console.log("✅ Sau xử lý:", { parsedMatchId, player_name, team_name, event_type, parsedMinute });

    const [result] = await pool.execute(
      `INSERT INTO match_events (match_id, player_name, team_name, event_type, minute)
       VALUES (?, ?, ?, ?, ?)`,
      [parsedMatchId, player_name.trim(), team_name.trim(), event_type.trim(), parsedMinute]
    );

    res.json({ id: result.insertId, success: true, message: "Thêm sự kiện thành công" });
  } catch (err) {
    console.error("❌ POST /match-events ERROR:", err.message);
    console.error("Stack:", err.stack);
    res.status(500).json({ error: "Lỗi khi tạo sự kiện: " + err.message });
  }
});

// PUT /match-events/:id - Update event
app.put("/match-events/:id", authMiddleware, async (req, res) => {
  try {
    const { id } = req.params;
    const { match_id, player_name, team_name, event_type, minute } = req.body;

    console.log("📥 PUT /match-events/:id - Raw Data:", { id, match_id, player_name, team_name, event_type, minute, type_minute: typeof minute });

    if (!player_name || !team_name || !event_type) {
      return res.status(400).json({ error: "Thiếu thông tin bắt buộc: player_name, team_name, event_type" });
    }

    // Ensure numeric values
    const parsedMatchId = match_id ? parseInt(match_id) : null;
    const parsedMinute = minute !== null && minute !== undefined && minute !== "" ? parseInt(minute) : null;
    
    console.log("🔢 Parsed Values:", { parsedMatchId, parsedMinute, type_parsedMinute: typeof parsedMinute });

    const [result] = await pool.execute(
      `UPDATE match_events 
       SET match_id = ?, player_name = ?, team_name = ?, event_type = ?, minute = ?
       WHERE id = ?`,
      [parsedMatchId, player_name.trim(), team_name.trim(), event_type.trim(), parsedMinute, id]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ error: "Không tìm thấy sự kiện để cập nhật" });
    }

    res.json({ success: true, message: "Cập nhật sự kiện thành công" });
  } catch (err) {
    console.error("❌ PUT /match-events ERROR:", err.message);
    res.status(500).json({ error: "Lỗi khi cập nhật sự kiện: " + err.message });
  }
});

// DELETE /match-events/:id - Delete event
app.delete("/match-events/:id", authMiddleware, async (req, res) => {
  try {
    const { id } = req.params;

    await pool.execute(`DELETE FROM match_events WHERE id = ?`, [id]);

    res.json({ success: true, message: "Xóa sự kiện thành công" });
  } catch (err) {
    console.error("❌ DELETE /match-events ERROR:", err.message);
    res.status(500).json({ error: "Lỗi khi xóa sự kiện" });
  }
});

// Get all match events (for admin)
app.get("/match-events", authMiddleware, async (req, res) => {
  try {
    const { event_type } = req.query;
    let query = "SELECT * FROM match_events";
    const params = [];

    if (event_type) {
      query += " WHERE event_type = ?";
      params.push(event_type);
    }

    query += " ORDER BY id DESC LIMIT 100";
    const [rows] = await pool.execute(query, params);

    res.json(rows || []);
  } catch (err) {
    console.error("❌ GET /match-events ERROR:", err.message);
    res.json([]);
  }
});

// ======================
// MATCHES1 API (LỊCH THI ĐẤU - NEW SCHEMA)
// ======================

// Get all matches1
app.get("/matches1", async (req, res) => {
  try {
    const { tournamentId } = req.query;
    
    let query = "SELECT * FROM matches1";
    const params = [];

    if (tournamentId) {
      query += " WHERE tournament_id = ?";
      params.push(tournamentId);
    }

    query += " ORDER BY match_datetime DESC";

    const [rows] = await pool.execute(query, params);
    res.json(rows || []);
  } catch (err) {
    console.error("❌ /matches1 ERROR:", err.message);
    res.json([]);
  }
});

// Get matches1 by tournament
app.get("/matches1/tournament/:tournamentId", async (req, res) => {
  try {
    const { tournamentId } = req.params;

    const [rows] = await pool.execute(
      "SELECT * FROM matches1 WHERE tournament_id = ? ORDER BY match_datetime DESC",
      [tournamentId]
    );

    res.json(rows || []);
  } catch (err) {
    console.error("❌ /matches1/tournament ERROR:", err.message);
    res.json([]);
  }
});

// Get single match1 by ID
app.get("/matches1/:id", async (req, res) => {
  try {
    const { id } = req.params;

    const [rows] = await pool.execute(
      "SELECT * FROM matches1 WHERE id = ?",
      [id]
    );

    if (rows.length === 0) {
      return res.status(404).json({ message: "Match not found" });
    }

    res.json(rows[0]);
  } catch (err) {
    console.error("❌ /matches1/:id ERROR:", err.message);
    res.status(500).json({ message: "Server error" });
  }
});

// Create new match1 (ADMIN ONLY)
app.post("/matches1", authMiddleware, async (req, res) => {
  try {
    const user = await findUserByUsername(req.user.username);
    if (user.role !== 'admin') {
      return res.status(403).json({ message: 'Chỉ Admin mới có quyền' });
    }

    const { id, tournament_id, round_name, home_team, away_team, match_datetime, home_score, away_score, status } = req.body;

    if (!id || !tournament_id || !round_name || !home_team || !away_team || !match_datetime) {
      return res.status(400).json({ message: 'Thiếu thông tin trận đấu' });
    }

    await pool.execute(
      `INSERT INTO matches1 (id, tournament_id, round_name, home_team, away_team, match_datetime, home_score, away_score, status)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [id, tournament_id, round_name, home_team, away_team, match_datetime, home_score || null, away_score || null, status || 'SCHEDULED']
    );

    res.status(201).json({
      message: 'Tạo trận đấu thành công',
      match: { id, tournament_id, round_name, home_team, away_team, match_datetime, home_score, away_score, status: status || 'SCHEDULED' }
    });
  } catch (err) {
    console.error("❌ POST /matches1 ERROR:", err.message);
    res.status(500).json({ message: 'Server error' });
  }
});

// Update match1 (ADMIN ONLY)
app.put("/matches1/:id", authMiddleware, async (req, res) => {
  try {
    const user = await findUserByUsername(req.user.username);
    if (user.role !== 'admin') {
      return res.status(403).json({ message: 'Chỉ Admin mới có quyền' });
    }

    const { id } = req.params;
    const { round_name, home_team, away_team, home_score, away_score, match_datetime, status } = req.body;

    let updateQuery = 'UPDATE matches1 SET ';
    const params = [];

    if (round_name !== undefined) {
      updateQuery += 'round_name = ?';
      params.push(round_name);
    }

    if (home_team !== undefined) {
      if (params.length > 0) updateQuery += ', ';
      updateQuery += 'home_team = ?';
      params.push(home_team);
    }

    if (away_team !== undefined) {
      if (params.length > 0) updateQuery += ', ';
      updateQuery += 'away_team = ?';
      params.push(away_team);
    }

    if (home_score !== undefined) {
      if (params.length > 0) updateQuery += ', ';
      updateQuery += 'home_score = ?';
      params.push(home_score);
    }

    if (away_score !== undefined) {
      if (params.length > 0) updateQuery += ', ';
      updateQuery += 'away_score = ?';
      params.push(away_score);
    }

    if (match_datetime !== undefined) {
      if (params.length > 0) updateQuery += ', ';
      updateQuery += 'match_datetime = ?';
      params.push(match_datetime);
    }

    if (status !== undefined) {
      if (params.length > 0) updateQuery += ', ';
      updateQuery += 'status = ?';
      params.push(status);
    }

    if (params.length === 0) {
      return res.status(400).json({ message: 'Không có dữ liệu để cập nhật' });
    }

    updateQuery += ' WHERE id = ?';
    params.push(id);

    await pool.execute(updateQuery, params);
    res.json({ message: 'Cập nhật trận đấu thành công' });
  } catch (err) {
    console.error("❌ PUT /matches1 ERROR:", err.message);
    res.status(500).json({ message: 'Server error' });
  }
});

// Delete match1 (ADMIN ONLY)
app.delete("/matches1/:id", authMiddleware, async (req, res) => {
  try {
    const user = await findUserByUsername(req.user.username);
    if (user.role !== 'admin') {
      return res.status(403).json({ message: 'Chỉ Admin mới có quyền' });
    }

    const { id } = req.params;

    const [rows] = await pool.execute('SELECT id FROM matches1 WHERE id = ?', [id]);
    if (rows.length === 0) {
      return res.status(404).json({ message: 'Không tìm thấy trận đấu' });
    }

    await pool.execute('DELETE FROM matches1 WHERE id = ?', [id]);
    res.json({ message: 'Xóa trận đấu thành công' });
  } catch (err) {
    console.error("❌ DELETE /matches1 ERROR:", err.message);
    res.status(500).json({ message: 'Server error' });
  }
});

// ======================
// TEAM HISTORY (LỊCH SỬ GIẢI THƯỞNG ĐỘI)
// ======================
app.get("/team-history/:teamId", async (req, res) => {
  try {
    const { teamId } = req.params;
    const [rows] = await pool.execute(`
      SELECT id, team_id, year, prize, type, created_at
      FROM team_history
      WHERE team_id = ?
      ORDER BY year DESC, created_at DESC
    `, [teamId]);
    res.json(rows || []);
  } catch (err) {
    console.error(err);
    res.json([]);
  }
});

// GET tất cả team history
app.get("/team-history", async (req, res) => {
  try {
    const [rows] = await pool.execute(`
      SELECT h.id, h.team_id, h.year, h.prize, h.type, h.created_at, t.name as team_name
      FROM team_history h
      LEFT JOIN teams t ON h.team_id = t.id
      ORDER BY h.year DESC, h.created_at DESC
    `);
    res.json(rows || []);
  } catch (err) {
    console.error(err);
    res.json([]);
  }
});

// ADD team history (ADMIN ONLY)
app.post("/team-history", authMiddleware, async (req, res) => {
  try {
    const user = await findUserByUsername(req.user.username);
    if (user.role !== 'admin') {
      return res.status(403).json({ message: 'Chỉ Admin mới có quyền' });
    }

    const { team_id, year, prize, type } = req.body;

    if (!team_id || !year || !prize) {
      return res.status(400).json({ message: 'Thiếu thông tin giải thưởng' });
    }

    const [result] = await pool.execute(
      `INSERT INTO team_history (team_id, year, prize, type) VALUES (?, ?, ?, ?)`,
      [team_id, year, prize, type || 'gold']
    );

    res.status(201).json({
      message: 'Thêm giải thưởng thành công',
      history: {
        id: result.insertId,
        team_id,
        year,
        prize,
        type: type || 'gold'
      }
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});

// UPDATE team history (ADMIN ONLY)
app.put("/team-history/:id", authMiddleware, async (req, res) => {
  try {
    const user = await findUserByUsername(req.user.username);
    if (user.role !== 'admin') {
      return res.status(403).json({ message: 'Chỉ Admin mới có quyền' });
    }

    const { id } = req.params;
    const { year, prize, type } = req.body;

    let updateQuery = 'UPDATE team_history SET ';
    const params = [];

    if (year !== undefined) {
      updateQuery += 'year = ?';
      params.push(year);
    }

    if (prize !== undefined) {
      if (params.length > 0) updateQuery += ', ';
      updateQuery += 'prize = ?';
      params.push(prize);
    }

    if (type !== undefined) {
      if (params.length > 0) updateQuery += ', ';
      updateQuery += 'type = ?';
      params.push(type);
    }

    if (params.length === 0) {
      return res.status(400).json({ message: 'Không có dữ liệu để cập nhật' });
    }

    updateQuery += ' WHERE id = ?';
    params.push(id);

    await pool.execute(updateQuery, params);
    res.json({ message: 'Cập nhật giải thưởng thành công' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});

// DELETE team history (ADMIN ONLY)
app.delete("/team-history/:id", authMiddleware, async (req, res) => {
  try {
    const user = await findUserByUsername(req.user.username);
    if (user.role !== 'admin') {
      return res.status(403).json({ message: 'Chỉ Admin mới có quyền' });
    }

    const { id } = req.params;

    const [rows] = await pool.execute('SELECT id FROM team_history WHERE id = ?', [id]);
    if (rows.length === 0) {
      return res.status(404).json({ message: 'Không tìm thấy giải thưởng' });
    }

    await pool.execute('DELETE FROM team_history WHERE id = ?', [id]);
    res.json({ message: 'Xóa giải thưởng thành công' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});

// ======================
// TOURNAMENT REGISTRATION API
// ======================

// POST: Upload ảnh logo đội bóng cho đơn đăng ký
app.post("/upload-team-logo", upload.single("logo"), (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: 'Chưa chọn file logo' });
    }

    const fileUrl = `/uploads/team-logos/${req.file.filename}`;
    return res.json({ message: 'Upload thành công', url: fileUrl });
  } catch (err) {
    console.error('Upload logo error:', err);
    return res.status(500).json({ message: 'Lỗi upload logo' });
  }
});

// POST: Nộp đơn đăng ký giải đấu
app.post("/tournament-registrations", async (req, res) => {
  try {
    const {
      tournament_type,
      team_name,
      representative,
      phone,
      member_count,
      rep_identity_card,
      rep_birth_date,
      players,
      logo_url,
      payment_method,
      payment_code,
      registration_fee,
    } = req.body;

    if (!tournament_type || !team_name || !representative || !phone || !member_count || !players || players.length === 0) {
      return res.status(400).json({ message: 'Thiếu thông tin đăng ký' });
    }

    const selectedPaymentMethod = payment_method || 'cash';
    const momoTransactionCode = payment_code || null;
    const fee = parseInt(registration_fee, 10) || 500000;

    if (selectedPaymentMethod === 'momo' && !momoTransactionCode) {
      return res.status(400).json({ message: 'Vui lòng cung cấp mã giao dịch MoMo khi chọn phương thức MoMo' });
    }

    // Insert registration
    const [result] = await pool.execute(
      `INSERT INTO tournament_registrations 
       (tournament_type, team_name, representative, phone, member_count, rep_identity_card, rep_birth_date, logo_url, payment_method, payment_code, registration_fee, status) 
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'PENDING')`,
      [
        tournament_type,
        team_name,
        representative,
        phone,
        member_count,
        rep_identity_card || null,
        rep_birth_date || null,
        logo_url || null,
        selectedPaymentMethod,
        momoTransactionCode,
        fee,
      ]
    );

    const registrationId = result.insertId;

    // Insert players
    for (const player of players) {
      if (player.name && player.shirtNumber) {
        await pool.execute(
          `INSERT INTO tournament_players (registration_id, player_name, shirt_number) VALUES (?, ?, ?)`,
          [registrationId, player.name, player.shirtNumber]
        );
      }
    }

    res.status(201).json({
      message: 'Nộp đơn đăng ký thành công',
      registration: {
        id: registrationId,
        tournament_type,
        team_name,
        representative,
        phone,
        member_count,
        status: 'PENDING',
        registration_date: new Date()
      }
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Lỗi máy chủ' });
  }
});

// GET: Lấy tất cả đơn đăng ký
app.get("/tournament-registrations", async (req, res) => {
  try {
    const { status, tournament_type } = req.query;
    let query = 'SELECT * FROM tournament_registrations WHERE 1=1';
    const params = [];

    if (status) {
      query += ' AND status = ?';
      params.push(status);
    }

    if (tournament_type) {
      query += ' AND tournament_type = ?';
      params.push(tournament_type);
    }

    query += ' ORDER BY registration_date DESC';

    const [rows] = await pool.execute(query, params);
    res.json(rows || []);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Lỗi máy chủ' });
  }
});

// GET: Lấy chi tiết đơn đăng ký theo ID
app.get("/tournament-registrations/:id", async (req, res) => {
  try {
    const { id } = req.params;

    const [registrations] = await pool.execute('SELECT * FROM tournament_registrations WHERE id = ?', [id]);
    
    if (registrations.length === 0) {
      return res.status(404).json({ message: 'Không tìm thấy đơn đăng ký' });
    }

    const registration = registrations[0];

    // Get players
    const [players] = await pool.execute('SELECT * FROM tournament_players WHERE registration_id = ?', [id]);

    res.json({
      ...registration,
      players
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Lỗi máy chủ' });
  }
});

// GET: Lấy danh sách cầu thủ theo registration_id
app.get("/tournament-registrations/:id/players", async (req, res) => {
  try {
    const { id } = req.params;
    const [players] = await pool.execute('SELECT * FROM tournament_players WHERE registration_id = ? ORDER BY shirt_number', [id]);
    res.json(players || []);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Lỗi máy chủ' });
  }
});

// PUT: Cập nhật trạng thái đơn đăng ký (ADMIN ONLY)
app.put("/tournament-registrations/:id", authMiddleware, async (req, res) => {
  try {
    const user = await findUserByUsername(req.user.username);
    if (user.role !== 'admin') {
      return res.status(403).json({ message: 'Chỉ Admin mới có quyền' });
    }

    const { id } = req.params;
    const { status } = req.body;

    if (!status || !['PENDING', 'APPROVED', 'REJECTED'].includes(status)) {
      return res.status(400).json({ message: 'Trạng thái không hợp lệ' });
    }

    await pool.execute('UPDATE tournament_registrations SET status = ? WHERE id = ?', [status, id]);
    res.json({ message: 'Cập nhật trạng thái thành công', status });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Lỗi máy chủ' });
  }
});

// DELETE: Xóa đơn đăng ký (ADMIN ONLY)
app.delete("/tournament-registrations/:id", authMiddleware, async (req, res) => {
  try {
    const user = await findUserByUsername(req.user.username);
    if (user.role !== 'admin') {
      return res.status(403).json({ message: 'Chỉ Admin mới có quyền' });
    }

    const { id } = req.params;

    // Players sẽ tự động xóa do CASCADE
    await pool.execute('DELETE FROM tournament_registrations WHERE id = ?', [id]);
    res.json({ message: 'Xóa đơn đăng ký thành công' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Lỗi máy chủ' });
  }
});

// ======================
// INITIALIZE DATABASE
// ======================
async function initializeDatabase() {
  async function ensureColumnExists(table, column, definition) {
    const [existing] = await pool.execute(
      `SELECT COLUMN_NAME FROM INFORMATION_SCHEMA.COLUMNS WHERE TABLE_SCHEMA = DATABASE() AND TABLE_NAME = ? AND COLUMN_NAME = ?`,
      [table, column]
    );
    if (existing.length === 0) {
      await pool.execute(`ALTER TABLE \`${table}\` ADD COLUMN ${definition}`);
    }
  }

  // USERS
  await pool.execute(`
    CREATE TABLE IF NOT EXISTS users (
      id INT AUTO_INCREMENT PRIMARY KEY,
      username VARCHAR(50) NOT NULL UNIQUE,
      password VARCHAR(255) NOT NULL,
      full_name VARCHAR(100),
      role VARCHAR(20) DEFAULT 'user',
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )
  `);

  // TEAMS1 (NEW TABLE FOR DETAILED TEAM INFO)
  await pool.execute(`
    CREATE TABLE IF NOT EXISTS teams1 (
      id INT(11) NOT NULL AUTO_INCREMENT,
      name VARCHAR(150) NOT NULL UNIQUE,
      coach VARCHAR(100),
      stadium VARCHAR(150),
      logo VARCHAR(255),
      logo_type VARCHAR(50) DEFAULT 'academy',
      type_label VARCHAR(100),
      tournament_type VARCHAR(50) DEFAULT 'phuong' COMMENT 'phuong hoặc sinhvien',
      matches INT(11) DEFAULT 0,
      goals INT(11) DEFAULT 0,
      conceded INT(11) DEFAULT 0,
      points INT(11) DEFAULT 0,
      form VARCHAR(20) DEFAULT 'W-D-L',
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      PRIMARY KEY (id),
      KEY idx_tournament_type (tournament_type),
      KEY idx_name (name)
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4
  `);

  // PLAYERS1 (NEW TABLE FOR DETAILED PLAYER INFO)
  await pool.execute(`
    CREATE TABLE IF NOT EXISTS players1 (
      id INT(11) NOT NULL AUTO_INCREMENT,
      team_id INT(11) NOT NULL,
      name VARCHAR(100) NOT NULL,
      shirt_number INT(11),
      role VARCHAR(50) DEFAULT 'Cầu thủ',
      bio TEXT,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      PRIMARY KEY (id),
      CONSTRAINT fk_players1_team FOREIGN KEY (team_id) REFERENCES teams1(id) ON DELETE CASCADE,
      KEY idx_team_id (team_id),
      KEY idx_shirt_number (shirt_number)
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4
  `);

  // TEAM_HISTORY1 (NEW TABLE FOR DETAILED TEAM HISTORY)
  await pool.execute(`
    CREATE TABLE IF NOT EXISTS team_history1 (
      id INT(11) NOT NULL AUTO_INCREMENT,
      team_id INT(11) NOT NULL,
      year VARCHAR(10),
      prize VARCHAR(200) NOT NULL,
      type VARCHAR(20) DEFAULT 'gold' COMMENT 'gold, silver, bronze',
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      PRIMARY KEY (id),
      CONSTRAINT fk_history1_team FOREIGN KEY (team_id) REFERENCES teams1(id) ON DELETE CASCADE,
      KEY idx_team_id (team_id),
      KEY idx_year (year)
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4
  `);

  // TEAMS (OLD TABLE)
  await pool.execute(`
    CREATE TABLE IF NOT EXISTS teams (
      id INT AUTO_INCREMENT PRIMARY KEY,
      name VARCHAR(100) NOT NULL,
      logo VARCHAR(255) DEFAULT NULL,
      logo_type VARCHAR(50) DEFAULT 'academy',
      coach VARCHAR(100) DEFAULT NULL,
      stadium VARCHAR(150) DEFAULT NULL,
      type_label VARCHAR(100) DEFAULT NULL,
      tournament_type VARCHAR(50) DEFAULT 'phuong',
      matches INT DEFAULT 0,
      points INT DEFAULT 0,
      goals INT DEFAULT 0,
      conceded INT DEFAULT 0,
      form VARCHAR(20) DEFAULT '0-0-0',
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      KEY idx_tournament_type (tournament_type),
      KEY idx_points (points DESC)
    )
  `);

  // PLAYERS (Players for teams in DoiBong & ChiTietDoi)
  await pool.execute(`
    CREATE TABLE IF NOT EXISTS players (
      id INT AUTO_INCREMENT PRIMARY KEY,
      team_id INT NOT NULL,
      name VARCHAR(100) NOT NULL,
      shirt_number INT DEFAULT NULL,
      role VARCHAR(50) DEFAULT 'Cầu thủ',
      bio TEXT DEFAULT NULL,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      CONSTRAINT fk_players_team FOREIGN KEY (team_id) REFERENCES teams (id) ON DELETE CASCADE,
      KEY idx_team_id (team_id),
      KEY idx_shirt_number (shirt_number)
    )
  `);

  // MATCHES
  await pool.execute(`
    CREATE TABLE IF NOT EXISTS matches (
      id INT AUTO_INCREMENT PRIMARY KEY,
      round VARCHAR(100),
      doi1 VARCHAR(255),
      doi2 VARCHAR(255),
      score VARCHAR(20) DEFAULT '0-0',
      date DATE,
      time TIME,
      scorers1 JSON,
      scorers2 JSON,
      assists1 JSON,
      assists2 JSON,
      cards1 JSON,
      cards2 JSON,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )
  `);

  // MATCHES1 (LỊCH THI ĐẤU)
  await pool.execute(`
    CREATE TABLE IF NOT EXISTS matches1 (
      id VARCHAR(20) PRIMARY KEY,
      tournament_id VARCHAR(20) NOT NULL,
      round_name VARCHAR(50) NOT NULL,
      home_team VARCHAR(100) NOT NULL,
      away_team VARCHAR(100) NOT NULL,
      home_score INT DEFAULT NULL,
      away_score INT DEFAULT NULL,
      match_datetime DATETIME NOT NULL,
      status ENUM('SCHEDULED','LIVE','FINISHED') DEFAULT 'SCHEDULED',
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      KEY idx_tournament (tournament_id),
      KEY idx_status (status),
      KEY idx_datetime (match_datetime)
    )
  `);

  // MATCH EVENTS
  await pool.execute(`
    CREATE TABLE IF NOT EXISTS match_events (
      id INT AUTO_INCREMENT PRIMARY KEY,
      match_id INT DEFAULT NULL,
      player_name VARCHAR(100) NOT NULL,
      team_name VARCHAR(100) DEFAULT NULL,
      event_type VARCHAR(20) NOT NULL,
      minute INT DEFAULT NULL,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      KEY idx_match_id (match_id),
      KEY idx_event_type (event_type),
      KEY idx_player_name (player_name)
    )
  `);

  // TEAM HISTORY
  await pool.execute(`
    CREATE TABLE IF NOT EXISTS team_history (
      id INT AUTO_INCREMENT PRIMARY KEY,
      team_id INT DEFAULT NULL,
      year VARCHAR(10) NOT NULL,
      prize VARCHAR(150) NOT NULL,
      type VARCHAR(20) DEFAULT 'gold',
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      CONSTRAINT fk_history_team FOREIGN KEY (team_id) REFERENCES teams (id) ON DELETE CASCADE
    )
  `);

  // TOURNAMENT REGISTRATIONS
  await pool.execute(`
    CREATE TABLE IF NOT EXISTS tournament_registrations (
      id INT AUTO_INCREMENT PRIMARY KEY,
      tournament_type VARCHAR(20) NOT NULL,
      team_name VARCHAR(100) NOT NULL,
      representative VARCHAR(100) NOT NULL,
      phone VARCHAR(20) NOT NULL,
      member_count INT NOT NULL,
      rep_identity_card VARCHAR(20) DEFAULT NULL,
      rep_birth_date DATE DEFAULT NULL,
      logo_url VARCHAR(500) DEFAULT NULL,
      payment_method VARCHAR(30) NOT NULL DEFAULT 'cash',
      payment_code VARCHAR(100) DEFAULT NULL,
      registration_fee INT NOT NULL DEFAULT 500000,
      status ENUM('PENDING', 'APPROVED', 'REJECTED') DEFAULT 'PENDING',
      registration_date DATETIME DEFAULT CURRENT_TIMESTAMP,
      KEY idx_tournament_type (tournament_type),
      KEY idx_status (status),
      KEY idx_registration_date (registration_date)
    )
  `);

  // TOURNAMENT PLAYERS
  await pool.execute(`
    CREATE TABLE IF NOT EXISTS tournament_players (
      id INT AUTO_INCREMENT PRIMARY KEY,
      registration_id INT NOT NULL,
      player_name VARCHAR(100) NOT NULL,
      shirt_number INT NOT NULL,
      CONSTRAINT fk_players_registration FOREIGN KEY (registration_id) REFERENCES tournament_registrations (id) ON DELETE CASCADE,
      KEY idx_registration_id (registration_id)
    )
  `);

  // NEWS TABLE
  await pool.execute(`
    CREATE TABLE IF NOT EXISTS news (
      id INT AUTO_INCREMENT PRIMARY KEY,
      title VARCHAR(255) NOT NULL,
      description TEXT DEFAULT NULL,
      image_url VARCHAR(500) DEFAULT NULL,
      link_path VARCHAR(50) DEFAULT NULL,
      tag VARCHAR(20) DEFAULT 'NEW',
      category VARCHAR(50) NOT NULL DEFAULT 'Tất cả',
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      KEY idx_category (category),
      KEY idx_tag (tag),
      KEY idx_created_at (created_at)
    )
  `);

  // BREAKING NEWS TABLE
  await pool.execute(`
    CREATE TABLE IF NOT EXISTS breaking_news (
      id INT AUTO_INCREMENT PRIMARY KEY,
      content TEXT NOT NULL,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      KEY idx_created_at (created_at)
    )
  `);

  // Ensure legacy schema columns exist for news and breaking_news
  await ensureColumnExists('news', 'tag', "tag VARCHAR(20) NOT NULL DEFAULT 'NEW'");
  await ensureColumnExists('news', 'category', "category VARCHAR(50) NOT NULL DEFAULT 'Tất cả'");
  await ensureColumnExists('breaking_news', 'content', "content TEXT NOT NULL");
  await ensureColumnExists('tournament_registrations', 'logo_url', "logo_url VARCHAR(500) DEFAULT NULL");
  await ensureColumnExists('tournament_registrations', 'payment_method', "payment_method VARCHAR(30) NOT NULL DEFAULT 'cash'");
  await ensureColumnExists('tournament_registrations', 'payment_code', "payment_code VARCHAR(100) DEFAULT NULL");
  await ensureColumnExists('tournament_registrations', 'registration_fee', "registration_fee INT NOT NULL DEFAULT 500000");

  // CREATE ADMIN
  const [existingAdmin] = await pool.execute(
    `SELECT id FROM users WHERE username = ?`,
    ["loicute"]
  );

  if (existingAdmin.length === 0) {
    const hashedPassword = await bcrypt.hash("123456", 10);

    await pool.execute(
      `
      INSERT INTO users
      (username, password, full_name, role)
      VALUES (?, ?, ?, ?)
      `,
      [
        "loicute",
        hashedPassword,
        "Administrator",
        "admin",
      ]
    );

    console.log("✅ Admin account created: loicute / 123456");
  } else {
    console.log("✅ Admin account already exists: loicute");
  }

  // INSERT MOCK MATCHES DATA
  try {
    const [existingMatches] = await pool.execute("SELECT COUNT(*) as count FROM matches");
    if (existingMatches[0].count === 0) {
      await pool.execute(`
        INSERT INTO matches (round, doi1, doi2, score, date, time) VALUES
        ('Vòng 1', 'Trường Chinh', 'Duy Tân', '2-1', CURDATE(), '18:00:00'),
        ('Vòng 1', 'Ngô Mây', 'Quang Trung', '1-1', CURDATE(), '19:30:00'),
        ('Vòng 2', 'Lê Lợi', 'Nguyễn Trãi', '3-2', DATE_ADD(CURDATE(), INTERVAL 1 DAY), '18:00:00')
      `);
      console.log("✅ Mock matches data created");
    }
  } catch (err) {
    console.log("⚠️ Could not insert mock matches:", err.message);
  }

  // INSERT MOCK MATCH EVENTS DATA
  try {
    const [existingEvents] = await pool.execute("SELECT COUNT(*) as count FROM match_events");
    if (existingEvents[0].count === 0) {
      await pool.execute(`
        INSERT INTO match_events (match_id, player_name, team_name, event_type, minute) VALUES
        (1, 'Nguyễn Văn A', 'Trường Chinh', 'goal', 15),
        (1, 'Trần Văn B', 'Trường Chinh', 'goal', 45),
        (1, 'Phạm Văn C', 'Duy Tân', 'goal', 30),
        (1, 'Nguyễn Văn A', 'Trường Chinh', 'assist', 14),
        (1, 'Lê Văn D', 'Duy Tân', 'yellow_card', 20),
        (2, 'Hoàng Văn E', 'Ngô Mây', 'goal', 25),
        (2, 'Võ Văn F', 'Quang Trung', 'goal', 40),
        (2, 'Hoàng Văn E', 'Ngô Mây', 'assist', 24),
        (2, 'Võ Văn F', 'Quang Trung', 'yellow_card', 50),
        (3, 'Bùi Văn G', 'Lê Lợi', 'goal', 10),
        (3, 'Đặng Văn H', 'Lê Lợi', 'goal', 35),
        (3, 'Nguyễn Văn I', 'Lê Lợi', 'goal', 60),
        (3, 'Dương Văn J', 'Nguyễn Trãi', 'goal', 28),
        (3, 'Đinh Văn K', 'Nguyễn Trãi', 'goal', 55),
        (3, 'Bùi Văn G', 'Lê Lợi', 'assist', 9),
        (3, 'Dương Văn J', 'Nguyễn Trãi', 'assist', 27),
        (1, 'Nguyễn Văn L', 'Duy Tân', 'red_card', 70),
        (3, 'Đinh Văn K', 'Nguyễn Trãi', 'yellow_card', 45)
      `);
      console.log("✅ Mock match events data created");
    }
  } catch (err) {
    console.log("⚠️ Could not insert mock match events:", err.message);
  }

  // INSERT MOCK TEAM HISTORY DATA
  try {
    const [existingTeams] = await pool.execute("SELECT id FROM teams LIMIT 1");
    if (existingTeams.length > 0) {
      const [existingHistory] = await pool.execute("SELECT COUNT(*) as count FROM team_history");
      if (existingHistory[0].count === 0) {
        // Insert some teams first
        await pool.execute(`
          INSERT INTO teams (name, logo_type, matches, points, goals, conceded, form) VALUES
          ('Trường Chinh', 'academy', 5, 13, 12, 3, '3-1-1') ON DUPLICATE KEY UPDATE name=name
        `);

        const [teams] = await pool.execute("SELECT id FROM teams ORDER BY id LIMIT 1");
        if (teams.length > 0) {
          const teamId = teams[0].id;
          
          await pool.execute(`
            INSERT INTO team_history (team_id, year, prize, type) VALUES
            (?, '2026', 'Giải Vô Địch Kon Tum', 'gold'),
            (?, '2025', 'Huy Chương Bạc', 'silver'),
            (?, '2024', 'Huy Chương Đồng', 'bronze'),
            (?, '2023', 'Giải Vô Địch Khu Vực', 'gold'),
            (?, '2022', 'Giải Nhất Toàn Thành', 'gold')
          `, [teamId, teamId, teamId, teamId, teamId]);
          
          console.log("✅ Mock team history data created");
        }
      }
    }
  } catch (err) {
    console.log("⚠️ Could not insert mock team history:", err.message);
  }

  console.log("✅ Database initialized");
}

// ======================
// NEWS API ENDPOINTS
// ======================

// GET: Lấy tất cả tin tức
app.get("/news", async (req, res) => {
  try {
    const [rows] = await pool.execute(`
      SELECT id, title, description, image_url, link_path, tag, category, created_at
      FROM news
      ORDER BY created_at DESC
      LIMIT 20
    `);
    res.json(rows || []);
  } catch (err) {
    console.error("❌ GET /news ERROR:", err.message);
    res.status(500).json({ message: 'Server error' });
  }
});

// GET: Lấy tin tức theo danh mục
app.get("/news/category/:category", async (req, res) => {
  try {
    const { category } = req.params;
    const [rows] = await pool.execute(`
      SELECT id, title, description, image_url, link_path, tag, category, created_at
      FROM news
      WHERE category = ?
      ORDER BY created_at DESC
    `, [category]);
    res.json(rows || []);
  } catch (err) {
    console.error("❌ GET /news/category ERROR:", err.message);
    res.status(500).json({ message: 'Server error' });
  }
});

// POST: Tạo tin tức mới (Admin only)
app.post("/news", authMiddleware, async (req, res) => {
  try {
    const user = await findUserByUsername(req.user.username);
    if (user.role !== 'admin') {
      return res.status(403).json({ message: 'Chỉ Admin mới có quyền' });
    }

    const { title, description, image_url, link_path, tag, category } = req.body;

    if (!title || !description || !category) {
      return res.status(400).json({ message: 'Thiếu thông tin bắt buộc' });
    }

    const [result] = await pool.execute(`
      INSERT INTO news (title, description, image_url, link_path, tag, category)
      VALUES (?, ?, ?, ?, ?, ?)
    `, [title, description, image_url || null, link_path || null, tag || 'NEW', category]);

    res.status(201).json({
      message: 'Tạo tin tức thành công',
      id: result.insertId
    });
  } catch (err) {
    console.error("❌ POST /news ERROR:", err.message);
    res.status(500).json({ message: 'Server error' });
  }
});

// PUT: Cập nhật tin tức (Admin only)
app.put("/news/:id", authMiddleware, async (req, res) => {
  try {
    const user = await findUserByUsername(req.user.username);
    if (user.role !== 'admin') {
      return res.status(403).json({ message: 'Chỉ Admin mới có quyền' });
    }

    const { id } = req.params;
    const { title, description, image_url, link_path, tag, category } = req.body;

    const [existing] = await pool.execute('SELECT id FROM news WHERE id = ?', [id]);
    if (existing.length === 0) {
      return res.status(404).json({ message: 'Không tìm thấy tin tức' });
    }

    let updateQuery = 'UPDATE news SET ';
    const params = [];

    if (title !== undefined) {
      updateQuery += 'title = ?, ';
      params.push(title);
    }
    if (description !== undefined) {
      updateQuery += 'description = ?, ';
      params.push(description);
    }
    if (image_url !== undefined) {
      updateQuery += 'image_url = ?, ';
      params.push(image_url);
    }
    if (link_path !== undefined) {
      updateQuery += 'link_path = ?, ';
      params.push(link_path);
    }
    if (tag !== undefined) {
      updateQuery += 'tag = ?, ';
      params.push(tag);
    }
    if (category !== undefined) {
      updateQuery += 'category = ?, ';
      params.push(category);
    }

    // Remove trailing comma and space
    updateQuery = updateQuery.slice(0, -2);
    updateQuery += ' WHERE id = ?';
    params.push(id);

    await pool.execute(updateQuery, params);
    res.json({ message: 'Cập nhật tin tức thành công' });
  } catch (err) {
    console.error("❌ PUT /news ERROR:", err.message);
    res.status(500).json({ message: 'Server error' });
  }
});

// DELETE: Xóa tin tức (Admin only)
app.delete("/news/:id", authMiddleware, async (req, res) => {
  try {
    const user = await findUserByUsername(req.user.username);
    if (user.role !== 'admin') {
      return res.status(403).json({ message: 'Chỉ Admin mới có quyền' });
    }

    const { id } = req.params;

    const [existing] = await pool.execute('SELECT id FROM news WHERE id = ?', [id]);
    if (existing.length === 0) {
      return res.status(404).json({ message: 'Không tìm thấy tin tức' });
    }

    await pool.execute('DELETE FROM news WHERE id = ?', [id]);
    res.json({ message: 'Xóa tin tức thành công' });
  } catch (err) {
    console.error("❌ DELETE /news ERROR:", err.message);
    res.status(500).json({ message: 'Server error' });
  }
});

// ======================
// BREAKING NEWS API ENDPOINTS
// ======================

// GET: Lấy tất cả tin nóng (giới hạn 10 bản ghi gần nhất)
app.get("/breaking-news", async (req, res) => {
  try {
    const [rows] = await pool.execute(`
      SELECT id, content, created_at
      FROM breaking_news
      ORDER BY created_at DESC
      LIMIT 10
    `);
    res.json(rows || []);
  } catch (err) {
    console.error("❌ GET /breaking-news ERROR:", err.message);
    res.status(500).json({ message: 'Server error' });
  }
});

// POST: Tạo tin nóng mới (Admin only)
app.post("/breaking-news", authMiddleware, async (req, res) => {
  try {
    const user = await findUserByUsername(req.user.username);
    if (user.role !== 'admin') {
      return res.status(403).json({ message: 'Chỉ Admin mới có quyền' });
    }

    const { content } = req.body;

    if (!content) {
      return res.status(400).json({ message: 'Nội dung không được để trống' });
    }

    const [result] = await pool.execute(`
      INSERT INTO breaking_news (content)
      VALUES (?)
    `, [content]);

    res.status(201).json({
      message: 'Tạo tin nóng thành công',
      id: result.insertId
    });
  } catch (err) {
    console.error("❌ POST /breaking-news ERROR:", err.message);
    res.status(500).json({ message: 'Server error' });
  }
});

// DELETE: Xóa tin nóng (Admin only)
app.delete("/breaking-news/:id", authMiddleware, async (req, res) => {
  try {
    const user = await findUserByUsername(req.user.username);
    if (user.role !== 'admin') {
      return res.status(403).json({ message: 'Chỉ Admin mới có quyền' });
    }

    const { id } = req.params;

    const [existing] = await pool.execute('SELECT id FROM breaking_news WHERE id = ?', [id]);
    if (existing.length === 0) {
      return res.status(404).json({ message: 'Không tìm thấy tin nóng' });
    }

    await pool.execute('DELETE FROM breaking_news WHERE id = ?', [id]);
    res.json({ message: 'Xóa tin nóng thành công' });
  } catch (err) {
    console.error("❌ DELETE /breaking-news ERROR:", err.message);
    res.status(500).json({ message: 'Server error' });
  }
});

// ======================
// API FOR ĐỘI BÓNG & CHI TIẾT ĐỘI (DoiBong.jsx & ChiTietDoi.jsx)
// Sử dụng TEAMS1, PLAYERS1, TEAM_HISTORY1 TABLES
// ======================

// GET - Lấy danh sách tất cả đội bóng từ teams1 (phân biệt theo tournament_type)
app.get("/api/teams1", async (req, res) => {
  try {
    const { tournament_type } = req.query;
    let query = `
      SELECT 
        id, name, coach, stadium, logo, logo_type, type_label,
        tournament_type, matches, goals, conceded, points, form
      FROM teams1
    `;
    const params = [];

    if (tournament_type) {
      query += " WHERE tournament_type = ?";
      params.push(tournament_type);
    }

    query += " ORDER BY points DESC, (goals - conceded) DESC";

    const [rows] = await pool.execute(query, params);
    res.json(rows || []);
  } catch (err) {
    console.error("❌ GET /api/teams1 ERROR:", err.message);
    res.status(500).json({ message: 'Server error' });
  }
});

// GET - Lấy chi tiết 1 đội bóng từ teams1 (cho ChiTietDoi.jsx)
app.get("/api/teams1/:id", async (req, res) => {
  try {
    const { id } = req.params;

    // Lấy thông tin đội từ teams1
    const [teamRows] = await pool.execute(`
      SELECT 
        id, name, coach, stadium, logo, logo_type, type_label,
        tournament_type, matches, goals, conceded, points, form
      FROM teams1 WHERE id = ?
    `, [id]);

    if (teamRows.length === 0) {
      return res.status(404).json({ message: 'Không tìm thấy đội bóng' });
    }

    const team = teamRows[0];

    // Lấy danh sách cầu thủ từ players1
    const [players] = await pool.execute(`
      SELECT id, name, shirt_number, role, bio
      FROM players1 WHERE team_id = ?
      ORDER BY shirt_number ASC
    `, [id]);

    // Lấy lịch sử giải thưởng từ team_history1
    const [history] = await pool.execute(`
      SELECT id, year, prize, type
      FROM team_history1 WHERE team_id = ?
      ORDER BY year DESC
    `, [id]);

    res.json({
      ...team,
      players: players || [],
      history: history || []
    });
  } catch (err) {
    console.error("❌ GET /api/teams1/:id ERROR:", err.message);
    res.status(500).json({ message: 'Server error' });
  }
});

// GET - Lấy danh sách cầu thủ của 1 đội từ players1
app.get("/api/teams1/:id/players", async (req, res) => {
  try {
    const { id } = req.params;

    const [players] = await pool.execute(`
      SELECT id, name, shirt_number, role, bio
      FROM players1 WHERE team_id = ?
      ORDER BY shirt_number ASC
    `, [id]);

    res.json(players || []);
  } catch (err) {
    console.error("❌ GET /api/teams1/:id/players ERROR:", err.message);
    res.status(500).json({ message: 'Server error' });
  }
});

// GET - Lấy lịch sử giải thưởng của 1 đội từ team_history1
app.get("/api/teams1/:id/history", async (req, res) => {
  try {
    const { id } = req.params;

    const [history] = await pool.execute(`
      SELECT id, year, prize, type
      FROM team_history1 WHERE team_id = ?
      ORDER BY year DESC
    `, [id]);

    res.json(history || []);
  } catch (err) {
    console.error("❌ GET /api/teams1/:id/history ERROR:", err.message);
    res.status(500).json({ message: 'Server error' });
  }
});

// POST - Thêm cầu thủ mới vào players1 (Admin only)
app.post("/api/teams1/:id/players", authMiddleware, async (req, res) => {
  try {
    const user = await findUserByUsername(req.user.username);
    if (user.role !== 'admin') {
      return res.status(403).json({ message: 'Chỉ Admin mới có quyền' });
    }

    const { id } = req.params;
    const { name, shirt_number, role, bio } = req.body;

    if (!name || !shirt_number) {
      return res.status(400).json({ message: 'Thiếu tên cầu thủ hoặc số áo' });
    }

    const [result] = await pool.execute(
      `INSERT INTO players1 (team_id, name, shirt_number, role, bio)
       VALUES (?, ?, ?, ?, ?)`,
      [id, name, shirt_number, role || 'Cầu thủ', bio || null]
    );

    res.status(201).json({
      message: 'Thêm cầu thủ thành công',
      player: {
        id: result.insertId,
        name,
        shirt_number,
        role: role || 'Cầu thủ',
        bio: bio || null
      }
    });
  } catch (err) {
    console.error("❌ POST /api/teams1/:id/players ERROR:", err.message);
    res.status(500).json({ message: 'Server error' });
  }
});

// POST - Thêm đội bóng mới vào teams1 (Admin only)
app.post("/api/teams1", authMiddleware, async (req, res) => {
  try {
    const user = await findUserByUsername(req.user.username);
    if (user.role !== 'admin') {
      return res.status(403).json({ message: 'Chỉ Admin mới có quyền' });
    }

    const { name, coach, stadium, logo, logo_type, type_label, tournament_type } = req.body;

    if (!name || !tournament_type) {
      return res.status(400).json({ message: 'Thiếu tên đội hoặc loại giải' });
    }

    const [result] = await pool.execute(
      `INSERT INTO teams1 (name, coach, stadium, logo, logo_type, type_label, tournament_type)
       VALUES (?, ?, ?, ?, ?, ?, ?)`,
      [name, coach || null, stadium || null, logo || null, logo_type || 'academy', type_label || null, tournament_type]
    );

    res.status(201).json({
      message: 'Thêm đội bóng thành công',
      team: {
        id: result.insertId,
        name,
        coach,
        stadium,
        logo,
        logo_type: logo_type || 'academy',
        type_label,
        tournament_type,
        matches: 0,
        goals: 0,
        conceded: 0,
        points: 0,
        form: 'W-D-L'
      }
    });
  } catch (err) {
    console.error("❌ POST /api/teams1 ERROR:", err.message);
    res.status(500).json({ message: 'Server error' });
  }
});

// POST - Tự động tạo / cập nhật đội bóng từ đơn đăng ký giải đấu (Admin only)
app.post("/api/teams1/from-registration", authMiddleware, async (req, res) => {
  try {
    const user = await findUserByUsername(req.user.username);
    if (!user) {
      return res.status(401).json({ message: 'Người dùng không tồn tại' });
    }
    if (user.role !== 'admin') {
      return res.status(403).json({ message: 'Chỉ Admin mới có quyền' });
    }

    const {
      team_name,
      name,
      tournament_type,
      representative,
      logo_url,
      type_label,
      logo,
      players
    } = req.body;

    const teamName = team_name || name;
    const tournamentType = tournament_type || req.body.tournamentType;
    const coach = representative || req.body.representative || null;
    const teamLogo = logo_url || logo || null;

    if (!teamName || !tournamentType) {
      return res.status(400).json({ message: 'Thiếu tên đội hoặc loại giải' });
    }

    const [existingTeams] = await pool.execute('SELECT * FROM teams1 WHERE name = ?', [team_name]);
    let teamId;
    let teamData;

    if (existingTeams.length > 0) {
      teamId = existingTeams[0].id;
      await pool.execute(
        `UPDATE teams1 SET coach = ?, stadium = ?, logo = ?, logo_type = ?, type_label = ?, tournament_type = ? WHERE id = ?`,
        [
          coach || existingTeams[0].coach,
          existingTeams[0].stadium,
          teamLogo || existingTeams[0].logo,
          existingTeams[0].logo_type || 'academy',
          type_label || existingTeams[0].type_label,
          tournamentType,
          teamId
        ]
      );
      const [updated] = await pool.execute('SELECT * FROM teams1 WHERE id = ?', [teamId]);
      teamData = updated[0];
    } else {
      const [insertResult] = await pool.execute(
        `INSERT INTO teams1 (name, coach, stadium, logo, logo_type, type_label, tournament_type)
         VALUES (?, ?, ?, ?, ?, ?, ?)`,
        [teamName, coach, null, teamLogo, 'academy', type_label || null, tournamentType]
      );
      teamId = insertResult.insertId;
      const [created] = await pool.execute('SELECT * FROM teams1 WHERE id = ?', [teamId]);
      teamData = created[0];
    }

    if (Array.isArray(players) && players.length > 0) {
      for (const player of players) {
        const playerName = player.player_name || player.name || player.playerName || null;
        const shirtNumber = player.shirt_number || player.shirtNumber || player.shirt || null;

        if (!playerName || shirtNumber == null) continue;

        const [existingPlayers] = await pool.execute(
          'SELECT id FROM players1 WHERE team_id = ? AND shirt_number = ?',
          [teamId, shirtNumber]
        );

        if (existingPlayers.length === 0) {
          await pool.execute(
            `INSERT INTO players1 (team_id, name, shirt_number, role, bio)
             VALUES (?, ?, ?, ?, ?)`,
            [teamId, playerName, shirtNumber, 'Cầu thủ', null]
          );
        }
      }
    }

    res.status(200).json({ message: 'Đã lưu đội bóng từ đơn đăng ký', team: teamData });
  } catch (err) {
    console.error("❌ POST /api/teams1/from-registration ERROR:", err.message);
    res.status(500).json({ message: 'Server error' });
  }
});

// PUT - Cập nhật đội bóng trong teams1 (Admin only)
app.put("/api/teams1/:id", authMiddleware, async (req, res) => {
  try {
    const user = await findUserByUsername(req.user.username);
    if (user.role !== 'admin') {
      return res.status(403).json({ message: 'Chỉ Admin mới có quyền' });
    }

    const { id } = req.params;
    const { name, coach, stadium, logo, logo_type, type_label, tournament_type, matches, goals, conceded, points, form } = req.body;

    let updateQuery = 'UPDATE teams1 SET ';
    const params = [];

    if (name !== undefined) {
      updateQuery += 'name = ?, ';
      params.push(name);
    }
    if (coach !== undefined) {
      updateQuery += 'coach = ?, ';
      params.push(coach);
    }
    if (stadium !== undefined) {
      updateQuery += 'stadium = ?, ';
      params.push(stadium);
    }
    if (logo !== undefined) {
      updateQuery += 'logo = ?, ';
      params.push(logo);
    }
    if (logo_type !== undefined) {
      updateQuery += 'logo_type = ?, ';
      params.push(logo_type);
    }
    if (type_label !== undefined) {
      updateQuery += 'type_label = ?, ';
      params.push(type_label);
    }
    if (tournament_type !== undefined) {
      updateQuery += 'tournament_type = ?, ';
      params.push(tournament_type);
    }
    if (matches !== undefined) {
      updateQuery += 'matches = ?, ';
      params.push(matches);
    }
    if (goals !== undefined) {
      updateQuery += 'goals = ?, ';
      params.push(goals);
    }
    if (conceded !== undefined) {
      updateQuery += 'conceded = ?, ';
      params.push(conceded);
    }
    if (points !== undefined) {
      updateQuery += 'points = ?, ';
      params.push(points);
    }
    if (form !== undefined) {
      updateQuery += 'form = ?, ';
      params.push(form);
    }

    if (params.length === 0) {
      return res.status(400).json({ message: 'Không có dữ liệu để cập nhật' });
    }

    // Remove trailing comma
    updateQuery = updateQuery.slice(0, -2);
    updateQuery += ' WHERE id = ?';
    params.push(id);

    await pool.execute(updateQuery, params);
    res.json({ message: 'Cập nhật đội bóng thành công' });
  } catch (err) {
    console.error("❌ PUT /api/teams1/:id ERROR:", err.message);
    res.status(500).json({ message: 'Server error' });
  }
});

// DELETE - Xóa đội bóng khỏi teams1 (Admin only)
app.delete("/api/teams1/:id", authMiddleware, async (req, res) => {
  try {
    const user = await findUserByUsername(req.user.username);
    if (user.role !== 'admin') {
      return res.status(403).json({ message: 'Chỉ Admin mới có quyền' });
    }

    const { id } = req.params;

    const [existing] = await pool.execute('SELECT id FROM teams1 WHERE id = ?', [id]);
    if (existing.length === 0) {
      return res.status(404).json({ message: 'Không tìm thấy đội bóng' });
    }

    // Players1 và team_history1 sẽ tự động xóa do CASCADE
    await pool.execute('DELETE FROM teams1 WHERE id = ?', [id]);
    res.json({ message: 'Xóa đội bóng thành công' });
  } catch (err) {
    console.error("❌ DELETE /api/teams1/:id ERROR:", err.message);
    res.status(500).json({ message: 'Server error' });
  }
});

// POST - Thêm giải thưởng mới vào team_history1 (Admin only)
app.post("/api/teams1/:id/history", authMiddleware, async (req, res) => {
  try {
    const user = await findUserByUsername(req.user.username);
    if (user.role !== 'admin') {
      return res.status(403).json({ message: 'Chỉ Admin mới có quyền' });
    }

    const { id } = req.params;
    const { year, prize, type } = req.body;

    if (!year || !prize) {
      return res.status(400).json({ message: 'Thiếu năm hoặc tên giải thưởng' });
    }

    const [result] = await pool.execute(
      `INSERT INTO team_history1 (team_id, year, prize, type)
       VALUES (?, ?, ?, ?)`,
      [id, year, prize, type || 'gold']
    );

    res.status(201).json({
      message: 'Thêm giải thưởng thành công',
      history: {
        id: result.insertId,
        year,
        prize,
        type: type || 'gold'
      }
    });
  } catch (err) {
    console.error("❌ POST /api/teams1/:id/history ERROR:", err.message);
    res.status(500).json({ message: 'Server error' });
  }
});

// ======================
// START SERVER
// ======================
const PORT = process.env.PORT || 3001;

initializeDatabase()
  .then(() => {
    app.listen(PORT, () => {
      console.log(
        `🚀 Server running at http://localhost:${PORT}`
      );
    });
  })
  .catch((err) => {
    console.error("❌ Database init error:", err);
  });

module.exports = app;