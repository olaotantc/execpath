import type { Express, Request, Response } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import {
  insertGoalSchema,
  insertMilestoneSchema,
  insertCourseSchema,
  insertEnrollmentSchema,
  insertStudyBlockSchema,
  insertRecommendationSchema,
} from "@shared/schema";
import { z } from "zod";

// Temporary: Mock user ID until auth is implemented
const TEMP_USER_ID = 1;

export async function registerRoutes(app: Express): Promise<Server> {
  // Goals endpoints
  app.get("/api/goals", async (req: Request, res: Response) => {
    const goals = await storage.getGoalsByUserId(TEMP_USER_ID);
    res.json(goals);
  });

  app.post("/api/goals", async (req: Request, res: Response) => {
    try {
      const validated = insertGoalSchema.parse({
        ...req.body,
        userId: TEMP_USER_ID,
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

  app.get("/api/goals/:id", async (req: Request, res: Response) => {
    const goal = await storage.getGoalById(parseInt(req.params.id));
    if (!goal) {
      return res.status(404).json({ message: "Goal not found" });
    }
    res.json(goal);
  });

  app.patch("/api/goals/:id", async (req: Request, res: Response) => {
    const goal = await storage.updateGoal(parseInt(req.params.id), req.body);
    if (!goal) {
      return res.status(404).json({ message: "Goal not found" });
    }
    res.json(goal);
  });

  app.delete("/api/goals/:id", async (req: Request, res: Response) => {
    const deleted = await storage.deleteGoal(parseInt(req.params.id));
    if (!deleted) {
      return res.status(404).json({ message: "Goal not found" });
    }
    res.json({ success: true });
  });

  // Milestones endpoints
  app.get("/api/goals/:goalId/milestones", async (req: Request, res: Response) => {
    const milestones = await storage.getMilestonesByGoalId(parseInt(req.params.goalId));
    res.json(milestones);
  });

  app.post("/api/goals/:goalId/milestones", async (req: Request, res: Response) => {
    try {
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

  app.patch("/api/milestones/:id", async (req: Request, res: Response) => {
    const milestone = await storage.updateMilestone(parseInt(req.params.id), req.body);
    if (!milestone) {
      return res.status(404).json({ message: "Milestone not found" });
    }
    res.json(milestone);
  });

  app.post("/api/milestones/:id/toggle", async (req: Request, res: Response) => {
    const milestone = await storage.toggleMilestoneComplete(parseInt(req.params.id));
    if (!milestone) {
      return res.status(404).json({ message: "Milestone not found" });
    }
    res.json(milestone);
  });

  app.delete("/api/milestones/:id", async (req: Request, res: Response) => {
    const deleted = await storage.deleteMilestone(parseInt(req.params.id));
    if (!deleted) {
      return res.status(404).json({ message: "Milestone not found" });
    }
    res.json({ success: true });
  });

  // Courses endpoints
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

  app.post("/api/courses", async (req: Request, res: Response) => {
    try {
      const validated = insertCourseSchema.parse(req.body);
      const course = await storage.createCourse(validated);
      res.json(course);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: "Validation error", errors: error.errors });
      }
      throw error;
    }
  });

  // Enrollments endpoints
  app.get("/api/enrollments", async (req: Request, res: Response) => {
    const enrollments = await storage.getEnrollmentsByUserId(TEMP_USER_ID);
    res.json(enrollments);
  });

  app.post("/api/enrollments", async (req: Request, res: Response) => {
    try {
      const validated = insertEnrollmentSchema.parse({
        ...req.body,
        userId: TEMP_USER_ID,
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

  app.patch("/api/enrollments/:id/progress", async (req: Request, res: Response) => {
    const { progress } = req.body;
    if (typeof progress !== "number" || progress < 0 || progress > 100) {
      return res.status(400).json({ message: "Progress must be a number between 0 and 100" });
    }
    
    const enrollment = await storage.updateEnrollmentProgress(parseInt(req.params.id), progress);
    if (!enrollment) {
      return res.status(404).json({ message: "Enrollment not found" });
    }
    res.json(enrollment);
  });

  app.patch("/api/enrollments/:id/status", async (req: Request, res: Response) => {
    const { status } = req.body;
    const enrollment = await storage.updateEnrollmentStatus(parseInt(req.params.id), status);
    if (!enrollment) {
      return res.status(404).json({ message: "Enrollment not found" });
    }
    res.json(enrollment);
  });

  // Study Blocks endpoints
  app.get("/api/study-blocks", async (req: Request, res: Response) => {
    const start = req.query.start ? new Date(req.query.start as string) : undefined;
    const end = req.query.end ? new Date(req.query.end as string) : undefined;
    
    if (start && end) {
      const blocks = await storage.getStudyBlocksByDateRange(TEMP_USER_ID, start, end);
      return res.json(blocks);
    }
    
    const blocks = await storage.getStudyBlocksByUserId(TEMP_USER_ID);
    res.json(blocks);
  });

  app.post("/api/study-blocks", async (req: Request, res: Response) => {
    try {
      const validated = insertStudyBlockSchema.parse({
        ...req.body,
        userId: TEMP_USER_ID,
        startTime: new Date(req.body.startTime),
        endTime: new Date(req.body.endTime),
      });
      const block = await storage.createStudyBlock(validated);
      res.json(block);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: "Validation error", errors: error.errors });
      }
      throw error;
    }
  });

  app.patch("/api/study-blocks/:id", async (req: Request, res: Response) => {
    const updates = { ...req.body };
    if (updates.startTime) updates.startTime = new Date(updates.startTime);
    if (updates.endTime) updates.endTime = new Date(updates.endTime);
    
    const block = await storage.updateStudyBlock(parseInt(req.params.id), updates);
    if (!block) {
      return res.status(404).json({ message: "Study block not found" });
    }
    res.json(block);
  });

  app.post("/api/study-blocks/:id/toggle", async (req: Request, res: Response) => {
    const block = await storage.toggleStudyBlockComplete(parseInt(req.params.id));
    if (!block) {
      return res.status(404).json({ message: "Study block not found" });
    }
    res.json(block);
  });

  app.delete("/api/study-blocks/:id", async (req: Request, res: Response) => {
    const deleted = await storage.deleteStudyBlock(parseInt(req.params.id));
    if (!deleted) {
      return res.status(404).json({ message: "Study block not found" });
    }
    res.json({ success: true });
  });

  // Recommendations endpoints
  app.get("/api/recommendations", async (req: Request, res: Response) => {
    const recommendations = await storage.getRecommendationsByUserId(TEMP_USER_ID);
    res.json(recommendations);
  });

  app.post("/api/recommendations", async (req: Request, res: Response) => {
    try {
      const validated = insertRecommendationSchema.parse({
        ...req.body,
        userId: TEMP_USER_ID,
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

  app.delete("/api/recommendations/:id", async (req: Request, res: Response) => {
    const deleted = await storage.deleteRecommendation(parseInt(req.params.id));
    if (!deleted) {
      return res.status(404).json({ message: "Recommendation not found" });
    }
    res.json({ success: true });
  });

  const httpServer = createServer(app);
  return httpServer;
}
