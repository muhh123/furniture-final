import express from 'express';
import { body, validationResult } from 'express-validator';
import { authenticateToken } from './users';

// Temporary local types until shared package is built
interface ApiResponse<T> {
  success: boolean;
  data?: T;
  message?: string;
  error?: string;
}

interface CartItem {
  furnitureId: string;
  quantity: number;
  selectedColor?: string;
}

interface Cart {
  items: CartItem[];
  totalAmount: number;
}

const router = express.Router();

// Simple in-memory cart storage (in production, use Redis or database)
const carts = new Map<string, Cart>();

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

// GET /api/cart - Get user's cart
router.get('/', authenticateToken, async (req: any, res: express.Response) => {
  try {
    const userId = (req.user._id as any).toString();
    const cart = carts.get(userId) || { items: [], totalAmount: 0 };

    const response: ApiResponse<Cart> = {
      success: true,
      data: cart
    };

    res.json(response);
  } catch (error) {
    console.error('Cart fetch error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch cart',
      error: error instanceof Error ? error.message : 'Unknown error'
    });
  }
});

// POST /api/cart/add - Add item to cart
router.post('/add', authenticateToken, [
  body('furnitureId').notEmpty().isString(),
  body('quantity').isInt({ min: 1 }),
  body('selectedColor').optional().isString()
], handleValidationErrors, async (req: any, res: express.Response) => {
  try {
    const userId = (req.user._id as any).toString();
    const { furnitureId, quantity, selectedColor } = req.body;

    let cart = carts.get(userId) || { items: [], totalAmount: 0 };

    // Check if item already exists in cart
    const existingItemIndex = cart.items.findIndex((item: CartItem) => 
      item.furnitureId === furnitureId && item.selectedColor === selectedColor
    );

    if (existingItemIndex > -1) {
      // Update quantity
      cart.items[existingItemIndex].quantity += quantity;
    } else {
      // Add new item
      cart.items.push({
        furnitureId,
        quantity,
        selectedColor
      });
    }

    carts.set(userId, cart);

    const response: ApiResponse<Cart> = {
      success: true,
      data: cart,
      message: 'Item added to cart successfully'
    };

    res.json(response);
  } catch (error) {
    console.error('Add to cart error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to add item to cart',
      error: error instanceof Error ? error.message : 'Unknown error'
    });
  }
});

// PUT /api/cart/update - Update cart item quantity
router.put('/update', authenticateToken, [
  body('furnitureId').notEmpty().isString(),
  body('quantity').isInt({ min: 0 }),
  body('selectedColor').optional().isString()
], handleValidationErrors, async (req: any, res: express.Response) => {
  try {
    const userId = (req.user._id as any).toString();
    const { furnitureId, quantity, selectedColor } = req.body;

    let cart = carts.get(userId) || { items: [], totalAmount: 0 };

    const itemIndex = cart.items.findIndex((item: CartItem) => 
      item.furnitureId === furnitureId && item.selectedColor === selectedColor
    );

    if (itemIndex === -1) {
      return res.status(404).json({
        success: false,
        message: 'Item not found in cart'
      });
    }

    if (quantity === 0) {
      // Remove item from cart
      cart.items.splice(itemIndex, 1);
    } else {
      // Update quantity
      cart.items[itemIndex].quantity = quantity;
    }

    carts.set(userId, cart);

    const response: ApiResponse<Cart> = {
      success: true,
      data: cart,
      message: 'Cart updated successfully'
    };

    res.json(response);
  } catch (error) {
    console.error('Cart update error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to update cart',
      error: error instanceof Error ? error.message : 'Unknown error'
    });
  }
});

// DELETE /api/cart/remove - Remove item from cart
router.delete('/remove', authenticateToken, [
  body('furnitureId').notEmpty().isString(),
  body('selectedColor').optional().isString()
], handleValidationErrors, async (req: any, res: express.Response) => {
  try {
    const userId = (req.user._id as any).toString();
    const { furnitureId, selectedColor } = req.body;

    let cart = carts.get(userId) || { items: [], totalAmount: 0 };

    const itemIndex = cart.items.findIndex((item: CartItem) => 
      item.furnitureId === furnitureId && item.selectedColor === selectedColor
    );

    if (itemIndex === -1) {
      return res.status(404).json({
        success: false,
        message: 'Item not found in cart'
      });
    }

    cart.items.splice(itemIndex, 1);
    carts.set(userId, cart);

    const response: ApiResponse<Cart> = {
      success: true,
      data: cart,
      message: 'Item removed from cart successfully'
    };

    res.json(response);
  } catch (error) {
    console.error('Remove from cart error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to remove item from cart',
      error: error instanceof Error ? error.message : 'Unknown error'
    });
  }
});

// DELETE /api/cart/clear - Clear entire cart
router.delete('/clear', authenticateToken, async (req: any, res: express.Response) => {
  try {
    const userId = (req.user._id as any).toString();
    carts.delete(userId);

    const response: ApiResponse<any> = {
      success: true,
      message: 'Cart cleared successfully'
    };

    res.json(response);
  } catch (error) {
    console.error('Clear cart error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to clear cart',
      error: error instanceof Error ? error.message : 'Unknown error'
    });
  }
});

export default router;
