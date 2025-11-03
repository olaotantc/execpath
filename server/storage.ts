import type {
  User, InsertUser, UpsertUser,
  Goal, InsertGoal,
  Milestone, InsertMilestone,
  Course, InsertCourse,
  Enrollment, InsertEnrollment,
  StudyBlock, InsertStudyBlock,
  Recommendation, InsertRecommendation,
} from "@shared/schema";

export interface IStorage {
  // Users (required for Replit Auth)
  getUser(id: string): Promise<User | undefined>;
  upsertUser(user: UpsertUser): Promise<User>;

  // Goals
  createGoal(goal: InsertGoal): Promise<Goal>;
  getGoalsByUserId(userId: string): Promise<Goal[]>;
  getGoalById(id: number): Promise<Goal | undefined>;
  updateGoal(id: number, updates: Partial<InsertGoal>): Promise<Goal | undefined>;
  updateGoalProgress(id: number, progress: number): Promise<Goal | undefined>;
  deleteGoal(id: number): Promise<boolean>;

  // Milestones
  createMilestone(milestone: InsertMilestone): Promise<Milestone>;
  getMilestonesByGoalId(goalId: number): Promise<Milestone[]>;
  getMilestoneById(id: number): Promise<Milestone | undefined>;
  updateMilestone(id: number, updates: Partial<InsertMilestone>): Promise<Milestone | undefined>;
  toggleMilestoneComplete(id: number): Promise<Milestone | undefined>;
  deleteMilestone(id: number): Promise<boolean>;

  // Courses
  createCourse(course: InsertCourse): Promise<Course>;
  getAllCourses(): Promise<Course[]>;
  getCourseById(id: number): Promise<Course | undefined>;
  searchCourses(query: string): Promise<Course[]>;

  // Enrollments
  createEnrollment(enrollment: InsertEnrollment): Promise<Enrollment>;
  getEnrollmentsByUserId(userId: string): Promise<Enrollment[]>;
  getEnrollmentById(id: number): Promise<Enrollment | undefined>;
  updateEnrollmentProgress(id: number, progress: number): Promise<Enrollment | undefined>;
  updateEnrollmentStatus(id: number, status: string): Promise<Enrollment | undefined>;

  // Study Blocks
  createStudyBlock(block: InsertStudyBlock): Promise<StudyBlock>;
  getStudyBlocksByUserId(userId: string): Promise<StudyBlock[]>;
  getStudyBlocksByDateRange(userId: string, start: Date, end: Date): Promise<StudyBlock[]>;
  updateStudyBlock(id: number, updates: Partial<InsertStudyBlock>): Promise<StudyBlock | undefined>;
  toggleStudyBlockComplete(id: number): Promise<StudyBlock | undefined>;
  deleteStudyBlock(id: number): Promise<boolean>;

  // Recommendations
  createRecommendation(rec: InsertRecommendation): Promise<Recommendation>;
  getRecommendationsByUserId(userId: string): Promise<Recommendation[]>;
  getRecommendationById(id: number): Promise<Recommendation | undefined>;
  deleteRecommendation(id: number): Promise<boolean>;
}

import { db } from "../db/index";
import {
  users, goals, milestones, courses, enrollments, studyBlocks, recommendations
} from "@shared/schema";
import { eq, and, gte, lte, ilike, or } from "drizzle-orm";

export class DatabaseStorage implements IStorage {
  // Users (required for Replit Auth)
  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user;
  }

  async upsertUser(userData: UpsertUser): Promise<User> {
    const [user] = await db
      .insert(users)
      .values(userData)
      .onConflictDoUpdate({
        target: users.id,
        set: {
          ...userData,
          updatedAt: new Date(),
        },
      })
      .returning();
    return user;
  }

  // Goals
  async createGoal(goal: InsertGoal): Promise<Goal> {
    const [newGoal] = await db.insert(goals).values(goal).returning();
    return newGoal;
  }

  async getGoalsByUserId(userId: string): Promise<Goal[]> {
    return await db.select().from(goals).where(eq(goals.userId, userId));
  }

  async getGoalById(id: number): Promise<Goal | undefined> {
    const [goal] = await db.select().from(goals).where(eq(goals.id, id));
    return goal;
  }

  async updateGoal(id: number, updates: Partial<InsertGoal>): Promise<Goal | undefined> {
    const [updated] = await db.update(goals).set(updates).where(eq(goals.id, id)).returning();
    return updated;
  }

  async updateGoalProgress(id: number, progress: number): Promise<Goal | undefined> {
    const [updated] = await db.update(goals).set({ progress }).where(eq(goals.id, id)).returning();
    return updated;
  }

  async deleteGoal(id: number): Promise<boolean> {
    const result = await db.delete(goals).where(eq(goals.id, id));
    return result.rowCount ? result.rowCount > 0 : false;
  }

  // Milestones
  async createMilestone(milestone: InsertMilestone): Promise<Milestone> {
    const [newMilestone] = await db.insert(milestones).values(milestone).returning();
    return newMilestone;
  }

  async getMilestonesByGoalId(goalId: number): Promise<Milestone[]> {
    return await db.select().from(milestones).where(eq(milestones.goalId, goalId));
  }

  async getMilestoneById(id: number): Promise<Milestone | undefined> {
    const [milestone] = await db.select().from(milestones).where(eq(milestones.id, id));
    return milestone;
  }

  async updateMilestone(id: number, updates: Partial<InsertMilestone>): Promise<Milestone | undefined> {
    const [updated] = await db.update(milestones).set(updates).where(eq(milestones.id, id)).returning();
    return updated;
  }

  async toggleMilestoneComplete(id: number): Promise<Milestone | undefined> {
    const [milestone] = await db.select().from(milestones).where(eq(milestones.id, id));
    if (!milestone) return undefined;
    const [updated] = await db.update(milestones)
      .set({ completed: !milestone.completed })
      .where(eq(milestones.id, id))
      .returning();
    return updated;
  }

  async deleteMilestone(id: number): Promise<boolean> {
    const result = await db.delete(milestones).where(eq(milestones.id, id));
    return result.rowCount ? result.rowCount > 0 : false;
  }

  // Courses
  async createCourse(course: InsertCourse): Promise<Course> {
    const [newCourse] = await db.insert(courses).values(course).returning();
    return newCourse;
  }

  async getAllCourses(): Promise<Course[]> {
    return await db.select().from(courses);
  }

  async getCourseById(id: number): Promise<Course | undefined> {
    const [course] = await db.select().from(courses).where(eq(courses.id, id));
    return course;
  }

  async searchCourses(query: string): Promise<Course[]> {
    const searchPattern = `%${query}%`;
    return await db.select().from(courses).where(
      or(
        ilike(courses.title, searchPattern),
        ilike(courses.description, searchPattern),
        ilike(courses.provider, searchPattern)
      )
    );
  }

  // Enrollments
  async createEnrollment(enrollment: InsertEnrollment): Promise<Enrollment> {
    const [newEnrollment] = await db.insert(enrollments).values(enrollment).returning();
    return newEnrollment;
  }

  async getEnrollmentsByUserId(userId: string): Promise<Enrollment[]> {
    return await db.select().from(enrollments).where(eq(enrollments.userId, userId));
  }

  async getEnrollmentById(id: number): Promise<Enrollment | undefined> {
    const [enrollment] = await db.select().from(enrollments).where(eq(enrollments.id, id));
    return enrollment;
  }

  async updateEnrollmentProgress(id: number, progress: number): Promise<Enrollment | undefined> {
    const [updated] = await db.update(enrollments).set({ progress }).where(eq(enrollments.id, id)).returning();
    return updated;
  }

  async updateEnrollmentStatus(id: number, status: string): Promise<Enrollment | undefined> {
    const [updated] = await db.update(enrollments).set({ status }).where(eq(enrollments.id, id)).returning();
    return updated;
  }

  // Study Blocks
  async createStudyBlock(block: InsertStudyBlock): Promise<StudyBlock> {
    const [newBlock] = await db.insert(studyBlocks).values(block).returning();
    return newBlock;
  }

  async getStudyBlocksByUserId(userId: string): Promise<StudyBlock[]> {
    return await db.select().from(studyBlocks).where(eq(studyBlocks.userId, userId));
  }

  async getStudyBlocksByDateRange(userId: string, start: Date, end: Date): Promise<StudyBlock[]> {
    return await db.select().from(studyBlocks).where(
      and(
        eq(studyBlocks.userId, userId),
        gte(studyBlocks.startTime, start),
        lte(studyBlocks.startTime, end)
      )
    );
  }

  async updateStudyBlock(id: number, updates: Partial<InsertStudyBlock>): Promise<StudyBlock | undefined> {
    const [updated] = await db.update(studyBlocks).set(updates).where(eq(studyBlocks.id, id)).returning();
    return updated;
  }

  async toggleStudyBlockComplete(id: number): Promise<StudyBlock | undefined> {
    const [block] = await db.select().from(studyBlocks).where(eq(studyBlocks.id, id));
    if (!block) return undefined;
    const [updated] = await db.update(studyBlocks)
      .set({ completed: !block.completed })
      .where(eq(studyBlocks.id, id))
      .returning();
    return updated;
  }

  async deleteStudyBlock(id: number): Promise<boolean> {
    const result = await db.delete(studyBlocks).where(eq(studyBlocks.id, id));
    return result.rowCount ? result.rowCount > 0 : false;
  }

  // Recommendations
  async createRecommendation(rec: InsertRecommendation): Promise<Recommendation> {
    const [newRec] = await db.insert(recommendations).values(rec).returning();
    return newRec;
  }

  async getRecommendationsByUserId(userId: string): Promise<Recommendation[]> {
    return await db.select().from(recommendations).where(eq(recommendations.userId, userId));
  }

  async getRecommendationById(id: number): Promise<Recommendation | undefined> {
    const [recommendation] = await db.select().from(recommendations).where(eq(recommendations.id, id));
    return recommendation;
  }

  async deleteRecommendation(id: number): Promise<boolean> {
    const result = await db.delete(recommendations).where(eq(recommendations.id, id));
    return result.rowCount ? result.rowCount > 0 : false;
  }
}

export const storage = new DatabaseStorage();
