# Furniture Web App

A modern, full-stack furniture e-commerce application built with the MERN stack, Next.js, TypeScript, and Tailwind CSS in a monorepo structure.

## 🚀 Tech Stack

- **Frontend**: Next.js 14, React 18, TypeScript, Tailwind CSS
- **Backend**: Node.js, Express.js, TypeScript
- **Database**: MongoDB with Mongoose
- **Monorepo**: Turborepo
- **Authentication**: JWT
- **Styling**: Tailwind CSS with custom design system
- **Icons**: Lucide React

## 📁 Project Structure

```
furniture-web-app/
├── apps/
│   ├── web/          # Next.js frontend application
│   └── api/          # Express.js backend API
├── packages/
│   └── shared/       # Shared TypeScript types and utilities
├── package.json      # Root package.json with workspace configuration
├── turbo.json        # Turborepo configuration
└── README.md
```

## 🛠️ Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn
- MongoDB (local or cloud instance)

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd furniture-web-app
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   
   For the API server:
   ```bash
   cd apps/api
   cp .env.example .env
   ```
   
   Edit the `.env` file with your configuration:
   ```env
   PORT=5000
   NODE_ENV=development
   MONGODB_URI=mongodb://localhost:27017/furniture-store
   JWT_SECRET=your-super-secret-jwt-key-here
   FRONTEND_URL=http://localhost:3000
   ```

4. **Start MongoDB**
   
   Make sure MongoDB is running on your system:
   ```bash
   # If using local MongoDB
   mongod
   
   # Or use MongoDB Atlas cloud database
   # Update MONGODB_URI in .env file accordingly
   ```

5. **Run the development servers**
   ```bash
   # From the root directory, start both frontend and backend
   npm run dev
   ```

   This will start:
   - Frontend at `http://localhost:3000`
   - Backend API at `http://localhost:5000`

## 🏗️ Development

### Available Scripts

From the root directory:

- `npm run dev` - Start all applications in development mode
- `npm run build` - Build all applications for production
- `npm run lint` - Run linting across all packages
- `npm run type-check` - Run TypeScript type checking
- `npm run clean` - Clean build artifacts

### Individual App Scripts

**Frontend (apps/web):**
- `npm run dev` - Start Next.js development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

**Backend (apps/api):**
- `npm run dev` - Start development server with nodemon
- `npm run build` - Compile TypeScript to JavaScript
- `npm run start` - Start production server
- `npm run type-check` - Run TypeScript type checking

**Shared Package (packages/shared):**
- `npm run build` - Compile TypeScript types
- `npm run dev` - Watch mode for development

## 📊 API Endpoints

### Furniture
- `GET /api/furniture` - Get all furniture with filtering and pagination
- `GET /api/furniture/:id` - Get single furniture item
- `POST /api/furniture` - Create new furniture item
- `PUT /api/furniture/:id` - Update furniture item
- `DELETE /api/furniture/:id` - Delete furniture item

### Users
- `POST /api/users/register` - Register new user
- `POST /api/users/login` - Login user
- `GET /api/users/profile` - Get user profile (authenticated)
- `PUT /api/users/profile` - Update user profile (authenticated)

### Cart
- `GET /api/cart` - Get user's cart (authenticated)
- `POST /api/cart/add` - Add item to cart (authenticated)
- `PUT /api/cart/update` - Update cart item quantity (authenticated)
- `DELETE /api/cart/remove` - Remove item from cart (authenticated)
- `DELETE /api/cart/clear` - Clear entire cart (authenticated)

### Orders
- `POST /api/orders` - Create new order (authenticated)
- `GET /api/orders` - Get user's orders (authenticated)
- `GET /api/orders/:id` - Get specific order (authenticated)
- `PUT /api/orders/:id/status` - Update order status (authenticated)

## 🎨 Design System

The application uses a custom design system built with Tailwind CSS:

### Colors
- **Primary**: Blue color palette for main brand elements
- **Secondary**: Gray color palette for secondary elements
- **Success/Error/Warning**: Standard semantic colors

### Components
- **Buttons**: `.btn-primary`, `.btn-secondary`
- **Cards**: `.card`
- **Form Inputs**: `.input-field`

### Typography
- Font: Inter (Google Fonts)
- Responsive typography scales

## 🔧 Configuration

### Turborepo
The project uses Turborepo for efficient monorepo management with:
- Parallel execution of tasks
- Intelligent caching
- Dependency-aware task scheduling

### TypeScript
Shared types are defined in `packages/shared` and used across both frontend and backend for type safety.

### Database Schema
The application uses MongoDB with Mongoose schemas for:
- **Furniture**: Product information, pricing, inventory
- **Users**: Authentication and profile data
- **Cart**: Shopping cart items (in-memory for demo)
- **Orders**: Order history and status tracking (in-memory for demo)

## 🚀 Deployment

### Frontend (Vercel/Netlify)
```bash
cd apps/web
npm run build
```

### Backend (Railway/Heroku/DigitalOcean)
```bash
cd apps/api
npm run build
npm start
```

### Environment Variables for Production
- Set `NODE_ENV=production`
- Use a secure `JWT_SECRET`
- Configure production MongoDB URI
- Set appropriate CORS origins

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🆘 Support

For support, email support@furnistore.com or create an issue in the repository.

---

**Happy coding! 🪑✨**
