const { z } = require('zod');

const createEnquiryValidator = z.object({
  body: z.object({
    name: z.string().min(2, 'Name is required'),
    email: z.string().email('Valid email is required'),
    phone: z.string().optional(),
    company: z.string().optional(),
    category: z.string().optional(),
    quantity: z.number().optional(),
    budget: z.string().optional(),
    message: z.string().min(5, 'Message must be at least 5 characters long'),
  }),
});

module.exports = { createEnquiryValidator };
