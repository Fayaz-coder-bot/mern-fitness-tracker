const { z } = require('zod');
const { UNITS, THEMES } = require('../config/constants');

const updateProfileSchema = z.object({
  body: z.object({
    name: z
      .string()
      .trim()
      .min(2, 'Name must be at least 2 characters')
      .max(100)
      .optional(),
    email: z.string().trim().toLowerCase().email('Invalid email').optional(),
  }),
});

const updateSettingsSchema = z.object({
  body: z
    .object({
      units: z.enum(UNITS).optional(),
      theme: z.enum(THEMES).optional(),
      notifications: z.boolean().optional(),
    })
    .refine((d) => Object.keys(d).length > 0, {
      message: 'At least one setting required',
    }),
});

module.exports = { updateProfileSchema, updateSettingsSchema };