import express, { json, urlencoded } from 'express';
import cors from 'cors';
import blogRouter from './routes/blog.routes.js';
import userRouter from './routes/user.routes.js';

const app = express();

// Middlewares
app.use(cors({ origin: '*' }));
app.use(json());
app.use(urlencoded({ extended: true }));

app.use('/api/v1/blogs', blogRouter);
app.use('/api/v1/user', userRouter);

export default app;
