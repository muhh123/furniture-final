import mongoose, { Schema, Document } from 'mongoose';

// Local types until shared package is built
export enum FurnitureCategory {
  SOFA = 'sofa',
  CHAIR = 'chair',
  TABLE = 'table',
  BED = 'bed',
  WARDROBE = 'wardrobe',
  BOOKSHELF = 'bookshelf',
  DESK = 'desk',
  CABINET = 'cabinet',
  LIGHTING = 'lighting',
  DECOR = 'decor'
}

export interface Dimensions {
  width: number;
  height: number;
  depth: number;
  unit: 'cm' | 'inch';
}

export interface Review {
  id: string;
  userId: string;
  userName: string;
  rating: number;
  comment: string;
  createdAt: Date;
}

export interface Furniture {
  id: string;
  name: string;
  description: string;
  price: number;
  category: FurnitureCategory;
  images: string[];
  dimensions: Dimensions;
  material: string;
  color: string;
  inStock: boolean;
  stockQuantity: number;
  brand: string;
  rating: number;
  reviews: Review[];
  createdAt: Date;
  updatedAt: Date;
}

export interface FurnitureDocument extends Omit<Furniture, 'id'>, Document {}

const DimensionsSchema = new Schema({
  width: { type: Number, required: true },
  height: { type: Number, required: true },
  depth: { type: Number, required: true },
  unit: { type: String, enum: ['cm', 'inch'], default: 'cm' }
});

const ReviewSchema = new Schema({
  userId: { type: String, required: true },
  userName: { type: String, required: true },
  rating: { type: Number, required: true, min: 1, max: 5 },
  comment: { type: String, required: true },
  createdAt: { type: Date, default: Date.now }
});

const FurnitureSchema = new Schema({
  name: { 
    type: String, 
    required: true,
    trim: true,
    maxlength: 200
  },
  description: { 
    type: String, 
    required: true,
    maxlength: 2000
  },
  price: { 
    type: Number, 
    required: true,
    min: 0
  },
  category: { 
    type: String, 
    required: true,
    enum: Object.values(FurnitureCategory)
  },
  images: [{ 
    type: String, 
    required: true 
  }],
  dimensions: {
    type: DimensionsSchema,
    required: true
  },
  material: { 
    type: String, 
    required: true,
    trim: true
  },
  color: { 
    type: String, 
    required: true,
    trim: true
  },
  inStock: { 
    type: Boolean, 
    default: true 
  },
  stockQuantity: { 
    type: Number, 
    required: true,
    min: 0
  },
  brand: { 
    type: String, 
    required: true,
    trim: true
  },
  rating: { 
    type: Number, 
    default: 0,
    min: 0,
    max: 5
  },
  reviews: [ReviewSchema]
}, {
  timestamps: true,
  toJSON: {
    transform: function(doc: any, ret: any) {
      ret.id = ret._id.toString();
      delete ret._id;
      delete ret.__v;
      return ret;
    }
  }
});

// Indexes for better query performance
FurnitureSchema.index({ category: 1 });
FurnitureSchema.index({ price: 1 });
FurnitureSchema.index({ rating: -1 });
FurnitureSchema.index({ brand: 1 });
FurnitureSchema.index({ name: 'text', description: 'text' });

export default mongoose.model<FurnitureDocument>('Furniture', FurnitureSchema);
