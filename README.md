# FarmConnect 🌾

A modern agricultural e-commerce platform built with Next.js, Clerk authentication, and Supabase. FarmConnect empowers farmers to sell their products directly to consumers while providing comprehensive admin tools for platform management.

## 🚀 Platform Features

### 🔐 Authentication & Authorization
- **Secure User Authentication**: Powered by Clerk with social login options
- **Role-Based Access Control**: Three distinct user roles (User, Farmer, Admin)
- **Protected Routes**: Automatic role-based page access and API endpoint protection
- **Session Management**: Persistent user sessions with automatic profile creation

### 🛒 E-Commerce Features

#### **Marketplace**
- **Product Browsing**: Browse all available products with filtering and search
- **Product Categories**: Organized product listings by farming categories
- **Product Images**: High-quality product images with optimized loading
- **Stock Management**: Real-time stock quantity display
- **Pricing**: Transparent pricing with decimal precision
- **Product Ratings**: Star-based rating system for products

#### **Shopping Cart**
- **Add to Cart**: One-click product addition to shopping cart
- **Cart Management**: Add, remove, and update item quantities
- **Real-time Updates**: Live cart total calculation
- **Stock Validation**: Prevents adding more items than available stock
- **Cart Persistence**: Cart items persist across browser sessions

#### **Order Management**
- **Checkout Process**: Streamlined checkout with order confirmation
- **Order History**: Complete order tracking and history
- **Order Status Tracking**: Real-time order status updates (Pending, Confirmed, Shipped, Delivered, Cancelled)
- **Order Details**: Detailed order information with product details
- **Order Actions**: Cancel orders, track delivery, contact sellers

### 👨‍🌾 Farmer Features

#### **Farmer Registration**
- **Application System**: Apply to become a verified farmer
- **Profile Information**: Submit personal details, location, and farming type
- **Application Tracking**: Track application status (Pending, Approved, Rejected)
- **Verification Process**: Admin approval workflow for farmer accounts

#### **Product Management**
- **Product Creation**: Add new products with detailed information
- **Product Editing**: Update product details, pricing, and descriptions
- **Image Upload**: Upload and manage product images with storage integration
- **Inventory Control**: Track and update stock quantities
- **Product Categories**: Organize products by farming categories
- **Product Status**: Activate/deactivate product listings
- **Bulk Operations**: Manage multiple products efficiently

#### **Order Processing**
- **Incoming Orders**: View and manage all incoming orders
- **Order Confirmation**: Confirm or reject customer orders
- **Order Status Updates**: Update order status (Confirmed, Shipped, Delivered)
- **Order History**: Complete order history with customer details
- **Revenue Tracking**: Track earnings and sales performance

#### **Farmer Dashboard**
- **Sales Analytics**: View sales statistics and performance metrics
- **Product Statistics**: Track product performance and inventory levels
- **Order Management**: Centralized order processing interface
- **Profile Management**: Update farmer profile and business information

### 👤 User Features

#### **Shopping Experience**
- **Marketplace Access**: Browse and search all available products
- **Product Discovery**: Discover fresh agricultural products from local farmers
- **Secure Checkout**: Safe and secure payment processing
- **Order Tracking**: Real-time order status and delivery tracking
- **Purchase History**: Complete order history and reorder functionality

#### **Account Management**
- **Profile Management**: Update personal information and preferences
- **Order History**: View all past and current orders
- **Farmer Applications**: Apply to become a verified farmer
- **Account Settings**: Manage account preferences and notifications

### 🛡️ Admin Features

#### **Platform Management**
- **User Management**: Manage all user accounts and roles
- **Role Assignment**: Assign and modify user roles (User, Farmer, Admin)
- **Account Moderation**: Monitor and moderate user accounts
- **Platform Statistics**: Comprehensive dashboard with key metrics

#### **Farmer Request Management**
- **Application Review**: Review and process farmer applications
- **Approval Workflow**: Approve or reject farmer applications
- **Application Tracking**: Track application status and history
- **Verification Process**: Ensure quality control for farmer accounts

#### **Content Moderation**
- **Product Moderation**: Review and moderate product listings
- **Order Monitoring**: Monitor platform orders and transactions
- **Quality Control**: Ensure product quality and compliance
- **Dispute Resolution**: Handle customer and farmer disputes

#### **Analytics & Reporting**
- **Platform Statistics**: Real-time platform metrics and analytics
- **User Analytics**: Track user growth and engagement
- **Sales Analytics**: Monitor platform sales and revenue
- **Performance Metrics**: Track platform performance and health

#### **Admin Dashboard**
- **Overview Statistics**: Key platform metrics at a glance
- **Recent Activity**: Monitor recent user and order activity
- **Pending Requests**: Manage pending farmer applications
- **Quick Actions**: Fast access to common admin tasks

### 🛠️ Technical Features

#### **Database & Storage**
- **PostgreSQL Database**: Robust data storage with Supabase
- **Image Storage**: Secure product image storage with Supabase Storage
- **Row Level Security**: Advanced security policies for data protection
- **Real-time Updates**: Live data synchronization across the platform

#### **Performance & Security**
- **Optimized Loading**: Fast page loads with Next.js optimization
- **Image Optimization**: Automatic image compression and optimization
- **Security Policies**: Comprehensive security measures and data protection
- **Error Handling**: Robust error handling and user feedback

#### **User Experience**
- **Responsive Design**: Mobile-first responsive design
- **Modern UI**: Clean, modern interface with ShadCN UI components
- **Accessibility**: WCAG compliant accessibility features
- **Loading States**: Smooth loading states and user feedback

## 🛠️ Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Authentication**: Clerk
- **Database**: Supabase (PostgreSQL)
- **Storage**: Supabase Storage
- **Styling**: Tailwind CSS + ShadCN UI
- **State Management**: React Hooks + Context API
- **Icons**: Lucide React
- **Notifications**: Sonner Toast
- **Type Safety**: TypeScript

## 📊 Database Schema

### Core Tables
- `user_profiles`: User information and roles
- `farmer_requests`: Farmer application submissions
- `products`: Product listings with inventory management
- `orders`: Purchase transactions and order tracking

### Advanced Features
- **Automatic Triggers**: Real-time data updates and profile creation
- **Indexes**: Optimized database performance with strategic indexing
- **Type Safety**: Custom PostgreSQL types for data integrity
- **Audit Trails**: Complete audit trails for all transactions

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- Supabase account
- Clerk account

### Environment Variables
Create a `.env.local` file with:

```env
# Clerk
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=your_clerk_publishable_key
CLERK_SECRET_KEY=your_clerk_secret_key

# Supabase
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_supabase_service_role_key
```

### Database Setup
1. Run the SQL schema in `supabase-schema.sql` in your Supabase SQL editor
2. Run the storage policies in `storage-policies.sql` for image upload functionality
3. Set up the triggers for automatic profile creation

### Installation
```bash
npm install
npm run dev
```

## 👥 Role System

### User (Default)
- Browse marketplace and search products
- Add items to cart and manage shopping cart
- Place orders and track order status
- View order history and reorder products
- Apply to become a verified farmer
- Manage personal profile and preferences

### Farmer
- All user capabilities
- Create and manage product listings
- Upload product images and manage inventory
- Process incoming orders and update order status
- View sales analytics and performance metrics
- Manage farmer profile and business information

### Admin
- All farmer capabilities
- Approve/reject farmer applications
- Manage user roles and permissions
- Access comprehensive platform statistics
- Moderate products and user accounts
- Monitor platform health and performance

## 📁 Project Structure

```
FarmConnect/
├── app/
│   ├── (auth)/              # Authentication pages
│   ├── admin/               # Admin dashboard and management
│   ├── api/                 # API routes for all functionality
│   ├── cart/                # Shopping cart functionality
│   ├── dashboard/           # User dashboards (user/farmer/admin)
│   ├── farmer/              # Farmer-specific features
│   ├── farmer-request/      # Farmer application system
│   ├── marketplace/         # Product browsing and shopping
│   └── orders/              # Order management and tracking
├── components/
│   ├── admin/              # Admin-specific components
│   ├── ui/                 # Reusable UI components
│   └── *.tsx              # Feature-specific components
├── lib/
│   ├── auth.ts            # Authentication utilities
│   ├── database.ts        # Database functions and queries
│   ├── supabase/          # Supabase client configuration
│   └── types.ts           # TypeScript type definitions
├── supabase-schema.sql    # Complete database schema
└── storage-policies.sql   # Storage bucket and policy setup
```

## 🔧 Development

### Adding New Features
1. Create database functions in `lib/database.ts`
2. Add TypeScript types in `lib/types.ts`
3. Create API routes in `app/api/`
4. Build UI components in `components/`

### Role-Based Access
Use the auth utilities in `lib/auth.ts`:
- `requireAuth()` - Ensure user is authenticated
- `requireRole('farmer')` - Ensure user has specific role
- `requireAdmin()` - Ensure user is admin

## 🚀 Deployment

The application is ready for deployment on Vercel, Netlify, or any Next.js-compatible platform.

## 📈 Platform Statistics

The platform provides comprehensive analytics including:
- Total users and user growth
- Active farmers and farmer applications
- Product listings and inventory levels
- Order volume and revenue tracking
- Platform performance metrics

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## 📄 License

MIT License - see LICENSE file for details.

---

**FarmConnect** - Connecting farmers directly to consumers through modern e-commerce technology. 🌾
