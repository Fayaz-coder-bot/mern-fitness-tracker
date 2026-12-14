const { z } = require('zod');

const createFeedbackSchema = z.object({
  body: z.object({
    subject: z.string().trim().min(3, 'Subject must be at least 3 characters').max(200),
    message: z.string().trim().min(10, 'Message must be at least 10 characters').max(5000),
  }),
});

module.exports = { createFeedbackSchema };