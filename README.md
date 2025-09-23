# ISP Billing Solution - Client Application

A production-grade, scalable client application for ISP (Internet Service Provider) billing and management system built with Next.js, React, TypeScript, and Ant Design.

## 🚀 Features

- **Modern Tech Stack**: Next.js 15, React 19, TypeScript, Ant Design 5
- **Production-Ready Architecture**: Scalable folder structure and component organization
- **Theme System**: Light/Dark mode with consistent branding
- **Responsive Design**: Mobile-first approach with Ant Design components
- **Type Safety**: Full TypeScript implementation with comprehensive type definitions
- **Reusable Components**: Custom UI components built on top of Ant Design
- **State Management**: Hooks-based state management with custom hooks
- **API Integration**: RESTful API client with built-in error handling
- **Form Handling**: Dynamic form generation with validation
- **Routing**: File-based routing with protected routes structure

## 📁 Project Structure

```
src/
├── app/                          # Next.js App Router
│   ├── (auth)/                   # Authentication routes group
│   ├── (dashboard)/              # Dashboard routes group
│   │   └── dashboard/            # Dashboard pages
│   │       ├── customers/        # Customer management
│   │       ├── billing/          # Billing management
│   │       ├── network/          # Network management
│   │       ├── reports/          # Reports
│   │       ├── support/          # Support & tickets
│   │       └── settings/         # Settings
│   ├── globals.css               # Global styles
│   ├── layout.tsx                # Root layout with providers
│   └── page.tsx                  # Home page
├── components/                   # Reusable components
│   ├── ui/                       # Base UI components
│   ├── layout/                   # Layout components (Header, Sidebar, etc.)
│   ├── forms/                    # Form components
│   ├── providers/                # Context providers
│   └── index.ts                  # Component exports
├── constants/                    # Application constants
│   ├── index.ts                  # API endpoints, routes, app constants
│   └── theme.ts                  # Theme configuration
├── hooks/                        # Custom React hooks
│   ├── useApi.ts                 # API call hook
│   ├── useLocalStorage.ts        # Local storage hook
│   ├── useDebounce.ts            # Debounce hook
│   └── index.ts                  # Hook exports
├── lib/                          # External library configurations
├── services/                     # API services
│   ├── apiClient.ts              # HTTP client
│   ├── authService.ts            # Authentication service
│   ├── customerService.ts        # Customer service
│   └── index.ts                  # Service exports
├── store/                        # State management (for future use)
├── styles/                       # Style files
├── types/                        # TypeScript type definitions
│   └── index.ts                  # All type definitions
└── utils/                        # Utility functions
    ├── index.ts                  # General utilities
    └── date.ts                   # Date utilities
```

## 🛠 Technologies Used

### Core
- **Next.js 15** - React framework with App Router
- **React 19** - UI library
- **TypeScript** - Type safety
- **Tailwind CSS** - Utility-first CSS framework

### UI Components
- **Ant Design 5** - Professional UI component library
- **@ant-design/icons** - Icon library
- **@ant-design/nextjs-registry** - Next.js integration

### Utilities
- **Day.js** - Date manipulation
- **clsx** - Conditional class names
- **classnames** - CSS class utilities

## 🚀 Getting Started

### Prerequisites
- Node.js 18.0 or later
- pnpm (recommended) or npm

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd rx-client
   ```

2. **Install dependencies**
   ```bash
   pnpm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env.local
   ```
   
   Update the environment variables:
   ```env
   NEXT_PUBLIC_API_URL=http://localhost:8000/api
   NEXT_PUBLIC_APP_URL=http://localhost:3000
   ```

4. **Run the development server**
   ```bash
   pnpm dev
   ```

5. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 🏗 Architecture Overview

### Component Structure
- **UI Components**: Customized Ant Design components with consistent theming
- **Layout Components**: Reusable layout structures (Header, Sidebar, Dashboard Layout)
- **Form Components**: Dynamic form generation with validation
- **Provider Components**: Context providers for theme and global state

### State Management
- **React Hooks**: Built-in state management with custom hooks
- **Context API**: Theme management and global state
- **Local Storage**: Persistent user preferences

### API Integration
- **HTTP Client**: Centralized API client with authentication
- **Service Layer**: Organized API calls by feature
- **Error Handling**: Consistent error handling across the application

### Routing Structure
- **App Router**: Next.js 13+ App Router for file-based routing
- **Route Groups**: Organized routes with authentication and dashboard groups
- **Protected Routes**: Role-based access control (future implementation)

## 🎨 Theming & Styling

### Theme System
- **Light/Dark Mode**: Automatic detection with manual toggle
- **Brand Colors**: ISP-specific color palette
- **Consistent Components**: Themed Ant Design components

### Styling Approach
- **Ant Design**: Primary component library
- **Tailwind CSS**: Utility classes for custom styling
- **CSS Variables**: Dynamic theme properties

## 📝 Key Features Implementation

### Customer Management
- **Customer List**: Searchable and filterable customer table
- **Customer Details**: Comprehensive customer information drawer
- **CRUD Operations**: Add, edit, delete customers with form validation
- **Status Management**: Customer status tracking

### Dashboard
- **Key Metrics**: Important business statistics
- **Data Visualization**: Charts and graphs (placeholder for chart library integration)
- **Recent Activities**: Real-time activity feed
- **Quick Actions**: Common tasks and shortcuts

### Responsive Design
- **Mobile-First**: Optimized for mobile devices
- **Breakpoint System**: Consistent responsive behavior
- **Touch-Friendly**: Optimized for touch interactions

## 🔧 Development

### Available Scripts

```bash
# Development
pnpm dev          # Start development server
pnpm build        # Build for production
pnpm start        # Start production server
pnpm lint         # Run ESLint

# Dependencies
pnpm add <package>        # Add dependency
pnpm add -D <package>     # Add dev dependency
```

### Code Organization

#### Components
- Use TypeScript interfaces for all component props
- Implement proper error boundaries
- Follow consistent naming conventions
- Export components from index files

#### Utilities
- Pure functions without side effects
- Comprehensive TypeScript types
- Clear documentation

#### Services
- RESTful API integration
- Proper error handling
- Request/response typing
- Authentication management

### Best Practices

1. **TypeScript**: Use strict mode and proper typing
2. **Components**: Keep components small and focused
3. **Performance**: Implement React.memo for expensive components
4. **Accessibility**: Follow WCAG guidelines
5. **Documentation**: Document complex logic and APIs

## 🚀 Deployment

### Build Process
```bash
pnpm build
```

### Environment Variables
Set up production environment variables:
- `NEXT_PUBLIC_API_URL`
- `NEXT_PUBLIC_APP_URL`

### Deployment Platforms
- **Vercel**: Recommended for Next.js applications
- **Netlify**: Alternative deployment platform
- **Docker**: Container deployment for custom environments

## 🤝 Contributing

1. **Fork the repository**
2. **Create a feature branch**: `git checkout -b feature/new-feature`
3. **Commit changes**: `git commit -m 'Add new feature'`
4. **Push to branch**: `git push origin feature/new-feature`
5. **Submit a pull request**

### Code Standards
- Follow existing code patterns
- Add TypeScript types for new features
- Update documentation
- Test your changes

## 📚 Additional Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [Ant Design Components](https://ant.design/components/overview/)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)

## 📄 License

This project is licensed under the MIT License.

## 🆘 Support

For support and questions:
- Create an issue in the repository
- Check existing documentation
- Review the component examples

---

**Note**: This is a production-grade starter template. Customize it according to your specific ISP billing requirements and integrate with your backend API.