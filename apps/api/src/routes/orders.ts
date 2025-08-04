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

enum OrderStatus {
  PENDING = 'pending',
  CONFIRMED = 'confirmed',
  PROCESSING = 'processing',
  SHIPPED = 'shipped',
  DELIVERED = 'delivered',
  CANCELLED = 'cancelled'
}

interface OrderItem {
  furnitureId: string;
  furnitureName: string;
  quantity: number;
  price: number;
}

interface ShippingAddress {
  street: string;
  city: string;
  state: string;
  zipCode: string;
  country: string;
}

interface Order {
  id: string;
  userId: string;
  items: OrderItem[];
  totalAmount: number;
  status: OrderStatus;
  shippingAddress: ShippingAddress;
  paymentMethod: string;
  createdAt: Date;
  updatedAt: Date;
}

const router = express.Router();

// Simple in-memory order storage (in production, use database)
const orders = new Map<string, Order>();
let orderCounter = 1;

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

// POST /api/orders - Create new order
router.post('/', authenticateToken, [
  body('items').isArray({ min: 1 }),
  body('items.*.furnitureId').notEmpty().isString(),
  body('items.*.furnitureName').notEmpty().isString(),
  body('items.*.quantity').isInt({ min: 1 }),
  body('items.*.price').isFloat({ min: 0 }),
  body('totalAmount').isFloat({ min: 0 }),
  body('shippingAddress.street').notEmpty().trim(),
  body('shippingAddress.city').notEmpty().trim(),
  body('shippingAddress.state').notEmpty().trim(),
  body('shippingAddress.zipCode').notEmpty().trim(),
  body('shippingAddress.country').notEmpty().trim(),
  body('paymentMethod').notEmpty().isString()
], handleValidationErrors, async (req: any, res: express.Response) => {
  try {
    const userId = req.user._id.toString();
    const { items, totalAmount, shippingAddress, paymentMethod } = req.body;

    const orderId = `order_${orderCounter++}`;
    const order: Order = {
      id: orderId,
      userId,
      items,
      totalAmount,
      status: OrderStatus.PENDING,
      shippingAddress,
      paymentMethod,
      createdAt: new Date(),
      updatedAt: new Date()
    };

    orders.set(orderId, order);

    const response: ApiResponse<Order> = {
      success: true,
      data: order,
      message: 'Order created successfully'
    };

    res.status(201).json(response);
  } catch (error) {
    console.error('Order creation error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to create order',
      error: error instanceof Error ? error.message : 'Unknown error'
    });
  }
});

// GET /api/orders - Get user's orders
router.get('/', authenticateToken, async (req: any, res: express.Response) => {
  try {
    const userId = req.user._id.toString();
    const userOrders = Array.from(orders.values()).filter((order: Order) => order.userId === userId);

    const response: ApiResponse<Order[]> = {
      success: true,
      data: userOrders
    };

    res.json(response);
  } catch (error) {
    console.error('Orders fetch error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch orders',
      error: error instanceof Error ? error.message : 'Unknown error'
    });
  }
});

// GET /api/orders/:id - Get specific order
router.get('/:id', authenticateToken, async (req: any, res: express.Response) => {
  try {
    const userId = req.user._id.toString();
    const order = orders.get(req.params.id);

    if (!order) {
      return res.status(404).json({
        success: false,
        message: 'Order not found'
      });
    }

    if (order.userId !== userId) {
      return res.status(403).json({
        success: false,
        message: 'Access denied'
      });
    }

    const response: ApiResponse<Order> = {
      success: true,
      data: order
    };

    res.json(response);
  } catch (error) {
    console.error('Order fetch error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch order',
      error: error instanceof Error ? error.message : 'Unknown error'
    });
  }
});

// PUT /api/orders/:id/status - Update order status (admin only - simplified for demo)
router.put('/:id/status', authenticateToken, [
  body('status').isIn(Object.values(OrderStatus))
], handleValidationErrors, async (req: any, res: express.Response) => {
  try {
    const order = orders.get(req.params.id);

    if (!order) {
      return res.status(404).json({
        success: false,
        message: 'Order not found'
      });
    }

    order.status = req.body.status as OrderStatus;
    order.updatedAt = new Date();
    orders.set(req.params.id, order);

    const response: ApiResponse<Order> = {
      success: true,
      data: order,
      message: 'Order status updated successfully'
    };

    res.json(response);
  } catch (error) {
    console.error('Order status update error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to update order status',
      error: error instanceof Error ? error.message : 'Unknown error'
    });
  }
});

export default router;
