const { z } = require('zod');

const objectId = z.string().regex(/^[0-9a-fA-F]{24}$/, 'Invalid id');

const measurementsSchema = z.object({
  chest: z.number().min(0).optional(),
  waist: z.number().min(0).optional(),
  arms: z.number().min(0).optional(),
  thighs: z.number().min(0).optional(),
});

const performanceSchema = z.object({
  runTime: z.number().min(0).optional(),
  liftingWeight: z.number().min(0).optional(),
});

const createProgressSchema = z.object({
  body: z
    .object({
      weight: z.number().min(0).optional(),
      measurements: measurementsSchema.optional(),
      performance: performanceSchema.optional(),
      date: z.coerce.date().optional(),
    })
    .refine(
      (data) =>
        data.weight !== undefined ||
        data.measurements !== undefined ||
        data.performance !== undefined,
      { message: 'At least one of weight, measurements, or performance required' }
    ),
});

const updateProgressSchema = z.object({
  params: z.object({ id: objectId }),
  body: z
    .object({
      weight: z.number().min(0).optional(),
      measurements: measurementsSchema.optional(),
      performance: performanceSchema.optional(),
      date: z.coerce.date().optional(),
    })
    .refine((data) => Object.keys(data).length > 0, {
      message: 'At least one field required',
    }),
});

const progressIdSchema = z.object({
  params: z.object({ id: objectId }),
});

const listProgressSchema = z.object({
  query: z.object({
    from: z.coerce.date().optional(),
    to: z.coerce.date().optional(),
    order: z.enum(['asc', 'desc']).optional(),
    page: z.coerce.number().int().min(1).optional(),
    limit: z.coerce.number().int().min(1).max(100).optional(),
  }),
});

module.exports = {
  createProgressSchema,
  updateProgressSchema,
  progressIdSchema,
  listProgressSchema,
};