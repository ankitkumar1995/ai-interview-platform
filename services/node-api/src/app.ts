import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import cookieParser from 'cookie-parser';
import rateLimit from 'express-rate-limit';
import authRoutes from './modules/auth/auth.routes';
import userRoutes from './modules/users/user.routes';
import uploadRoutes from './modules/uploads/upload.routes';
import resumeRoutes from './modules/resumes/resume.routes';
import interviewRoutes from './modules/interviews/interview.routes';

// Initialize Express app
const app = express();

// Middleware setup
// Parse JSON bodies with a size limit of 10mb
app.use(express.json());

// Enable CORS for requests from http://localhost:3000 and allow credentials (cookies)
app.use(
  cors({
    origin: 'http://localhost:3000',
    credentials: true,
  }),
);
// Use Helmet to set various HTTP headers for security
// This helps protect the app from some well-known web vulnerabilities by setting appropriate HTTP headers
app.use(helmet());

// Parse cookies from incoming requests
// This allows the app to read cookies sent by the client, which is essential for handling sessions and authentication
app.use(cookieParser());

// Rate limiting middleware to limit repeated requests to public APIs and/or endpoints such as password reset
app.use(
  rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 100,
  }),
);

// Health check endpoint to verify that the API is running and healthy
app.get('/health', (_req, res) => {
  res.json({
    success: true,
    message: 'Node API healthy',
  });
});

app.use('/api/v1/auth', authRoutes);

app.use('/api/v1/users', userRoutes);
app.use('/api/v1/uploads', uploadRoutes);
app.use('/api/v1/resumes', resumeRoutes);
app.use('/api/v1/interviews', interviewRoutes);
export default app;
