import express, { Request, Response } from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI } from '@google/genai';
import dotenv from 'dotenv';
import { SEED_COURSES, SEED_USERS, SEED_SKILLS, SEED_ENROLLMENTS, SEED_CERTIFICATES, SEED_USER_SKILLS } from './src/data/seedData';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// In-memory backing state for fast responsive API responses with initial seed data
let courses = [...SEED_COURSES];
let users = [...SEED_USERS].map(u => {
  if (u.id === 'usr-emp-1' || u.name === 'Alex Morgan') {
    return { ...u, name: 'Jagan Sakthivel', email: 'jagansakthi45@gmail.com' };
  }
  return u;
});
let enrollments = [...SEED_ENROLLMENTS];
let certificates = [...SEED_CERTIFICATES].map(c => {
  if (c.userId === 'usr-emp-1' || c.userName === 'Alex Morgan') {
    return { ...c, userName: 'Jagan Sakthivel' };
  }
  return c;
});
let userSkills = { ...SEED_USER_SKILLS };
let assessments: any[] = [];

// Lazy-initialized Gemini AI Client
let aiClient: GoogleGenAI | null = null;
function getAI(): GoogleGenAI | null {
  if (!aiClient && process.env.GEMINI_API_KEY) {
    aiClient = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
  }
  return aiClient;
}

async function startServer() {
  const app = express();
  const PORT = 3000;

  // Middlewares
  app.use(express.json());

  // ==========================================
  // REST API ROUTES
  // ==========================================

  // Health check
  app.get('/api/health', (req: Request, res: Response) => {
    res.json({
      status: 'healthy',
      timestamp: new Date().toISOString(),
      version: '1.0.0',
      database: 'Firestore (ai-studio-120e13a7-798d-4f14-91da-5304dd2a1c51)',
      geminiConfigured: Boolean(process.env.GEMINI_API_KEY)
    });
  });

  // --- Courses ---
  app.get('/api/courses', (req: Request, res: Response) => {
    const { category, difficulty, search } = req.query;
    let filtered = [...courses];

    if (category && category !== 'All') {
      filtered = filtered.filter(c => c.category === category);
    }
    if (difficulty && difficulty !== 'All') {
      filtered = filtered.filter(c => c.difficulty === difficulty);
    }
    if (search && typeof search === 'string') {
      const q = search.toLowerCase();
      filtered = filtered.filter(c => 
        c.title.toLowerCase().includes(q) || 
        c.description.toLowerCase().includes(q)
      );
    }

    res.json({ success: true, count: filtered.length, data: filtered });
  });

  app.get('/api/courses/:id', (req: Request, res: Response) => {
    const course = courses.find(c => c.id === req.params.id);
    if (!course) {
      return res.status(404).json({ success: false, error: 'Course not found' });
    }
    res.json({ success: true, data: course });
  });

  app.post('/api/courses', (req: Request, res: Response) => {
    const { title, description, category, difficulty, durationHours, instructorId, modules, quiz } = req.body;

    if (!title || !description || !category) {
      return res.status(400).json({ success: false, error: 'Missing required course fields' });
    }

    const newCourse = {
      id: `crs-${Date.now()}`,
      title,
      description,
      category,
      difficulty: difficulty || 'Intermediate',
      durationHours: Number(durationHours) || 8,
      thumbnailUrl: req.body.thumbnailUrl || 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=600&auto=format&fit=crop&q=80',
      instructorId: instructorId || 'usr-tr-1',
      instructorName: req.body.instructorName || 'Dr. Elena Rostova',
      instructorRole: req.body.instructorRole || 'Lead Technical Fellow',
      targetSkills: req.body.targetSkills || ['skill-1', 'skill-2'],
      rating: 5.0,
      enrolledCount: 1,
      createdAt: new Date().toISOString(),
      modules: modules || [
        {
          id: `mod-${Date.now()}-1`,
          title: 'Module 1: Architecture Core',
          description: 'Fundamental principles and design patterns',
          durationMinutes: 45,
          videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
          content: 'Foundations of architecture and enterprise scalability.'
        }
      ],
      quiz: quiz || null
    };

    courses.unshift(newCourse);
    res.status(201).json({ success: true, data: newCourse });
  });

  // --- Users ---
  app.get('/api/users', (req: Request, res: Response) => {
    res.json({ success: true, count: users.length, data: users });
  });

  app.get('/api/users/:id', (req: Request, res: Response) => {
    const user = users.find(u => u.id === req.params.id);
    if (!user) {
      return res.status(404).json({ success: false, error: 'User not found' });
    }
    res.json({ success: true, data: user });
  });

  // --- Enrollments ---
  app.get('/api/enrollments', (req: Request, res: Response) => {
    const { userId, courseId } = req.query;
    let list = [...enrollments];
    if (userId) list = list.filter(e => e.userId === userId);
    if (courseId) list = list.filter(e => e.courseId === courseId);
    res.json({ success: true, count: list.length, data: list });
  });

  app.post('/api/enrollments', (req: Request, res: Response) => {
    const { userId, courseId } = req.body;
    if (!userId || !courseId) {
      return res.status(400).json({ success: false, error: 'userId and courseId are required' });
    }

    const existing = enrollments.find(e => e.userId === userId && e.courseId === courseId);
    if (existing) {
      return res.json({ success: true, data: existing, note: 'Already enrolled' });
    }

    const newEnrollment = {
      id: `enr-${Date.now()}`,
      userId,
      courseId,
      progressPercent: 0,
      status: 'in_progress' as const,
      enrolledAt: new Date().toISOString(),
      lastAccessedAt: new Date().toISOString(),
      completedModuleIds: []
    };

    enrollments.unshift(newEnrollment);
    res.status(201).json({ success: true, data: newEnrollment });
  });

  app.put('/api/enrollments/:id', (req: Request, res: Response) => {
    const { progressPercent, progress, status, completedModuleId } = req.body;
    const index = enrollments.findIndex(e => e.id === req.params.id);

    if (index === -1) {
      return res.status(404).json({ success: false, error: 'Enrollment not found' });
    }

    const enr = enrollments[index];
    const val = progressPercent !== undefined ? progressPercent : progress;
    if (val !== undefined) enr.progressPercent = Math.min(100, Math.max(0, val));
    if (status) enr.status = status;
    enr.lastAccessedAt = new Date().toISOString();

    if (completedModuleId && !enr.completedModuleIds.includes(completedModuleId)) {
      enr.completedModuleIds.push(completedModuleId);
    }
    if (enr.progressPercent >= 100) {
      enr.status = 'completed';
      enr.completedAt = new Date().toISOString();
    }

    enrollments[index] = enr;
    res.json({ success: true, data: enr });
  });

  // --- Certificates ---
  app.get('/api/certificates', (req: Request, res: Response) => {
    const { userId } = req.query;
    let list = [...certificates];
    if (userId) list = list.filter(c => c.userId === userId);
    res.json({ success: true, count: list.length, data: list });
  });

  app.get('/api/certificates/:id', (req: Request, res: Response) => {
    const cert = certificates.find(c => c.id === req.params.id || c.certificateNumber === req.params.id);
    if (!cert) {
      return res.status(404).json({ success: false, error: 'Certificate not found' });
    }
    res.json({ success: true, data: cert });
  });

  // --- Assessments & Grading ---
  app.post('/api/assessments/submit', (req: Request, res: Response) => {
    const { quizId, courseId, userId, answers } = req.body;

    if (!quizId || !courseId || !userId || !Array.isArray(answers)) {
      return res.status(400).json({ success: false, error: 'Missing required quiz submission parameters' });
    }

    const course = courses.find(c => c.id === courseId);
    const quiz = course?.quiz;

    let correctCount = 0;
    const totalCount = quiz ? quiz.questions.length : answers.length;

    if (quiz) {
      quiz.questions.forEach((q, idx) => {
        if (answers[idx] === q.correctIndex) {
          correctCount++;
        }
      });
    } else {
      correctCount = answers.filter(a => a >= 0).length;
    }

    const calculatedScore = Math.round((correctCount / Math.max(totalCount, 1)) * 100);
    const passed = calculatedScore >= (quiz?.passingScore || 70);

    const assessmentResult = {
      id: `asmt-${Date.now()}`,
      quizId,
      courseId,
      userId,
      score: calculatedScore,
      passed,
      takenAt: new Date().toISOString()
    };
    assessments.push(assessmentResult);

    let generatedCert = null;
    if (passed) {
      const user = users.find(u => u.id === userId);
      generatedCert = {
        id: `cert-${Date.now()}`,
        certificateNumber: `CC-${Math.floor(100000 + Math.random() * 900000)}`,
        courseId,
        courseTitle: course?.title || 'Technical Mastery',
        userId,
        userName: user?.name || 'Jagan Sakthivel',
        issueDate: new Date().toISOString().split('T')[0],
        score: calculatedScore,
        credentialUrl: `https://credentials.learnme.io/verify/${Date.now()}`
      };
      certificates.unshift(generatedCert);
    }

    res.json({
      success: true,
      data: {
        score: calculatedScore,
        passed,
        correctAnswers: correctCount,
        totalQuestions: totalCount,
        certificate: generatedCert
      }
    });
  });

  // --- Competencies & Skills ---
  app.get('/api/skills', (req: Request, res: Response) => {
    res.json({ success: true, count: SEED_SKILLS.length, data: SEED_SKILLS });
  });

  app.get('/api/skills/user/:userId', (req: Request, res: Response) => {
    const profs = userSkills[req.params.userId] || userSkills['usr-emp-1'] || [];
    res.json({ success: true, userId: req.params.userId, data: profs });
  });

  // --- Analytics Overview ---
  app.get('/api/analytics/overview', (req: Request, res: Response) => {
    const totalEnrollments = enrollments.length;
    const completedEnrollments = enrollments.filter(e => e.status === 'completed').length;
    const avgProgress = enrollments.reduce((acc, e) => acc + (e.progressPercent || 0), 0) / Math.max(totalEnrollments, 1);

    res.json({
      success: true,
      data: {
        totalLearners: users.length,
        totalCourses: courses.length,
        activeEnrollments: totalEnrollments,
        completions: completedEnrollments,
        completionRate: Math.round((completedEnrollments / Math.max(totalEnrollments, 1)) * 100),
        averageProgress: Math.round(avgProgress),
        issuedCertificates: certificates.length,
        systemHealth: 'Optimal',
        lastUpdated: new Date().toISOString()
      }
    });
  });

  // --- AI-Powered Personal Learning Path & Gap Recommendation (Gemini 3.8 Flash) ---
  app.post('/api/ai/recommend-path', async (req: Request, res: Response) => {
    const { userId, role, currentSkills } = req.body;
    const ai = getAI();

    if (!ai) {
      // Fallback recommendation when API key is not yet set
      return res.json({
        success: true,
        source: 'heuristic-engine',
        data: {
          pathTitle: 'Cloud-Native Leadership & Microservice Mastery',
          estimatedWeeks: 6,
          targetFocus: 'Closing distributed consensus & real-time telemetry gaps',
          recommendedCourseIds: courses.slice(0, 3).map(c => c.id),
          milestones: [
            { week: 1, action: 'Complete Event-Driven Architecture Foundation' },
            { week: 3, action: 'Execute Live Diagnostic Assessment & Score >= 85%' },
            { week: 6, action: 'Lead Enterprise Migration Case Study & Earn Certification' }
          ]
        }
      });
    }

    try {
      const prompt = `You are the Lead Chief Learning Officer and Competency Architect for an enterprise tech portal.
Learner details:
- User ID: ${userId || 'usr-emp-1'}
- Current Role: ${role || 'Senior Software Engineer'}
- Identified Competency Profile: ${JSON.stringify(currentSkills || SEED_USER_SKILLS['usr-emp-1'])}
- Available Academy Courses: ${JSON.stringify(courses.map(c => ({ id: c.id, title: c.title, category: c.category, difficulty: c.difficulty })))}

Provide a structured, actionable 6-week competency upskilling path to eliminate the highest skill gaps. Return pure valid JSON with keys:
"pathTitle" (string), "summary" (string), "focusAreas" (array of strings), "recommendedCourseIds" (array of course IDs), "milestones" (array of { "week": number, "goal": string }). Do not wrap in markdown tags.`;

      const response = await ai.models.generateContent({
        model: 'gemini-3.8-flash',
        contents: prompt
      });

      const text = response.text || '';
      let parsed = null;
      try {
        const cleaned = text.replace(/```json/g, '').replace(/```/g, '').trim();
        parsed = JSON.parse(cleaned);
      } catch (e) {
        parsed = { rawRecommendation: text };
      }

      res.json({ success: true, source: 'gemini-3.8-flash', data: parsed });
    } catch (err: any) {
      console.error('Gemini Recommendation Error:', err);
      res.status(500).json({ success: false, error: err.message || 'AI recommendation failed' });
    }
  });

  // --- AI Quiz Assistant for Instructors ---
  app.post('/api/ai/generate-quiz', async (req: Request, res: Response) => {
    const { topic, difficulty, questionCount } = req.body;
    const ai = getAI();

    if (!ai) {
      return res.json({
        success: true,
        source: 'template-engine',
        data: {
          title: `${topic || 'Distributed Systems'} Qualification Exam`,
          questions: [
            {
              question: 'Which consistency model guarantees that reads reflect the most recent write across all nodes?',
              options: ['Eventual Consistency', 'Linearizability', 'Causal Consistency', 'Read-Uncommitted'],
              correctIndex: 1,
              explanation: 'Linearizability provides strict recency guarantees by ordering operations globally.'
            }
          ]
        }
      });
    }

    try {
      const count = Number(questionCount) || 3;
      const prompt = `Generate an enterprise-grade multiple-choice technical exam for:
Topic: ${topic || 'Kubernetes & Service Mesh'}
Difficulty: ${difficulty || 'Intermediate'}
Number of questions: ${count}

Return pure valid JSON with format:
{
  "title": string,
  "questions": [
    {
      "question": string,
      "options": string[4],
      "correctIndex": number (0 to 3),
      "explanation": string
    }
  ]
}
Do not use markdown backticks.`;

      const response = await ai.models.generateContent({
        model: 'gemini-3.8-flash',
        contents: prompt
      });

      const text = response.text || '';
      const cleaned = text.replace(/```json/g, '').replace(/```/g, '').trim();
      const parsed = JSON.parse(cleaned);

      res.json({ success: true, source: 'gemini-3.8-flash', data: parsed });
    } catch (err: any) {
      console.error('Gemini Quiz Generation Error:', err);
      res.status(500).json({ success: false, error: err.message || 'AI quiz generation failed' });
    }
  });

  // ==========================================
  // VITE MIDDLEWARE (DEV) & STATIC SERVING (PROD)
  // ==========================================
  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa'
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req: Request, res: Response) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`🚀 LearnMe Capacity Connect Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
