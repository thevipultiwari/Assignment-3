import express from 'express';
import { getLessons } from '../controllers/courseController.js';

const router = express.Router();


router.get('/:courseId/lessons', getLessons);

export default router;