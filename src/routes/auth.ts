import express from 'express';
import { prisma } from '../utils/prisma';
import { hashPassword, comparePassword, generateToken } from '../utils/auth';
import { AuthRequest } from '../types/authRequest';

const router = express.Router();

// Register
// router.post('/register', async (req, res) => {
//   const { name, email, password, role, organizationId } = req.body;

//   const existing = await prisma.user.findUnique({ where: { email } });
//   if (existing) return res.status(400).json({ error: 'Email already exists' });

//   const hashed = await hashPassword(password);

//   const user = await prisma.user.create({
//     data: { name, email, password: hashed, role, organizationId }
//   });

//   res.json({ user });
// });

router.post("/register", async (req, res) => {
  try {
    const { name, email, password, organizationName } = req.body;

    if (!email || !password || !organizationName) {
      return res.status(400).json({
        message: "Email, password and organization name are required",
      });
    }

    // Check if user already exists
    const existingUser = await prisma.user.findUnique({
      where: { email },
    });

    if (existingUser) {
      return res.status(409).json({
        message: "User already exists",
      });
    }

    const hashedPassword = await hashPassword(password);

    const user = await prisma.user.create({
      data: {
        name,
        email,
        password: hashedPassword,
        role: "ORG_ADMIN",
        organization: {
          create: {
            name: organizationName,
          },
        },
      },
      include: {
        organization: true,
      },
    });

    return res.status(201).json({
      message: "Registration successful",
      user: {
        id: user.id,
        email: user.email,
        role: user.role,
        organization: user.organization,
      },
    });
  } catch (error) {
    console.error("REGISTER ERROR:", error);
    return res.status(500).json({
      message: "Internal server error",
    });
  }
});

// Login
// router.post('/login', async (req, res) => {
//   const { email, password } = req.body;

//   const user = await prisma.user.findUnique({ where: { email } });
//   if (!user) return res.status(400).json({ error: 'Invalid credentials' });

//   const valid = await comparePassword(password, user.password);
//   if (!valid) return res.status(400).json({ error: 'Invalid credentials' });

//   const token = generateToken({  id: user.id,
//   email: user.email,
//   role: user.role,
//   organizationId: user.organizationId, });

//   res.json({ token, user });
// });

router.post("/login", async (req, res) => {
  console.log("Login request body:", req.body);

  const { email, password } = req.body;

  const user = await prisma.user.findUnique({ where: { email } });
  console.log("Found user:", user);

  if (!user) {
    return res.status(400).json({ message: "User not found" });
  }

  const isMatch = await comparePassword(password, user.password);
  console.log("Password match:", isMatch);

  if (!isMatch) {
    return res.status(400).json({ message: "Invalid credentials" });
  }

  // generate token
  const token = generateToken({ id: user.id, role: user.role });
  res.json({ user: { id: user.id, email: user.email, role: user.role }, token });
});


// Protected route example
router.get('/me', (req: AuthRequest, res) => {
   res.status(200).json({
    message: "You have access to this protected route",
    user: req.user,
  });
});



export default router;
