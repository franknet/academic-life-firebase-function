import { z } from "zod";

export const DisciplineAssessmentGradeSchema = z.object({
  name: z.string().describe("Name of the test, assignment, or exam (e.g., Exam 1, Assignment, Final Exam)"),
  score: z.number().nullable().describe("Numerical score obtained, or null if not graded"),
  maxScore: z.number().nullable().describe("Maximum possible score, or null if unspecified"),
  weight: z.number().nullable().describe("Weight or percentage of this assessment in final grade"),
});

export const DisciplineScheduleSchema = z.object({
  dayOfWeek: z.string().nullable().describe("Day of the week (e.g., Monday, Terça-feira)"),
  startTime: z.string().nullable().describe("Class start time (e.g., 08:00)"),
  endTime: z.string().nullable().describe("Class end time (e.g., 10:30)"),
  room: z.string().nullable().describe("Classroom, lab, or virtual room link"),
});

export const DisciplineStatusSchema = z.object({
  status: z.string().nullable().describe("Status e.g. In Progress, Approved, Failed, Enrolled"),
  gradesStatus: z.string().nullable().describe("Calculate how much is left to get approved, if not enoungh, needs attempt to recover exam"),
});

export const DisciplineSchema = z.object({
  code: z.string().nullable().describe("Course code or subject identifier"),
  name: z.string().describe("Course or discipline title"),
  professor: z.string().nullable().describe("Instructor or professor name"),
  status: DisciplineStatusSchema.nullable().describe("Status of the discipline and grades"),
  finalGrade: z.number().nullable().describe("Final grade or current cumulative grade"),
  grades: z.array(DisciplineAssessmentGradeSchema).describe("List of grades for individual assessments/exams"),
  absences: z.number().nullable().describe("Number of recorded absences/missed classes"),
  attendancePercentage: z.number().nullable().describe("Attendance percentage (0 - 100)"),
  schedule: z.array(DisciplineScheduleSchema).describe("Weekly class schedule slots"),
});

export const DisciplinesSummarySchema = z.object({
  message: z.string().nullable().describe("Motivational or orientation message based on grades, performance and academic progress"),
  gpa: z.number().nullable().describe("Grade Point Average or cumulative coefficient"),
  completedCredits: z.number().nullable().describe("Credits or hours completed"),
  totalCredits: z.number().nullable().describe("Total credits or hours required for graduation"),
});

export const DisciplinesSchema = z.object({
  userId: z.string().describe("User auth uid from firebase provided as parameter"),
  summarized: z.boolean().default(true).describe("Whether the data has been summarized or not by the AI"),
  summary: DisciplinesSummarySchema.describe("Overall academic performance and credit progress"),
  disciplines: z.array(DisciplineSchema).describe("List of enrolled or historical disciplines"),
});

export type DisciplinesDataSchema = z.infer<typeof DisciplinesSchema>;
