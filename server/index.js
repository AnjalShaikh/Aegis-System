import cors from "cors";
import dotenv from "dotenv";
import express from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { randomUUID } from "crypto";
import { promises as fs } from "fs";
import path from "path";
import { fileURLToPath } from "url";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;
const JWT_SECRET = process.env.JWT_SECRET || "aegis-dev-secret-key";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const dataDir = path.join(__dirname, "data");
const usersFilePath = path.join(dataDir, "users.json");

app.use(
  cors({
    origin: process.env.CORS_ORIGIN || "http://localhost:5173",
  }),
);
app.use(express.json());

async function ensureUsersFile() {
  await fs.mkdir(dataDir, { recursive: true });

  try {
    await fs.access(usersFilePath);
  } catch {
    await fs.writeFile(usersFilePath, JSON.stringify([], null, 2), "utf-8");
  }
}

async function readUsers() {
  await ensureUsersFile();
  const raw = await fs.readFile(usersFilePath, "utf-8");
  return JSON.parse(raw);
}

async function writeUsers(users) {
  await fs.writeFile(usersFilePath, JSON.stringify(users, null, 2), "utf-8");
}

function createPublicUser(user) {
  return {
    id: user.id,
    fullName: user.fullName,
    email: user.email,
    createdAt: user.createdAt,
  };
}

app.get("/api/health", (_req, res) => {
  res.json({ ok: true, service: "aegis-auth-api" });
});

app.post("/api/auth/signup", async (req, res) => {
  try {
    const { fullName, email, password, confirmPassword } = req.body;

    if (!fullName || !email || !password || !confirmPassword) {
      return res.status(400).json({ message: "All fields are required." });
    }

    if (password.length < 8) {
      return res
        .status(400)
        .json({ message: "Password must be at least 8 characters long." });
    }

    if (password !== confirmPassword) {
      return res.status(400).json({ message: "Passwords do not match." });
    }

    const normalizedEmail = String(email).trim().toLowerCase();
    const users = await readUsers();
    const existingUser = users.find((user) => user.email === normalizedEmail);

    if (existingUser) {
      return res
        .status(409)
        .json({ message: "An account with this email already exists." });
    }

    const passwordHash = await bcrypt.hash(password, 10);

    const newUser = {
      id: randomUUID(),
      fullName: String(fullName).trim(),
      email: normalizedEmail,
      passwordHash,
      createdAt: new Date().toISOString(),
    };

    users.push(newUser);
    await writeUsers(users);

    const token = jwt.sign(
      { userId: newUser.id, email: newUser.email },
      JWT_SECRET,
      { expiresIn: "1d" },
    );

    return res.status(201).json({
      message: "Signup successful.",
      token,
      user: createPublicUser(newUser),
    });
  } catch {
    return res.status(500).json({ message: "Something went wrong." });
  }
});

app.post("/api/auth/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: "Email and password are required." });
    }

    const normalizedEmail = String(email).trim().toLowerCase();
    const users = await readUsers();
    const user = users.find((entry) => entry.email === normalizedEmail);

    if (!user) {
      return res.status(401).json({ message: "Invalid email or password." });
    }

    const isPasswordValid = await bcrypt.compare(password, user.passwordHash);
    if (!isPasswordValid) {
      return res.status(401).json({ message: "Invalid email or password." });
    }

    const token = jwt.sign({ userId: user.id, email: user.email }, JWT_SECRET, {
      expiresIn: "1d",
    });

    return res.json({
      message: "Login successful.",
      token,
      user: createPublicUser(user),
    });
  } catch {
    return res.status(500).json({ message: "Something went wrong." });
  }
});

app.get("/api/admin/users", async (req, res) => {
  try {
    const users = await readUsers();
    const publicUsers = users.map((u) => ({
      id: u.id,
      name: u.fullName,
      email: u.email,
      createdAt: u.createdAt,
      active: u.active !== undefined ? u.active : true, // default active if not set
    }));
    return res.json(publicUsers);
  } catch {
    return res.status(500).json({ message: "Failed to fetch users." });
  }
});


app.patch("/api/admin/users/:id/:action", async (req, res) => {
  try {
    const { id, action } = req.params;

    if (!["activate", "deactivate"].includes(action)) {
      return res.status(400).json({ message: "Invalid action." });
    }

    const users = await readUsers();
    const index = users.findIndex((u) => u.id === id);

    if (index === -1) {
      return res.status(404).json({ message: "User not found." });
    }

    users[index].active = action === "activate";
    await writeUsers(users);

    return res.json({ message: `User ${action}d successfully.` });
  } catch {
    return res.status(500).json({ message: "Something went wrong." });
  }
});


app.delete("/api/admin/users/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const users = await readUsers();
    const filtered = users.filter((u) => u.id !== id);

    if (filtered.length === users.length) {
      return res.status(404).json({ message: "User not found." });
    }

    await writeUsers(filtered);
    return res.json({ message: "User deleted successfully." });
  } catch {
    return res.status(500).json({ message: "Something went wrong." });
  }

});
app.listen(PORT, () => {
  console.log(`Auth backend running on http://localhost:${PORT}`);
});
