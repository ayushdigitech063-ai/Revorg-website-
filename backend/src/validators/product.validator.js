const { z } = require('zod');

const createProductValidator = z.object({
  body: z.object({
    name: z.string().min(2, 'Product name is required'),
    category: z.string().min(2, 'Category is required'),
    price: z.union([z.number(), z.string().regex(/^\d+$/).transform(Number)]).optional(),
    moq: z.union([z.number(), z.string().regex(/^\d+$/).transform(Number)]).optional(),
    description: z.string().optional(),
    shortDescription: z.string().optional(),
    image: z.string().optional(),
    status: z.enum(['Active', 'Draft', 'Archived']).optional(),
    isCustomizable: z.boolean().optional(),
    isFeatured: z.boolean().optional(),
  }),
});

const updateProductValidator = z.object({
  body: z.object({
    name: z.string().min(2).optional(),
    category: z.string().min(2).optional(),
    price: z.union([z.number(), z.string().regex(/^\d+$/).transform(Number)]).optional(),
    moq: z.union([z.number(), z.string().regex(/^\d+$/).transform(Number)]).optional(),
    description: z.string().optional(),
    shortDescription: z.string().optional(),
    image: z.string().optional(),
    status: z.enum(['Active', 'Draft', 'Archived']).optional(),
    isCustomizable: z.boolean().optional(),
    isFeatured: z.boolean().optional(),
  }),
});

module.exports = { createProductValidator, updateProductValidator };
