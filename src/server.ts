import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import authRoutes from './routes/auth';
import adminRoutes from './routes/admin';
import aiRoutes from './routes/ai';

dotenv.config();

export const app = express();

app.use(
  cors({
    origin: "http://localhost:3000", // allow frontend origin only
    credentials: true,               // allow cookies/credentials
  })
);
app.use(express.json());

// Public route
app.get('/', (_req, res) => {
  res.send('SmartDesk Backend Running!');
});

// Auth routes
app.use('/api/auth', authRoutes);

// admin routes
app.use("/api/admin", adminRoutes);

// ai routes
app.use("/api/ai", aiRoutes);

// only start listening if not in test environment
if (process.env.NODE_ENV !== "test") {
  app.listen(4000, () => {
    console.log("Server running on port 4000");
  });
}
