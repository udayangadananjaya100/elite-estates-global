# Elite Estates Global - Luxury Real Estate Investment Platform

A sophisticated luxury real estate investment website built with Next.js, targeting high-net-worth individuals and institutional investors seeking exclusive property opportunities.

## 🏗️ Project Overview

Elite Estates Global is a premium real estate platform featuring:
- **Exclusive Property Listings**: Curated luxury hotels, villas, and commercial properties
- **Price on Application (POA)**: Maintaining exclusivity and discretion
- **VIP Client Portal**: Personalized dashboards for registered users
- **Market Insights**: Expert analysis and investment intelligence
- **Advanced Search**: Sophisticated filtering and property discovery
- **Responsive Design**: Optimized for all devices and screen sizes

## 🚀 Tech Stack

### Frontend
- **Next.js 15+** with App Router and TypeScript
- **Tailwind CSS 4** for styling with custom luxury design system
- **Framer Motion** for smooth animations and interactions
- **Zustand** for state management
- **React Hook Form + Zod** for form validation

### Backend
- **Next.js API Routes** for serverless backend
- **Prisma ORM** with PostgreSQL database
- **NextAuth.js** for authentication and JWT management
- **Nodemailer** for email notifications

### UI/UX
- **Shadcn/UI** component library
- **Playfair Display** and **Montserrat** fonts
- **Luxury color palette** with gold accents
- **WCAG 2.1 AA** accessibility compliance

## 📋 Prerequisites

- Node.js 18.0 or higher
- PostgreSQL database
- npm or yarn package manager

## 🔧 Installation & Setup

### 1. Clone and Install
```bash
# Clone the repository
git clone <repository-url>
cd elite-estates-global

# Install dependencies
npm install
```

### 2. Environment Configuration
Create a `.env` file in the root directory:

```env
# Database
DATABASE_URL="postgresql://username:password@localhost:5432/elite_estates_global"

# NextAuth
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="your-secret-key-here"

# Email Configuration (Optional)
SMTP_HOST="smtp.gmail.com"
SMTP_PORT="587"
SMTP_USER="your-email@gmail.com"
SMTP_PASSWORD="your-app-password"
SMTP_FROM="Elite Estates Global <noreply@eliteestatesglobal.com>"
```

### 3. Database Setup
```bash
# Generate Prisma client
npx prisma generate

# Push schema to database
npx prisma db push

# Seed with sample data
npx prisma db seed
```

### 4. Development Server
```bash
# Start development server
npm run dev

# Server will be available at http://localhost:3000
```

## 🎯 Key Features

### Property Management
- **20+ Sample Properties**: Hotels, villas, and commercial real estate
- **Advanced Filtering**: By type, location, price range, amenities
- **Property Details**: Image galleries, specifications, ROI estimates
- **Virtual Tours**: 360° view and video walkthrough support

### User Authentication
- **Secure Registration**: Email verification and password hashing
- **VIP Portal Access**: Exclusive member dashboard
- **Session Management**: JWT-based authentication
- **Admin Dashboard**: Property and user management

### Market Intelligence
- **Blog System**: Expert market analysis and investment insights
- **Content Management**: Dynamic blog posts with rich content
- **SEO Optimization**: Meta tags and structured data
- **Newsletter Signup**: Email marketing integration

### User Experience
- **Mobile-First Design**: Responsive across all devices
- **Performance Optimized**: Image optimization and lazy loading
- **Accessibility**: WCAG 2.1 AA compliant
- **Loading States**: Smooth UX with proper loading indicators

## 📊 Default Users

The seed script creates default users for testing:

### Admin User
- **Email**: admin@eliteestatesglobal.com
- **Password**: admin123
- **Access**: Full admin dashboard and property management

### VIP Demo User
- **Email**: vip@eliteestatesglobal.com
- **Password**: vip123
- **Access**: VIP client portal and personalized features

## 🗂️ Project Structure

```
elite-estates-global/
├── src/
│   ├── app/                    # Next.js App Router pages
│   │   ├── api/               # API routes
│   │   ├── auth/              # Authentication pages
│   │   ├── blog/              # Blog system
│   │   ├── properties/        # Property listings
│   │   └── vip/               # VIP portal
│   ├── components/            # React components
│   │   ├── home/              # Homepage components
│   │   ├── layout/            # Layout components
│   │   ├── properties/        # Property components
│   │   └── ui/                # UI components
│   ├── lib/                   # Utility libraries
│   └── hooks/                 # Custom React hooks
├── prisma/                    # Database schema and seeds
├── public/                    # Static assets
└── tailwind.config.ts         # Tailwind configuration
```

## 🎨 Design System

### Color Palette
- **Primary Gold**: #D4AF37 (luxury accent color)
- **Neutral Grays**: #F5F5F5 to #171717 (backgrounds and text)
- **Status Colors**: Success, warning, and error states

### Typography
- **Headlines**: Playfair Display (serif, elegant)
- **Body Text**: Montserrat (sans-serif, readable)
- **Responsive**: Fluid typography scaling

### Components
- **Buttons**: Multiple variants (luxury, outline, ghost)
- **Cards**: Shadow effects and hover animations
- **Forms**: Consistent styling with validation states
- **Navigation**: Responsive header with dropdowns

## 🚀 Deployment

### Vercel Deployment (Recommended)
```bash
# Build the project
npm run build

# Deploy to Vercel
npx vercel --prod
```

### Environment Variables for Production
Add the following to your Vercel dashboard:
- `DATABASE_URL`
- `NEXTAUTH_URL`
- `NEXTAUTH_SECRET`
- SMTP configuration (if using email features)

### Database Migration
For production deployment:
```bash
# Run migrations
npx prisma migrate deploy

# Seed production data
npx prisma db seed
```

## 📱 API Endpoints

### Properties
- `GET /api/properties` - List properties with filtering
- `GET /api/properties/[id]` - Get single property
- `POST /api/inquiries` - Submit property inquiry

### Authentication
- `POST /api/auth/signin` - User login
- `POST /api/auth/signup` - User registration
- `GET /api/auth/session` - Current session

### Blog
- `GET /api/blog` - List blog posts
- `GET /api/blog/[slug]` - Get single blog post

## 🧪 Testing

### Run Tests
```bash
# Run unit tests
npm test

# Run tests in watch mode
npm run test:watch

# Generate coverage report
npm run test:coverage
```

### Test Coverage
- Component rendering tests
- API endpoint testing
- Form validation testing
- Authentication flow testing

## 🔧 Available Scripts

```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run start        # Start production server
npm run lint         # Run ESLint
npm run db:generate  # Generate Prisma client
npm run db:push      # Push schema to database
npm run db:migrate   # Run database migrations
npm run db:seed      # Seed database with sample data
npm run db:studio    # Open Prisma Studio
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is private and proprietary. All rights reserved.

## 🆘 Support

For technical support or questions:
- Create an issue in the repository
- Contact the development team
- Review the documentation

## 🔄 Updates

### Version 1.0.0
- Initial release with core functionality
- Property listings and search
- User authentication and VIP portal
- Blog system and market insights
- Mobile-responsive design

---

**Elite Estates Global** - *Exclusive Investments for Discerning Visionaries*