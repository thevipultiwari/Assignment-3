import { enrollments } from '../models/enrollmentModel.js';
import { lessons } from '../models/lessonModel.js';

export const getLessons = (req, res) => {
    const courseId = parseInt(req.params.courseId);
    
  
    const userId = parseInt(req.query.userId);

    if (!userId) {
        return res.status(401).json({ 
            error: "Unauthorized: Please provide userId (e.g., ?userId=1)" 
        });
    }


    const isEnrolled = enrollments.find(e => e.userId === userId && e.courseId === courseId);

    if (!isEnrolled) {
        return res.status(403).json({
            error: "Forbidden: You do not have access to this course."
        });
    }

    const courseLessons = lessons.filter(l => l.courseId === courseId);

    res.status(200).json({
        courseId,
        count: courseLessons.length,
        lessons: courseLessons
    });
};