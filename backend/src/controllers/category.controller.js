const Category = require('../models/Category');
const { ApiError } = require('../utils/ApiError');
const { ApiResponse } = require('../utils/ApiResponse');
const { asyncHandler } = require('../utils/asyncHandler');

const sampleCategories = [
  { _id: 'cat-1', name: 'Executive Kits', description: 'Curated luxury hampers for board members and leadership', productCount: 14, status: 'Active' },
  { _id: 'cat-2', name: 'Drinkware', description: 'Double-walled insulated bottles and copper-lined mugs', productCount: 18, status: 'Active' },
  { _id: 'cat-3', name: 'Tech Gadgets', description: 'Wireless charging stations, ANC headphones & power hubs', productCount: 22, status: 'Active' },
  { _id: 'cat-4', name: 'Desk Accessories', description: 'Sustainable wood organizers, brass pen holders and planners', productCount: 16, status: 'Active' },
  { _id: 'cat-5', name: 'Festive Hampers', description: 'Artisanal festive collections with dry fruits & brass diyas', productCount: 12, status: 'Active' },
];

let inMemoryCategories = [...sampleCategories];

const getCategories = asyncHandler(async (req, res) => {
  try {
    const list = await Category.find().sort({ createdAt: -1 });
    if (list && list.length > 0) return res.status(200).json(new ApiResponse(200, list, 'Categories fetched'));
  } catch (err) {}
  return res.status(200).json(new ApiResponse(200, inMemoryCategories, 'Categories fetched'));
});

const createCategory = asyncHandler(async (req, res) => {
  const { name, description, image, status } = req.body;
  if (!name) throw new ApiError(400, 'Category name is required');

  const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '');

  try {
    const cat = await Category.create({
      name,
      slug,
      description: description || '',
      image: image || '/images/categories/gift-boxes-hd.png',
      status: status || 'Active',
      productCount: 0,
    });
    return res.status(201).json(new ApiResponse(201, cat, 'Category created successfully in MongoDB'));
  } catch (err) {
    console.error('[Category Create Error]:', err.message);
    if (err.code === 11000) {
      throw new ApiError(400, 'A category with this name or slug already exists');
    }
    throw new ApiError(500, `Failed to create category: ${err.message}`);
  }
});

const updateCategory = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const updateData = { ...req.body };
  if (updateData.name && !updateData.slug) {
    updateData.slug = updateData.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '');
  }

  const updated = await Category.findByIdAndUpdate(id, updateData, { new: true, runValidators: true });
  if (!updated) throw new ApiError(404, 'Category not found in database');
  return res.status(200).json(new ApiResponse(200, updated, 'Category updated successfully'));
});

const deleteCategory = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const deleted = await Category.findByIdAndDelete(id);
  if (!deleted) throw new ApiError(404, 'Category not found in database');
  return res.status(200).json(new ApiResponse(200, { id }, 'Category deleted successfully'));
});

module.exports = { getCategories, createCategory, updateCategory, deleteCategory };
