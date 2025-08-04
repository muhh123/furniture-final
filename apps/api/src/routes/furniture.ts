import express from 'express';
import { body, query, validationResult } from 'express-validator';
import Furniture from '../models/Furniture';

// Temporary local types until shared package is built
interface ApiResponse<T> {
  success: boolean;
  data?: T;
  message?: string;
  error?: string;
}

interface PaginatedResponse<T> {
  data: T[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

interface FurnitureFilters {
  category?: string;
  minPrice?: number;
  maxPrice?: number;
  material?: string;
  color?: string;
  inStock?: boolean;
  brand?: string;
  minRating?: number;
}

interface SearchParams {
  query?: string;
  filters?: FurnitureFilters;
  sortBy?: 'price' | 'rating' | 'name' | 'createdAt';
  sortOrder?: 'asc' | 'desc';
  page?: number;
  limit?: number;
}

const router = express.Router();

// Validation middleware
const handleValidationErrors = (req: express.Request, res: express.Response, next: express.NextFunction) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({
      success: false,
      message: 'Validation errors',
      errors: errors.array()
    });
  }
  next();
};

// GET /api/furniture - Get all furniture with search and filters
router.get('/', [
  query('page').optional().isInt({ min: 1 }).toInt(),
  query('limit').optional().isInt({ min: 1, max: 50 }).toInt(),
  query('category').optional().isString(),
  query('minPrice').optional().isFloat({ min: 0 }).toFloat(),
  query('maxPrice').optional().isFloat({ min: 0 }).toFloat(),
  query('material').optional().isString(),
  query('color').optional().isString(),
  query('brand').optional().isString(),
  query('inStock').optional().isBoolean().toBoolean(),
  query('sortBy').optional().isIn(['price', 'rating', 'name', 'createdAt']),
  query('sortOrder').optional().isIn(['asc', 'desc']),
  query('query').optional().isString()
], handleValidationErrors, async (req: express.Request, res: express.Response) => {
  try {
    // Extract query parameters with proper typing
    const page = parseInt(req.query.page as string) || 1;
    const limit = parseInt(req.query.limit as string) || 12;
    const category = req.query.category as string;
    const minPrice = req.query.minPrice ? parseFloat(req.query.minPrice as string) : undefined;
    const maxPrice = req.query.maxPrice ? parseFloat(req.query.maxPrice as string) : undefined;
    const material = req.query.material as string;
    const color = req.query.color as string;
    const brand = req.query.brand as string;
    const inStock = req.query.inStock ? req.query.inStock === 'true' : undefined;
    const sortBy = (req.query.sortBy as string) || 'createdAt';
    const sortOrder = (req.query.sortOrder as string) || 'desc';
    const searchQuery = req.query.query as string;

    // Build filter object
    const filters: any = {};
    
    if (category) filters.category = category;
    if (minPrice !== undefined || maxPrice !== undefined) {
      filters.price = {};
      if (minPrice !== undefined) filters.price.$gte = minPrice;
      if (maxPrice !== undefined) filters.price.$lte = maxPrice;
    }
    if (material) filters.material = new RegExp(material, 'i');
    if (color) filters.color = new RegExp(color, 'i');
    if (brand) filters.brand = new RegExp(brand, 'i');
    if (inStock !== undefined) filters.inStock = inStock;

    // Text search
    if (searchQuery) {
      filters.$text = { $search: searchQuery };
    }

    // Sort object
    const sort: any = {};
    sort[sortBy] = sortOrder === 'asc' ? 1 : -1;

    // Execute query with pagination
    const skip = (page - 1) * limit;
    const [furniture, total] = await Promise.all([
      Furniture.find(filters)
        .sort(sort)
        .skip(skip)
        .limit(limit)
        .lean(),
      Furniture.countDocuments(filters)
    ]);

    const response: ApiResponse<PaginatedResponse<any>> = {
      success: true,
      data: {
        data: furniture,
        pagination: {
          page,
          limit,
          total,
          totalPages: Math.ceil(total / limit)
        }
      }
    };

    res.json(response);
  } catch (error) {
    console.error('Error fetching furniture:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch furniture',
      error: error instanceof Error ? error.message : 'Unknown error'
    });
  }
});

// GET /api/furniture/:id - Get single furniture item
router.get('/:id', async (req: express.Request, res: express.Response) => {
  try {
    const furniture = await Furniture.findById(req.params.id);
    
    if (!furniture) {
      return res.status(404).json({
        success: false,
        message: 'Furniture not found'
      });
    }

    const response: ApiResponse<any> = {
      success: true,
      data: furniture
    };

    res.json(response);
  } catch (error) {
    console.error('Error fetching furniture:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch furniture',
      error: error instanceof Error ? error.message : 'Unknown error'
    });
  }
});

// POST /api/furniture - Create new furniture item
router.post('/', [
  body('name').notEmpty().trim().isLength({ max: 200 }),
  body('description').notEmpty().trim().isLength({ max: 2000 }),
  body('price').isFloat({ min: 0 }),
  body('category').notEmpty().isString(),
  body('images').isArray({ min: 1 }),
  body('dimensions.width').isFloat({ min: 0 }),
  body('dimensions.height').isFloat({ min: 0 }),
  body('dimensions.depth').isFloat({ min: 0 }),
  body('material').notEmpty().trim(),
  body('color').notEmpty().trim(),
  body('stockQuantity').isInt({ min: 0 }),
  body('brand').notEmpty().trim()
], handleValidationErrors, async (req: express.Request, res: express.Response) => {
  try {
    const furniture = new Furniture(req.body);
    await furniture.save();

    const response: ApiResponse<any> = {
      success: true,
      data: furniture,
      message: 'Furniture created successfully'
    };

    res.status(201).json(response);
  } catch (error) {
    console.error('Error creating furniture:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to create furniture',
      error: error instanceof Error ? error.message : 'Unknown error'
    });
  }
});

// PUT /api/furniture/:id - Update furniture item
router.put('/:id', [
  body('name').optional().trim().isLength({ max: 200 }),
  body('description').optional().trim().isLength({ max: 2000 }),
  body('price').optional().isFloat({ min: 0 }),
  body('category').optional().isString(),
  body('images').optional().isArray({ min: 1 }),
  body('dimensions.width').optional().isFloat({ min: 0 }),
  body('dimensions.height').optional().isFloat({ min: 0 }),
  body('dimensions.depth').optional().isFloat({ min: 0 }),
  body('material').optional().trim(),
  body('color').optional().trim(),
  body('stockQuantity').optional().isInt({ min: 0 }),
  body('brand').optional().trim()
], handleValidationErrors, async (req: express.Request, res: express.Response) => {
  try {
    const furniture = await Furniture.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!furniture) {
      return res.status(404).json({
        success: false,
        message: 'Furniture not found'
      });
    }

    const response: ApiResponse<any> = {
      success: true,
      data: furniture,
      message: 'Furniture updated successfully'
    };

    res.json(response);
  } catch (error) {
    console.error('Error updating furniture:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to update furniture',
      error: error instanceof Error ? error.message : 'Unknown error'
    });
  }
});

// DELETE /api/furniture/:id - Delete furniture item
router.delete('/:id', async (req: express.Request, res: express.Response) => {
  try {
    const furniture = await Furniture.findByIdAndDelete(req.params.id);

    if (!furniture) {
      return res.status(404).json({
        success: false,
        message: 'Furniture not found'
      });
    }

    const response: ApiResponse<null> = {
      success: true,
      message: 'Furniture deleted successfully'
    };

    res.json(response);
  } catch (error) {
    console.error('Error deleting furniture:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to delete furniture',
      error: error instanceof Error ? error.message : 'Unknown error'
    });
  }
});

export default router;
