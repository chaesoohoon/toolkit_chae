import { illustratorLessons } from './lessonsIllustrator.js';
import { otherLessons } from './lessonsOther.js';
import { photoshopLessons } from './lessonsPhotoshop.js';

export const lessonFields = ['포토샵', '일러스트', '책 만들기', '영상', 'AI', '웹', '실무'];

export const lessons = [...photoshopLessons, ...illustratorLessons, ...otherLessons].sort(
  (a, b) => lessonFields.indexOf(a.field) - lessonFields.indexOf(b.field) || a.order - b.order,
);

export const getLesson = (id) => lessons.find((lesson) => lesson.id === id);

export const starterLessonIds = ['ps-first-day', 'ai-first-house', 'ai-image-first', 'ae-bouncing-ball', 'id-bookk-publish', 'web-intro-site'];
