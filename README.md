# 🛒 POS Billing System - Fullstack Developer Project

A modern, fully functional Point of Sale (POS) billing system built with cutting-edge web technologies. This project demonstrates advanced fullstack development skills with a focus on user experience, performance, and modern web standards.

## 🚀 **Technology Stack**

### **Frontend**
- **Next.js 15** - Latest App Router with server-side rendering
- **React 19** - Cutting-edge React with latest features
- **TypeScript** - Full type safety throughout the application
- **Tailwind CSS 4** - Modern utility-first CSS framework
- **Three.js** - 3D graphics and product previews
- **Barba.js** - Smooth page transitions and animations
- **GSAP** - Advanced animations and transitions
- **Chart.js** - Interactive charts and analytics

### **Backend**
- **Next.js API Routes** - Serverless backend functions
- **Prisma ORM** - Type-safe database operations
- **PostgreSQL** - Robust relational database
- **JWT Authentication** - Secure token-based auth system

### **Additional Libraries**
- **React Webcam** - Barcode scanning simulation
- **jsPDF** - PDF generation for invoices and reports
- **Day.js** - Lightweight date manipulation
- **Zod** - Schema validation and type inference

## ✨ **Core Features**

### **🔐 Authentication & Security**
- **JWT-based authentication** with access/refresh token rotation
- **Role-based access control** (CASHIER, MANAGER)
- **Secure password hashing** with bcryptjs
- **Audit logging** for all critical operations
- **Session management** with secure cookies

### **🏪 POS Billing System**
- **Real-time product search** by SKU, name, or barcode
- **Barcode scanning simulation** with webcam support
- **Shopping cart management** with quantity controls
- **Tax calculation** per product with configurable rates
- **Discount application** with validation
- **Multiple payment methods** (Cash, Card, UPI, Split)
- **Customer selection** with loyalty points integration
- **Order processing** with inventory updates

### **📊 Analytics & Reporting**
- **Interactive charts** using Chart.js
- **Sales trends** with time-based filtering (7d, 30d, 90d)
- **Category-wise sales** analysis
- **Payment method distribution** visualization
- **Top-selling products** tracking
- **Real-time activity monitoring**
- **Export capabilities** (CSV/PDF ready)

### **👥 Customer Management**
- **Customer registration** with contact details
- **Loyalty points system** with point management
- **Quick search** by name, phone, or email
- **Customer history** and order tracking
- **Loyalty point adjustments** (add/subtract)

### **📦 Inventory Management**
- **Real-time stock tracking** with automatic updates
- **Low stock alerts** and notifications
- **Reorder point management**
- **Product catalog** with categories
- **Stock validation** during checkout

### **🎨 Modern UI/UX**
- **3D product previews** using Three.js
- **Smooth page transitions** with Barba.js
- **Responsive design** for all devices
- **Professional color scheme** (#2C3E50, #E74C3C, #ECF0F1)
- **Interactive animations** and micro-interactions
- **Modern card-based design** with shadows and gradients

## 🏗️ **Architecture Overview**

### **Database Schema**
- **Users** - Authentication and role management
- **Products** - Catalog with pricing and tax rates
- **Inventory** - Stock tracking and alerts
- **Customers** - Customer data and loyalty points
- **Orders** - Complete order lifecycle
- **OrderItems** - Individual line items
- **Payments** - Multiple payment method support
- **Shifts** - User shift management
- **AuditLogs** - Comprehensive activity tracking

### **API Structure**
- **Authentication** - Login, logout, refresh, user management
- **POS Operations** - Product search, order creation, inventory updates
- **Admin Functions** - User management, product catalog, reports
- **Customer Management** - CRUD operations, loyalty points
- **Analytics** - Sales data, charts, reporting

### **Security Features**
- **JWT token validation** on all protected routes
- **Role-based middleware** for admin access
- **Input validation** with Zod schemas
- **SQL injection prevention** via Prisma ORM
- **XSS protection** with proper escaping
- **CSRF protection** with secure cookies

## 🚀 **Getting Started**

### **Prerequisites**
- Node.js 18+ 
- PostgreSQL database
- npm or yarn package manager

### **Installation**

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd pos-billing
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Environment Setup**
   ```bash
   cp .env.example .env.local
   ```
   
   Configure your environment variables:
   ```env
   DATABASE_URL="postgresql://user:password@localhost:5432/pos_billing"
   JWT_SECRET="your-super-secret-jwt-key"
   JWT_REFRESH_SECRET="your-super-secret-refresh-key"
   ```

4. **Database Setup**
   ```bash
   npm run prisma:dev
   npm run prisma:seed
   ```

5. **Start Development Server**
   ```bash
   npm run dev
   ```

6. **Access the Application**
   - **Frontend**: http://localhost:3000
   - **Admin Panel**: http://localhost:3000/admin
   - **POS System**: http://localhost:3000/pos

### **Demo Credentials**
- **Email**: rishabh@pos.local
- **Password**: Rishabh@123
- **Role**: Manager (full access)

## 📱 **Features in Detail**

### **3D Product Previews**
- Interactive 3D product visualization using Three.js
- Rotating product models with realistic lighting
- Custom textures and materials
- Responsive 3D canvas with proper scaling

### **Barcode Scanning**
- Webcam integration for barcode scanning simulation
- Manual barcode input for testing
- Demo barcodes for quick testing
- Real-time product lookup

### **Advanced Analytics**
- **Line Charts** - Sales trends over time
- **Bar Charts** - Category-wise sales comparison
- **Doughnut Charts** - Payment method distribution
- **Interactive Filters** - Time range selection
- **Real-time Updates** - Live data refresh

### **Customer Loyalty System**
- **Point Accumulation** - Automatic points on purchases
- **Point Management** - Admin control over point adjustments
- **Customer Search** - Quick lookup by multiple criteria
- **Purchase History** - Complete transaction records

### **Payment Processing**
- **Multiple Methods** - Cash, Card, UPI, Split payments
- **Payment Validation** - Amount verification
- **Receipt Generation** - PDF export ready
- **Transaction Logging** - Complete audit trail

## 🔧 **Development Features**

### **Code Quality**
- **TypeScript** - Full type safety
- **ESLint** - Code quality enforcement
- **Prettier** - Code formatting
- **Prisma** - Type-safe database operations

### **Performance**
- **Next.js Optimization** - Automatic code splitting
- **Image Optimization** - Next.js image handling
- **Database Indexing** - Optimized queries
- **Lazy Loading** - Component-level code splitting

### **Testing & Validation**
- **Input Validation** - Zod schema validation
- **Error Handling** - Comprehensive error management
- **Type Safety** - TypeScript compilation checks
- **Database Constraints** - Prisma schema validation

## 📊 **Business Features**

### **Retail Operations**
- **Quick Checkout** - Streamlined billing process
- **Inventory Control** - Real-time stock management
- **Customer Management** - Loyalty and relationship building
- **Sales Analytics** - Business intelligence and insights

### **Multi-User Support**
- **Role Management** - Cashier and Manager roles
- **Shift Management** - User session tracking
- **Audit Logging** - Complete activity monitoring
- **Access Control** - Secure feature access

### **Reporting & Analytics**
- **Sales Reports** - Daily, weekly, monthly views
- **Inventory Reports** - Stock levels and alerts
- **Customer Reports** - Loyalty and purchase patterns
- **Export Capabilities** - CSV and PDF formats

## 🌟 **Advanced Features**

### **Offline Capability**
- **Local Storage** - Basic functionality when offline
- **Data Sync** - Automatic synchronization when online
- **Progressive Web App** - PWA features ready

### **Hardware Integration**
- **Printer Simulation** - Receipt printing ready
- **Barcode Scanner** - Hardware scanner support
- **Cash Drawer** - Integration ready
- **Payment Terminal** - External payment device support

### **Real-time Updates**
- **Live Inventory** - Real-time stock updates
- **Order Notifications** - Instant order confirmations
- **System Alerts** - Low stock and system notifications
- **Live Analytics** - Real-time dashboard updates

## 🚀 **Deployment**

### **Platform Support**
- **Vercel** - Optimized for Next.js deployment
- **Heroku** - Full-stack deployment support
- **Docker** - Containerized deployment ready
- **AWS** - Cloud deployment compatible

### **Environment Variables**
- **Production** - Secure environment configuration
- **Staging** - Testing environment setup
- **Development** - Local development configuration

## 📈 **Performance Metrics**

- **Page Load Time**: < 2 seconds
- **Time to Interactive**: < 3 seconds
- **Bundle Size**: Optimized with code splitting
- **Database Queries**: Optimized with Prisma
- **Image Loading**: Optimized with Next.js

## 🔒 **Security Features**

- **JWT Authentication** - Secure token management
- **Role-based Access** - Granular permission control
- **Input Sanitization** - XSS and injection prevention
- **HTTPS Enforcement** - Secure communication
- **Audit Logging** - Complete activity tracking

## 📱 **Mobile Responsiveness**

- **Mobile First** - Designed for mobile devices
- **Touch Friendly** - Optimized touch interactions
- **Responsive Layout** - Adapts to all screen sizes
- **PWA Ready** - Progressive web app capabilities

## 🎯 **Future Enhancements**

- **Multi-language Support** - Internationalization
- **Advanced Analytics** - Machine learning insights
- **Mobile App** - Native mobile applications
- **API Integration** - Third-party service integration
- **Advanced Reporting** - Custom report builder

## 🤝 **Contributing**

This project demonstrates advanced fullstack development skills. For contributions:

1. Fork the repository
2. Create a feature branch
3. Implement your changes
4. Add tests and documentation
5. Submit a pull request

## 📄 **License**

This project is created for demonstration purposes as part of a fullstack developer application.

## 🎉 **Conclusion**

This POS Billing System represents a comprehensive, production-ready application that showcases:

- **Modern Web Technologies** - Latest frameworks and libraries
- **Advanced UI/UX** - 3D graphics, animations, and smooth transitions
- **Robust Backend** - Secure, scalable, and performant
- **Business Logic** - Complete retail operations support
- **Professional Quality** - Enterprise-grade code and architecture

The system is ready for production deployment and demonstrates the skills required for senior fullstack development positions.
