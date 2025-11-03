import { storage } from "./storage";
import type { InsertCourse } from "@shared/schema";

const seedCourses: InsertCourse[] = [
  {
    title: "Strategic Leadership in Modern Organizations",
    provider: "Harvard Business School Online",
    duration: "6 weeks",
    level: "Advanced",
    description: "Learn to navigate complex organizational challenges and drive strategic change in dynamic business environments. Master frameworks for decision-making, stakeholder management, and organizational transformation.",
    url: "https://online.hbs.edu/courses/leadership",
    skills: ["Strategic Thinking", "Change Management", "Decision Making", "Leadership"],
  },
  {
    title: "Data Analytics for Executives",
    provider: "MIT Sloan",
    duration: "4 weeks",
    level: "Intermediate",
    description: "Master data-driven decision making with practical analytics frameworks tailored for business leaders. Learn to interpret data, identify trends, and make informed strategic decisions.",
    url: "https://mitsloan.mit.edu/executive-education",
    skills: ["Data Analysis", "Business Intelligence", "Strategic Planning", "Analytics"],
  },
  {
    title: "Effective Communication and Influence",
    provider: "Stanford Graduate School of Business",
    duration: "3 weeks",
    level: "Beginner",
    description: "Enhance your presentation, negotiation, and interpersonal communication abilities. Learn to influence stakeholders, deliver compelling presentations, and build strong professional relationships.",
    url: "https://www.gsb.stanford.edu/exec-ed",
    skills: ["Communication", "Negotiation", "Public Speaking", "Influence"],
  },
  {
    title: "Innovation and Entrepreneurship",
    provider: "Wharton Executive Education",
    duration: "8 weeks",
    level: "Advanced",
    description: "Develop frameworks for identifying opportunities and driving innovation within organizations. Learn design thinking, lean startup methodologies, and how to foster an innovation culture.",
    url: "https://executiveeducation.wharton.upenn.edu",
    skills: ["Innovation", "Entrepreneurship", "Design Thinking", "Strategy"],
  },
  {
    title: "Financial Management Essentials",
    provider: "Coursera - Yale University",
    duration: "5 weeks",
    level: "Intermediate",
    description: "Understand financial statements, budgeting, and investment analysis for strategic planning. Master the financial concepts every executive needs to make sound business decisions.",
    url: "https://www.coursera.org/learn/financial-management",
    skills: ["Finance", "Budgeting", "Financial Analysis", "Investment"],
  },
  {
    title: "Team Leadership & Development",
    provider: "LinkedIn Learning",
    duration: "4 weeks",
    level: "Intermediate",
    description: "Build high-performing teams through effective coaching, motivation, and conflict resolution. Learn to identify talent, develop team capabilities, and create a culture of excellence.",
    url: "https://www.linkedin.com/learning",
    skills: ["Team Building", "Coaching", "Conflict Resolution", "Performance Management"],
  },
  {
    title: "Digital Transformation Strategy",
    provider: "IMD Business School",
    duration: "6 weeks",
    level: "Advanced",
    description: "Lead digital initiatives and technology adoption in your organization. Understand emerging technologies, digital business models, and how to drive organizational change in the digital age.",
    url: "https://www.imd.org/dts",
    skills: ["Digital Strategy", "Technology Management", "Transformation", "Innovation"],
  },
  {
    title: "Emotional Intelligence for Leaders",
    provider: "Coursera - Case Western Reserve",
    duration: "4 weeks",
    level: "Beginner",
    description: "Develop self-awareness and interpersonal skills critical for effective leadership. Learn to manage emotions, build empathy, and create positive work environments.",
    url: "https://www.coursera.org/learn/emotional-intelligence-leadership",
    skills: ["Emotional Intelligence", "Self-Awareness", "Empathy", "Leadership"],
  },
  {
    title: "Negotiation and Conflict Management",
    provider: "Harvard Law School",
    duration: "3 weeks",
    level: "Intermediate",
    description: "Master negotiation strategies and conflict resolution techniques for complex business situations. Learn principled negotiation, dealing with difficult people, and creating win-win outcomes.",
    url: "https://hls.harvard.edu/dept/executive-education",
    skills: ["Negotiation", "Conflict Resolution", "Mediation", "Problem Solving"],
  },
  {
    title: "Executive Presence and Personal Branding",
    provider: "Columbia Business School",
    duration: "2 weeks",
    level: "Beginner",
    description: "Develop the gravitas, confidence, and communication style that defines executive presence. Learn to build your personal brand and project authority in professional settings.",
    url: "https://www8.gsb.columbia.edu/execed",
    skills: ["Executive Presence", "Personal Branding", "Confidence", "Communication"],
  },
  {
    title: "Operations Management Excellence",
    provider: "INSEAD",
    duration: "5 weeks",
    level: "Advanced",
    description: "Optimize business processes and supply chain management for competitive advantage. Learn lean principles, process improvement methodologies, and operational strategy.",
    url: "https://www.insead.edu/executive-education",
    skills: ["Operations", "Process Improvement", "Supply Chain", "Efficiency"],
  },
  {
    title: "Corporate Strategy and Competitive Advantage",
    provider: "London Business School",
    duration: "7 weeks",
    level: "Advanced",
    description: "Develop and execute winning corporate strategies in competitive markets. Master frameworks for industry analysis, competitive positioning, and strategic decision-making.",
    url: "https://www.london.edu/executive-education",
    skills: ["Corporate Strategy", "Competitive Analysis", "Strategic Planning", "Business Model Innovation"],
  },
];

export async function seedDatabase() {
  console.log("Seeding database with courses...");
  
  try {
    // Check if courses already exist
    const existingCourses = await storage.getAllCourses();
    
    if (existingCourses.length > 0) {
      console.log(`Database already has ${existingCourses.length} courses. Skipping seed.`);
      return;
    }

    // Seed courses
    for (const course of seedCourses) {
      await storage.createCourse(course);
    }

    console.log(`Successfully seeded ${seedCourses.length} courses!`);
  } catch (error) {
    console.error("Error seeding database:", error);
    throw error;
  }
}
