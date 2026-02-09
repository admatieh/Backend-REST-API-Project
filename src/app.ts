import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import authorRoutes from './routes/author.routes';
import postRoutes from './routes/post.routes';
import { errorHandler } from './middlewares/error.middleware';

const app = express();

// Middleware
app.use(helmet());
app.use(cors());
app.use(morgan('dev'));
app.use(express.json());

// Routes
app.use('/api/authors', authorRoutes);
app.use('/api/posts', postRoutes);

// Database Connection Check (Optional, ensures app doesn't start processing requests until DB is ready if handled in server.ts)

// Root Endpoint
app.get('/', (req, res) => {
    res.json({ message: 'Blog Platform API is running' });
});

// Error Handling
app.use(errorHandler);

export default app;
