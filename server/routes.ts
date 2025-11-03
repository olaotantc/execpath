import type { Express, Request, Response } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { setupAuth, isAuthenticated } from "./replitAuth";
import {
  insertGoalSchema,
  insertMilestoneSchema,
  insertCourseSchema,
  insertEnrollmentSchema,
  insertStudyBlockSchema,
  insertRecommendationSchema,
  studyBlocks,
} from "@shared/schema";
import { z } from "zod";
import { db } from "../db/index";
import { eq } from "drizzle-orm";
import { createCalendarEvent, updateCalendarEvent, deleteCalendarEvent } from "./googleCalendar";
import { generateCourseRecommendations } from "./openai";

export async function registerRoutes(app: Express): Promise<Server> {
  // Setup authentication
  await setupAuth(app);

  // Auth endpoint
  app.get('/api/auth/user', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const user = await storage.getUser(userId);
      res.json(user);
    } catch (error) {
      console.error("Error fetching user:", error);
      res.status(500).json({ message: "Failed to fetch user" });
    }
  });
  // Goals endpoints
  app.get("/api/goals", isAuthenticated, async (req: any, res: Response) => {
    const userId = req.user.claims.sub;
    const goals = await storage.getGoalsByUserId(userId);
    res.json(goals);
  });

  app.post("/api/goals", isAuthenticated, async (req: any, res: Response) => {
    try {
      const userId = req.user.claims.sub;
      const validated = insertGoalSchema.parse({
        ...req.body,
        userId,
      });
      const goal = await storage.createGoal(validated);
      res.json(goal);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: "Validation error", errors: error.errors });
      }
      throw error;
    }
  });

  app.get("/api/goals/:id", isAuthenticated, async (req: any, res: Response) => {
    const goal = await storage.getGoalById(parseInt(req.params.id));
    if (!goal) {
      return res.status(404).json({ message: "Goal not found" });
    }
    // Verify ownership
    if (goal.userId !== req.user.claims.sub) {
      return res.status(403).json({ message: "Forbidden" });
    }
    res.json(goal);
  });

  app.patch("/api/goals/:id", isAuthenticated, async (req: any, res: Response) => {
    const goal = await storage.getGoalById(parseInt(req.params.id));
    if (!goal) {
      return res.status(404).json({ message: "Goal not found" });
    }
    // Verify ownership
    if (goal.userId !== req.user.claims.sub) {
      return res.status(403).json({ message: "Forbidden" });
    }
    const updated = await storage.updateGoal(parseInt(req.params.id), req.body);
    res.json(updated);
  });

  app.delete("/api/goals/:id", isAuthenticated, async (req: any, res: Response) => {
    const goal = await storage.getGoalById(parseInt(req.params.id));
    if (!goal) {
      return res.status(404).json({ message: "Goal not found" });
    }
    // Verify ownership
    if (goal.userId !== req.user.claims.sub) {
      return res.status(403).json({ message: "Forbidden" });
    }
    const deleted = await storage.deleteGoal(parseInt(req.params.id));
    res.json({ success: true });
  });

  // Milestones endpoints
  app.get("/api/goals/:goalId/milestones", isAuthenticated, async (req: any, res: Response) => {
    const goal = await storage.getGoalById(parseInt(req.params.goalId));
    if (!goal) {
      return res.status(404).json({ message: "Goal not found" });
    }
    if (goal.userId !== req.user.claims.sub) {
      return res.status(403).json({ message: "Forbidden" });
    }
    const milestones = await storage.getMilestonesByGoalId(parseInt(req.params.goalId));
    res.json(milestones);
  });

  app.post("/api/goals/:goalId/milestones", isAuthenticated, async (req: any, res: Response) => {
    try {
      const goal = await storage.getGoalById(parseInt(req.params.goalId));
      if (!goal) {
        return res.status(404).json({ message: "Goal not found" });
      }
      if (goal.userId !== req.user.claims.sub) {
        return res.status(403).json({ message: "Forbidden" });
      }
      const validated = insertMilestoneSchema.parse({
        ...req.body,
        goalId: parseInt(req.params.goalId),
      });
      const milestone = await storage.createMilestone(validated);
      res.json(milestone);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: "Validation error", errors: error.errors });
      }
      throw error;
    }
  });

  app.patch("/api/milestones/:id", isAuthenticated, async (req: any, res: Response) => {
    const milestone = await storage.getMilestoneById(parseInt(req.params.id));
    if (!milestone) {
      return res.status(404).json({ message: "Milestone not found" });
    }
    const goal = await storage.getGoalById(milestone.goalId);
    if (!goal || goal.userId !== req.user.claims.sub) {
      return res.status(403).json({ message: "Forbidden" });
    }
    const updated = await storage.updateMilestone(parseInt(req.params.id), req.body);
    res.json(updated);
  });

  app.post("/api/milestones/:id/toggle", isAuthenticated, async (req: any, res: Response) => {
    const milestone = await storage.getMilestoneById(parseInt(req.params.id));
    if (!milestone) {
      return res.status(404).json({ message: "Milestone not found" });
    }
    const goal = await storage.getGoalById(milestone.goalId);
    if (!goal || goal.userId !== req.user.claims.sub) {
      return res.status(403).json({ message: "Forbidden" });
    }
    const updated = await storage.toggleMilestoneComplete(parseInt(req.params.id));
    res.json(updated);
  });

  app.delete("/api/milestones/:id", isAuthenticated, async (req: any, res: Response) => {
    const milestone = await storage.getMilestoneById(parseInt(req.params.id));
    if (!milestone) {
      return res.status(404).json({ message: "Milestone not found" });
    }
    const goal = await storage.getGoalById(milestone.goalId);
    if (!goal || goal.userId !== req.user.claims.sub) {
      return res.status(403).json({ message: "Forbidden" });
    }
    const deleted = await storage.deleteMilestone(parseInt(req.params.id));
    res.json({ success: true });
  });

  // Courses endpoints (read-only catalog - courses are seeded/managed by admins)
  app.get("/api/courses", async (req: Request, res: Response) => {
    const query = req.query.q as string | undefined;
    
    if (query) {
      const courses = await storage.searchCourses(query);
      return res.json(courses);
    }
    
    const courses = await storage.getAllCourses();
    res.json(courses);
  });

  app.get("/api/courses/:id", async (req: Request, res: Response) => {
    const course = await storage.getCourseById(parseInt(req.params.id));
    if (!course) {
      return res.status(404).json({ message: "Course not found" });
    }
    res.json(course);
  });

  // Enrollments endpoints
  app.get("/api/enrollments", isAuthenticated, async (req: any, res: Response) => {
    const userId = req.user.claims.sub;
    const enrollments = await storage.getEnrollmentsByUserId(userId);
    res.json(enrollments);
  });

  app.post("/api/enrollments", isAuthenticated, async (req: any, res: Response) => {
    try {
      const userId = req.user.claims.sub;
      const validated = insertEnrollmentSchema.parse({
        ...req.body,
        userId,
      });
      const enrollment = await storage.createEnrollment(validated);
      res.json(enrollment);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: "Validation error", errors: error.errors });
      }
      throw error;
    }
  });

  app.patch("/api/enrollments/:id/progress", isAuthenticated, async (req: any, res: Response) => {
    const { progress } = req.body;
    if (typeof progress !== "number" || progress < 0 || progress > 100) {
      return res.status(400).json({ message: "Progress must be a number between 0 and 100" });
    }
    
    const enrollment = await storage.getEnrollmentById(parseInt(req.params.id));
    if (!enrollment) {
      return res.status(404).json({ message: "Enrollment not found" });
    }
    if (enrollment.userId !== req.user.claims.sub) {
      return res.status(403).json({ message: "Forbidden" });
    }
    
    const updated = await storage.updateEnrollmentProgress(parseInt(req.params.id), progress);
    res.json(updated);
  });

  app.patch("/api/enrollments/:id/status", isAuthenticated, async (req: any, res: Response) => {
    const { status } = req.body;
    
    const enrollment = await storage.getEnrollmentById(parseInt(req.params.id));
    if (!enrollment) {
      return res.status(404).json({ message: "Enrollment not found" });
    }
    if (enrollment.userId !== req.user.claims.sub) {
      return res.status(403).json({ message: "Forbidden" });
    }
    
    const updated = await storage.updateEnrollmentStatus(parseInt(req.params.id), status);
    res.json(updated);
  });

  // Study Blocks endpoints
  app.get("/api/study-blocks", isAuthenticated, async (req: any, res: Response) => {
    const userId = req.user.claims.sub;
    const start = req.query.start ? new Date(req.query.start as string) : undefined;
    const end = req.query.end ? new Date(req.query.end as string) : undefined;
    
    if (start && end) {
      const blocks = await storage.getStudyBlocksByDateRange(userId, start, end);
      return res.json(blocks);
    }
    
    const blocks = await storage.getStudyBlocksByUserId(userId);
    res.json(blocks);
  });

  app.post("/api/study-blocks", isAuthenticated, async (req: any, res: Response) => {
    try {
      const userId = req.user.claims.sub;
      const validated = insertStudyBlockSchema.parse({
        ...req.body,
        userId,
        startTime: new Date(req.body.startTime),
        endTime: new Date(req.body.endTime),
      });
      
      // Sync with Google Calendar
      const googleEventId = await createCalendarEvent(
        validated.title,
        validated.startTime,
        validated.endTime
      );
      
      const block = await storage.createStudyBlock({
        ...validated,
        googleEventId,
      });
      res.json(block);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: "Validation error", errors: error.errors });
      }
      throw error;
    }
  });

  app.patch("/api/study-blocks/:id", isAuthenticated, async (req: any, res: Response) => {
    const block = await db.select().from(studyBlocks).where(eq(studyBlocks.id, parseInt(req.params.id)));
    if (!block.length) {
      return res.status(404).json({ message: "Study block not found" });
    }
    if (block[0].userId !== req.user.claims.sub) {
      return res.status(403).json({ message: "Forbidden" });
    }
    
    const updates = { ...req.body };
    if (updates.startTime) updates.startTime = new Date(updates.startTime);
    if (updates.endTime) updates.endTime = new Date(updates.endTime);
    
    // Sync with Google Calendar if event exists
    if (block[0].googleEventId) {
      await updateCalendarEvent(
        block[0].googleEventId,
        updates.title || block[0].title,
        updates.startTime || block[0].startTime,
        updates.endTime || block[0].endTime
      );
    }
    
    const updated = await storage.updateStudyBlock(parseInt(req.params.id), updates);
    res.json(updated);
  });

  app.post("/api/study-blocks/:id/toggle", isAuthenticated, async (req: any, res: Response) => {
    const block = await db.select().from(studyBlocks).where(eq(studyBlocks.id, parseInt(req.params.id)));
    if (!block.length) {
      return res.status(404).json({ message: "Study block not found" });
    }
    if (block[0].userId !== req.user.claims.sub) {
      return res.status(403).json({ message: "Forbidden" });
    }
    
    const updated = await storage.toggleStudyBlockComplete(parseInt(req.params.id));
    res.json(updated);
  });

  app.delete("/api/study-blocks/:id", isAuthenticated, async (req: any, res: Response) => {
    const block = await db.select().from(studyBlocks).where(eq(studyBlocks.id, parseInt(req.params.id)));
    if (!block.length) {
      return res.status(404).json({ message: "Study block not found" });
    }
    if (block[0].userId !== req.user.claims.sub) {
      return res.status(403).json({ message: "Forbidden" });
    }
    
    // Sync with Google Calendar if event exists
    if (block[0].googleEventId) {
      await deleteCalendarEvent(block[0].googleEventId);
    }
    
    const deleted = await storage.deleteStudyBlock(parseInt(req.params.id));
    res.json({ success: true });
  });

  // Recommendations endpoints
  app.get("/api/recommendations", isAuthenticated, async (req: any, res: Response) => {
    const userId = req.user.claims.sub;
    const recommendations = await storage.getRecommendationsByUserId(userId);
    res.json(recommendations);
  });

  app.post("/api/recommendations/generate", isAuthenticated, async (req: any, res: Response) => {
    try {
      const userId = req.user.claims.sub;
      
      // Get user's goals and available courses
      const goals = await storage.getGoalsByUserId(userId);
      const courses = await storage.getAllCourses();
      
      if (goals.length === 0) {
        return res.json({ message: "No goals found. Please create goals first." });
      }
      
      // Clear existing recommendations to prevent duplicates
      const existingRecs = await storage.getRecommendationsByUserId(userId);
      for (const rec of existingRecs) {
        await storage.deleteRecommendation(rec.id);
      }
      
      // Generate AI recommendations
      const aiRecommendations = await generateCourseRecommendations(
        goals.map(g => ({ title: g.title, description: g.description })),
        courses.map(c => ({ id: c.id, title: c.title, description: c.description, provider: c.provider, level: c.level }))
      );
      
      // Save recommendations to database
      const savedRecommendations = [];
      for (const rec of aiRecommendations) {
        const course = courses.find(c => c.id === rec.courseId);
        if (course) {
          const saved = await storage.createRecommendation({
            userId,
            courseId: rec.courseId,
            matchScore: 75, // Default score for AI recommendations
            reasoning: rec.reasoning,
          });
          savedRecommendations.push(saved);
        }
      }
      
      res.json(savedRecommendations);
    } catch (error) {
      console.error("Error generating recommendations:", error);
      res.status(500).json({ message: "Failed to generate recommendations" });
    }
  });

  app.post("/api/recommendations", isAuthenticated, async (req: any, res: Response) => {
    try {
      const userId = req.user.claims.sub;
      const validated = insertRecommendationSchema.parse({
        ...req.body,
        userId,
      });
      const recommendation = await storage.createRecommendation(validated);
      res.json(recommendation);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: "Validation error", errors: error.errors });
      }
      throw error;
    }
  });

  app.delete("/api/recommendations/:id", isAuthenticated, async (req: any, res: Response) => {
    const recommendation = await storage.getRecommendationById(parseInt(req.params.id));
    if (!recommendation) {
      return res.status(404).json({ message: "Recommendation not found" });
    }
    if (recommendation.userId !== req.user.claims.sub) {
      return res.status(403).json({ message: "Forbidden" });
    }
    const deleted = await storage.deleteRecommendation(parseInt(req.params.id));
    res.json({ success: true });
  });

  const httpServer = createServer(app);
  return httpServer;
}
