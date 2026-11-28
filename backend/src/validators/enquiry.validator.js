const { z } = require('zod');

const phoneRegex = /^[6-9]\d{9}$/;

const createEnquiryValidator = z.object({
  body: z.object({
    name: z.string().trim().min(2, 'Name must be at least 2 characters'),
    email: z.string().trim().email('Please enter a valid email address'),
    phone: z.string()
      .trim()
      .refine(
        (val) => {
          if (!val) return true; // optional in backend if empty
          const digits = val.replace(/\D/g, '');
          const clean = digits.length > 10 && digits.startsWith('91') ? digits.slice(2) : digits;
          return phoneRegex.test(clean);
        },
        { message: 'Phone number must be a valid 10-digit Indian mobile number' }
      ),
    company: z.string().optional(),
    category: z.string().optional(),
    quantity: z.union([z.number(), z.string()]).optional(),
    budget: z.string().optional(),
    product: z.string().optional(),
    location: z.string().optional(),
    city: z.string().optional(),
    message: z.string().optional().default('Corporate Gifting Quote Request'),
  }),
});

module.exports = { createEnquiryValidator };
