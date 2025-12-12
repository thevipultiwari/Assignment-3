import express from 'express';
import logger from './middleware/logger.js';
import courseRoutes from './routes/CourseRoutes.js';

const app = express();
const PORT = 3000;

// Middleware
app.use(express.json());
app.use(logger);

// Routes
// We mount the routes at '/courses'. 
app.use('/courses', courseRoutes);

app.listen(PORT, () => {
    console.log(`Assignment 3 Server running on http://localhost:${PORT}`);
});