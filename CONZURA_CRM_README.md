# Conzura Sales CRM - Enterprise Dashboard Application

A modern, enterprise-grade Customer Relationship Management (CRM) platform built with React, TypeScript, Tailwind CSS, and Supabase. Designed for sales teams to manage leads, customers, deals, and drive sales efficiency.

## Features

### Authentication System
- Secure email/password registration and login
- JWT-based authentication via Supabase
- Role-based access control (Admin, Sales Manager, Sales Executive, Support)
- User profiles with role management
- Session management and auto-logout

### Dashboard Module
- Real-time KPI cards (leads, customers, deals, pipeline value)
- Conversion rate analytics
- Pipeline value visualization
- Quick action buttons
- Recent activity overview
- Responsive design for all devices

### Lead Management
- Create, update, assign, and delete leads
- Lead status tracking (New, Contacted, Qualified, Won, Lost)
- Priority tagging (Low, Medium, High)
- Lead source tracking
- Search and filter capabilities
- Kanban-style lead organization

### Customer Management
- Maintain complete customer profiles
- Store contact information and communication history
- Customer lifecycle stage tracking
- Industry and company information
- Customer notes and attachments
- Customer segmentation

### Sales Pipeline
- Visual sales funnel with multiple stages
- Deal management (Prospecting, Negotiation, Proposal, Closed Won/Lost)
- Revenue forecasting
- Probability tracking for each deal
- Pipeline analytics and conversion metrics
- Deal amount tracking and summaries

### Task & Activity Management
- Daily task scheduling and tracking
- Task priority levels (Low, Medium, High)
- Due date management
- Task status workflow (Pending, In Progress, Completed)
- Activity timeline
- Meeting reminders

### Reports & Analytics
- Sales performance dashboards
- Deal outcome analysis (Won vs Lost)
- Win rate calculations
- Average deal value tracking
- Lead conversion analytics
- Export capabilities
- Real-time business intelligence

### Notifications System
- In-app notification center
- Notification filtering (All, Unread)
- Mark as read functionality
- Notification types (Info, Success, Warning, Error)
- Activity tracking

### Additional Features
- Dark/Light mode toggle
- Responsive design (Mobile, Tablet, Desktop)
- Sidebar navigation with smooth transitions
- User settings and preferences
- Professional UI/UX design inspired by Salesforce and HubSpot
- Real-time data synchronization

## Tech Stack

**Frontend:**
- React 18.3 - UI framework
- TypeScript - Type safety
- React Router v6 - Client-side routing
- Tailwind CSS - Utility-first CSS framework
- Lucide React - Icon library
- Vite - Build tool and dev server

**Backend & Database:**
- Supabase - PostgreSQL database + authentication
- Row Level Security (RLS) - Data protection
- Real-time subscriptions

**Development Tools:**
- ESLint - Code linting
- TypeScript - Type checking
- Vite - Fast builds and HMR

## Database Schema

### Core Tables
- **users** - User accounts with roles and profiles
- **leads** - Lead information and status tracking
- **customers** - Customer profiles and lifecycle
- **deals** - Sales opportunities and revenue tracking
- **tasks** - Activities, meetings, and reminders
- **tickets** - Support ticket management
- **notifications** - User notifications
- **activity_log** - Audit trail

All tables include:
- Row Level Security (RLS) policies
- Foreign key relationships
- Timestamps (created_at, updated_at)
- Proper indexing for performance

## Getting Started

### Prerequisites
- Node.js 16+ and npm
- Supabase account and project
- Environment variables set up

### Installation

1. **Install dependencies:**
```bash
npm install
```

2. **Set environment variables:**
Create a `.env` file with your Supabase credentials:
```
VITE_SUPABASE_URL=your_supabase_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
```

3. **Run the development server:**
```bash
npm run dev
```

The application will start at `http://localhost:5173`

### Build for Production

```bash
npm run build
```

The optimized build will be in the `dist/` directory.

### Run Type Checking

```bash
npm run typecheck
```

## Project Structure

```
src/
├── pages/
│   ├── Login.tsx           # Authentication
│   ├── Signup.tsx          # User registration
│   ├── Dashboard.tsx       # Main dashboard
│   ├── Leads.tsx           # Lead management
│   ├── Customers.tsx       # Customer management
│   ├── Tasks.tsx           # Task management
│   ├── Pipeline.tsx        # Sales pipeline
│   ├── Reports.tsx         # Analytics & reports
│   ├── Notifications.tsx   # Notification center
│   └── Settings.tsx        # User settings
├── components/
│   ├── Sidebar.tsx         # Navigation sidebar
│   └── ThemeToggle.tsx     # Dark/light mode
├── context/
│   ├── AuthContext.tsx     # Authentication state
│   └── ThemeContext.tsx    # Theme state
├── lib/
│   └── supabase.ts         # Supabase client
├── router/
│   └── ProtectedRoute.tsx  # Route protection
├── types/
│   └── index.ts            # TypeScript types
├── App.tsx                 # Main app component
├── main.tsx                # Entry point
└── index.css               # Global styles
```

## Key Features Implementation

### Authentication Flow
1. User registers with email/password
2. Account created in Supabase Auth
3. User profile stored in `users` table
4. JWT token generated for session
5. Protected routes require valid auth

### Role-Based Access
- Super Admin: Full platform control
- Admin: User management and operations
- Sales Manager: Team and pipeline management
- Sales Executive: Lead and customer management
- Support Executive: Ticket management

### Data Security
- Row Level Security policies on all tables
- User data isolation via auth.uid()
- Secure API endpoints
- HTTPS only in production
- Password encryption at rest

### Performance Optimizations
- Database indexing on frequently queried columns
- Lazy loading of components
- Image optimization
- CSS-in-JS for minimal bundle size
- Code splitting via React Router

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Production Deployment

### Pre-deployment Checklist
- [ ] Environment variables configured
- [ ] Database migrations applied
- [ ] RLS policies verified
- [ ] Build completes without errors
- [ ] All tests passing
- [ ] No console errors or warnings

### Deployment Steps
1. Build the application: `npm run build`
2. Deploy `dist/` folder to your hosting
3. Configure environment variables on host
4. Set up CORS if needed
5. Enable HTTPS

## Security Features

- JWT authentication with Supabase
- Password encryption
- Row Level Security (RLS) policies
- Input validation and sanitization
- CSRF protection
- Secure session handling
- Rate limiting ready

## Future Enhancements

- AI-based lead scoring
- Smart sales forecasting
- WhatsApp integration
- Mobile app (iOS/Android)
- Voice assistant
- Marketing automation
- AI chatbot support
- Multi-language support
- Custom report builder
- Email integration

## Troubleshooting

### Build Fails
- Clear node_modules: `rm -rf node_modules && npm install`
- Clear Vite cache: `rm -rf node_modules/.vite`
- Check Node version: `node --version` (should be 16+)

### Database Connection Issues
- Verify Supabase URL and keys in .env
- Check network connectivity
- Review RLS policies
- Check Supabase service status

### Auth Issues
- Clear browser storage and cookies
- Verify email/password credentials
- Check user exists in database
- Review auth policies

## Support

For issues or questions:
- Check Supabase documentation
- Review React Router docs
- Consult Tailwind CSS docs
- Check Lucide React icon library

## License

This project is provided as-is for educational and commercial use.

## Company Branding

**Conzura Soft Solutions**
- Website: www.conzuragroups.com
- Email: info@conzuragroups.in
- Contact: +91 7483315224

---

Built with modern technologies for enterprise-grade CRM management.
