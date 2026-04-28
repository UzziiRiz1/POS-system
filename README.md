# SmartPOS System

A comprehensive Point of Sale (POS) system built with modern web technologies, designed for retail businesses to streamline sales transactions, inventory management, and business operations.

## Features

- **User Authentication**: Secure JWT-based authentication with role-based access control
- **Product Management**: Complete CRUD operations for product catalog with categories and inventory tracking
- **Point of Sale**: Intuitive POS interface for processing customer transactions
- **Order Management**: Track orders with status updates and order history
- **Dashboard Analytics**: Real-time sales metrics and business insights
- **User Management**: Admin-only user creation and permission management
- **Responsive Design**: Mobile-friendly interface that works across all devices

## Tech Stack

### Frontend
- **Framework**: Next.js 15 with React 19
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **UI Components**: shadcn/ui
- **Data Visualization**: Recharts
- **Icons**: Lucide React

### Backend (When Implemented)
- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MongoDB with Mongoose ODM
- **Authentication**: JWT tokens
- **Password Security**: bcrypt hashing

## Getting Started

### Prerequisites
- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Clone the repository
```bash
git clone https://github.com/yourusername/smartpos.git
cd smartpos
```

2. Install dependencies
```bash
npm install
```

3. Run development server
```bash
npm run dev
```

4. Open browser and navigate to
```
http://localhost:3000
```

## Demo Credentials

### Admin User
- **Username**: admin
- **Password**: admin
- **Role**: Admin (full access to all features)

### Cashier User
- **Username**: cashier
- **Password**: cashier
- **Role**: Cashier (limited access - cannot manage users)

## Project Structure

```
smartpos/
├── app/                      # Next.js pages and layouts
│   ├── layout.tsx           # Root layout
│   ├── page.tsx             # Landing page
│   ├── login/               # Authentication pages
│   └── dashboard/           # Main application
│       ├── page.tsx         # Dashboard home
│       ├── products/        # Product management
│       ├── orders/          # Order management
│       ├── users/           # User management
│       └── pos/             # Point of Sale
├── components/              # React components
│   ├── dashboard-nav.tsx    # Navigation sidebar
│   ├── dashboard-header.tsx # Header component
│   ├── overview.tsx         # Sales charts
│   ├── recent-orders.tsx    # Recent orders display
│   └── ui/                  # shadcn/ui components
├── lib/                     # Utility functions
│   ├── auth.ts             # Authentication utilities
│   ├── api.ts              # API functions
│   └── utils.ts            # Helper functions
├── hooks/                   # Custom React hooks
└── public/                  # Static assets
```

## API Endpoints (Future Backend Implementation)

### Authentication
- `POST /api/auth/login` - User login
- `POST /api/auth/register` - Register new user (admin only)

### Products
- `GET /api/products` - Get all products
- `GET /api/products/:id` - Get specific product
- `POST /api/products` - Create product (admin only)
- `PUT /api/products/:id` - Update product (admin only)
- `DELETE /api/products/:id` - Delete product (admin only)

### Orders
- `GET /api/orders` - Get all orders
- `POST /api/orders` - Create new order
- `PUT /api/orders/:id/status` - Update order status (admin only)

### Users
- `GET /api/users` - Get all users (admin only)
- `POST /api/users` - Create user (admin only)
- `PUT /api/users/:id` - Update user (admin only)
- `DELETE /api/users/:id` - Delete user (admin only)

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run lint` - Run ESLint

## Security Features

- JWT-based authentication with token expiration
- Password hashing with bcrypt
- Role-based access control (RBAC)
- Protected API endpoints with middleware
- Input validation on frontend and backend
- CORS configuration for API security

## Future Enhancements

- Real backend implementation with Node.js/Express
- MongoDB database integration
- Payment gateway integration (Stripe/PayPal)
- Inventory alerts and stock management
- Advanced sales reporting and analytics
- Multi-location support
- Thermal printer integration for receipts
- Email notifications for orders

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Authors

- **Student A**: Frontend Development & User Interface
- **Student B**: Backend Development & API Integration

## Support

For support, email support@smartpos.com or open an issue on GitHub.

## Acknowledgments

- Built with Next.js and React
- UI components from shadcn/ui
- Icons from Lucide React
- Charts powered by Recharts
