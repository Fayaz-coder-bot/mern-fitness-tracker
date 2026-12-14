const { z } = require('zod');
const { WORKOUT_CATEGORIES } = require('../config/constants');

const exerciseSchema = z.object({
  name: z.string().trim().min(1, 'Exercise name required'),
  sets: z.number().int().min(0).optional(),
  reps: z.number().int().min(0).optional(),
  weight: z.number().min(0).optional(),
  notes: z.string().optional(),
});

const objectId = z
  .string()
  .regex(/^[0-9a-fA-F]{24}$/, 'Invalid id');

const createWorkoutSchema = z.object({
  body: z.object({
    title: z.string().trim().min(1, 'Title required').max(150),
    category: z.enum(WORKOUT_CATEGORIES).optional(),
    exercises: z.array(exerciseSchema).optional(),
    tags: z.array(z.string().trim().min(1)).optional(),
    date: z.coerce.date().optional(),
  }),
});

const updateWorkoutSchema = z.object({
  params: z.object({ id: objectId }),
  body: z
    .object({
      title: z.string().trim().min(1).max(150).optional(),
      category: z.enum(WORKOUT_CATEGORIES).optional(),
      exercises: z.array(exerciseSchema).optional(),
      tags: z.array(z.string().trim().min(1)).optional(),
      date: z.coerce.date().optional(),
    })
    .refine((data) => Object.keys(data).length > 0, {
      message: 'At least one field required',
    }),
});

const workoutIdSchema = z.object({
  params: z.object({ id: objectId }),
});

const listWorkoutSchema = z.object({
  query: z.object({
    category: z.enum(WORKOUT_CATEGORIES).optional(),
    tag: z.string().optional(),
    from: z.coerce.date().optional(),
    to: z.coerce.date().optional(),
    q: z.string().optional(),
    page: z.coerce.number().int().min(1).optional(),
    limit: z.coerce.number().int().min(1).max(100).optional(),
  }),
});

module.exports = {
  createWorkoutSchema,
  updateWorkoutSchema,
  workoutIdSchema,
  listWorkoutSchema,
};