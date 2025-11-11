# Star Wars Characters - Project Documentation

## 📋 Table of Contents
- [Project Overview](#project-overview)
- [Features](#features)
- [Technology Stack](#technology-stack)
- [File Structure](#file-structure)
- [Installation & Setup](#installation--setup)
- [User Manual](#user-manual)
- [Component Documentation](#component-documentation)
- [Authentication System](#authentication-system)
- [API Integration](#api-integration)
- [Styling & Design](#styling--design)
- [Development Guide](#development-guide)

---

## 🌟 Project Overview

**Star Wars Characters** is a modern, interactive web application built with React and TypeScript that allows users to explore characters from the Star Wars universe. The application fetches data from the Star Wars API (SWAPI) and presents it in a beautiful, user-friendly interface with advanced filtering, search, and pagination capabilities.

### Key Highlights
- **Authentication System**: Secure login with multiple demo accounts
- **Character Browser**: Browse 82+ Star Wars characters with rich metadata
- **Advanced Filtering**: Filter by homeworld, species, and films
- **Detailed Views**: View comprehensive character information including films, vehicles, and starships
- **Responsive Design**: Fully responsive layout that works on all devices
- **Beautiful UI**: Modern gradient-based design with smooth animations

---

## ✨ Features

### 1. **Authentication & Login**
- Split-screen login page with form validation
- Two demo accounts (Jedi Master & Sith Lord)
- Email and password validation with real-time error feedback
- Click-to-auto-fill credentials from demo accounts
- Copy-to-clipboard functionality for credentials
- Session management with automatic token refresh
- Persistent login state using localStorage

### 2. **Character Browsing**
- Display 9 characters per page in a 3x3 grid layout
- Dynamic character cards with:
  - High-quality placeholder images
  - Species-based color coding
  - Physical attributes (height, mass, hair, eyes, skin)
  - Film count indicator
  - Hover effects and animations

### 3. **Search & Filtering**
- **Search by Name**: Real-time character name search
- **Filter by Homeworld**: Select from 49+ planets
- **Filter by Species**: Choose from 37+ species types
- **Filter by Film**: Filter by 6 Star Wars films
- Filters work in combination for precise results

### 4. **Character Details**
- Comprehensive character information page
- Organized sections:
  - Physical characteristics
  - Homeworld details (climate, terrain, population)
  - Species information (classification, language)
  - Films appearances with episode numbers
  - Vehicles and starships with specifications
- Back navigation to character list

### 5. **Loading States**
- Beautiful star-twinkling loader animation
- 10 animated stars with pulse, ping, and spin effects
- Gradient text with pulse animation
- Displayed during:
  - Initial data loading
  - Login authentication
  - Character details loading

### 6. **User Experience**
- Sticky header with user information
- Logout functionality
- Session refresh indicator
- Pagination controls
- Empty state messages
- Error handling with user-friendly alerts

---

## 🛠 Technology Stack

### Frontend Framework
- **React 19.2.0**: Latest React with modern hooks and features
- **TypeScript 5.9.3**: Type-safe development
- **Vite (Rolldown)**: Ultra-fast build tool and dev server

### UI & Styling
- **Tailwind CSS 4.1.17**: Utility-first CSS framework
- **@tailwindcss/vite**: Vite plugin for Tailwind
- **Radix UI**: Accessible component primitives
  - Dialog, Label, Select, Slot components
- **Lucide React**: Beautiful icon library
- **class-variance-authority**: Component variant management
- **clsx & tailwind-merge**: Conditional class management

### Data Fetching
- **Axios 1.13.2**: HTTP client for API requests
- **SWAPI (Star Wars API)**: External API for character data

### Development Tools
- **ESLint 9.39.1**: Code linting
- **TypeScript ESLint**: TypeScript-specific linting rules
- **Vitest 1.6.0**: Unit testing framework
- **@testing-library/react**: React component testing
- **jsdom**: DOM implementation for testing

---

## 📁 File Structure

```
React_StarWars/
├── node_modules/              # Dependencies
├── src/                       # Source code
│   ├── __tests__/            # Test files
│   │   └── characters-page.test.tsx
│   ├── assets/               # Static assets
│   │   └── react.svg
│   ├── components/           # React components
│   │   ├── ui/              # Reusable UI components
│   │   │   ├── alert.tsx
│   │   │   ├── button.tsx
│   │   │   ├── card.tsx
│   │   │   ├── dialog.tsx
│   │   │   ├── input.tsx
│   │   │   ├── label.tsx
│   │   │   ├── select.tsx
│   │   │   └── table.tsx
│   │   ├── Loader.tsx       # Star-twinkling loader
│   │   └── SiteHeader.tsx   # Application header
│   ├── lib/                  # Utility libraries
│   │   ├── auth-constants.ts # Authentication constants
│   │   ├── auth-context.ts   # Auth context definition
│   │   ├── auth.tsx          # Auth provider & hooks
│   │   └── utils.ts          # Utility functions
│   ├── pages/                # Page components
│   │   ├── CharacterCard.tsx           # Main character list page
│   │   ├── CharacterCardsDetailPage.tsx # Character detail page
│   │   └── Login.tsx                    # Login page
│   ├── test/                 # Test setup
│   │   └── setup.ts
│   ├── types/                # TypeScript types
│   │   └── star-wars.ts
│   ├── App.css              # App styles
│   ├── App.tsx              # Root component
│   ├── index.css            # Global styles
│   └── main.tsx             # Entry point
├── .gitignore               # Git ignore rules
├── eslint.config.js         # ESLint configuration
├── index.html               # HTML template
├── package.json             # Dependencies & scripts
├── package-lock.json        # Dependency lock file
├── README.md                # Basic readme
├── tailwind.config.ts       # Tailwind configuration
├── tsconfig.app.json        # TypeScript config (app)
├── tsconfig.json            # TypeScript config (base)
├── tsconfig.node.json       # TypeScript config (node)
└── vite.config.ts           # Vite configuration
```

---

## 🚀 Installation & Setup

### Prerequisites
- **Node.js**: Version 18.x or higher
- **npm**: Version 9.x or higher (comes with Node.js)

### Installation Steps

1. **Clone or Download the Project**
   ```bash
   cd c:\Users\Cetpa\Desktop\startWarPoject\React_StarWars
   ```

2. **Install Dependencies**
   ```bash
   npm install
   ```

3. **Start Development Server**
   ```bash
   npm run dev
   ```
   The application will open at `http://localhost:5173`

4. **Build for Production**
   ```bash
   npm run build
   ```
   Production files will be in the `dist/` folder

5. **Preview Production Build**
   ```bash
   npm run preview
   ```

6. **Run Tests**
   ```bash
   npm run test
   ```

7. **Lint Code**
   ```bash
   npm run lint
   ```

---

## 📖 User Manual

### Getting Started

#### 1. Login to the Application

When you first open the application, you'll see the **Login Page** with two sections:

**Left Side - Login Form:**
- Enter your email address
- Enter your password (minimum 6 characters)
- Click "Login" button

**Right Side - Demo Accounts:**
Two pre-configured accounts are available:

**Account 1: Luke Skywalker (Jedi Master)**
- Email: `jedi@force.com`
- Password: `maytheforce`
- Theme: Blue gradient

**Account 2: Darth Vader (Sith Lord)**
- Email: `sith@empire.com`
- Password: `darkside123`
- Theme: Red gradient

**Quick Login Options:**
- Click on any demo account card to auto-fill the login form
- Use the copy buttons (📋) to copy email or password to clipboard
- The checkmark (✓) appears briefly after copying

**Form Validation:**
- Email must be in valid format (e.g., user@example.com)
- Password must be at least 6 characters
- Error messages appear in red below invalid fields
- Errors clear automatically when you start typing

#### 2. Browse Characters

After logging in, you'll see the **Characters Page**:

**Header Section:**
- Application logo and title
- Your username display
- Logout button (🚪 icon)

**Discovery Controls Card:**
Four filtering options are available:

1. **Search by Name**
   - Type any character name (e.g., "Skywalker")
   - Results update in real-time
   - Case-insensitive search

2. **Homeworld Filter**
   - Dropdown with 49+ planets
   - Select "All homeworlds" to clear filter
   - Examples: Tatooine, Alderaan, Naboo

3. **Species Filter**
   - Dropdown with 37+ species
   - Select "All species" to clear filter
   - Examples: Human, Droid, Wookiee

4. **Film Filter**
   - Dropdown with 6 films
   - Select "All films" to clear filter
   - Films listed by title

**Character Cards:**
- 9 cards displayed per page (3x3 grid)
- Each card shows:
  - Character image (placeholder)
  - Species badge (top-right corner)
  - Name and gender
  - Birth year
  - Height and mass
  - Hair, eye, and skin color
  - Number of film appearances
  - "View Full Details" button

**Card Color Coding:**
- Blue: Human
- Gray: Droid
- Amber: Wookiee
- Green: Rodian
- Yellow: Hutt
- Emerald: Yoda's species
- And more...

**Pagination:**
- "Previous" button (left)
- Page indicator (center) - "Page X of Y"
- "Next" button (right)
- Buttons disabled at first/last page

#### 3. View Character Details

Click "View Full Details" on any character card to see:

**Physical Characteristics:**
- Height, mass, hair color, eye color, skin color
- Birth year and gender

**Homeworld Information:**
- Planet name
- Climate (e.g., arid, temperate)
- Terrain (e.g., desert, grasslands)
- Population

**Species Details:**
- Species name
- Classification (e.g., mammal, artificial)
- Language spoken

**Films:**
- List of all films the character appears in
- Episode numbers
- Release dates

**Vehicles:**
- Names and models
- Manufacturers

**Starships:**
- Names and models
- Manufacturers
- Starship class

**Navigation:**
- "← Back to Characters" button at top
- Returns to character list with filters preserved

#### 4. Logout

Click the logout button (🚪 icon) in the header to:
- End your session
- Clear authentication tokens
- Return to login page

---

## 🧩 Component Documentation

### Core Components

#### **App.tsx**
- Root component of the application
- Wraps everything in `AuthProvider`
- Conditionally renders `Login` or `CharactersPage` based on authentication state

#### **Login.tsx**
- Split-screen login interface
- Features:
  - Email/password form with validation
  - Two demo account cards
  - Copy-to-clipboard functionality
  - Loading state during authentication
  - Error message display
- Validation rules:
  - Email: Required, valid format
  - Password: Required, minimum 6 characters

#### **CharacterCard.tsx** (Main Page)
- Main character browsing page
- Features:
  - Fetches all characters from SWAPI
  - Implements search and filtering
  - Pagination (9 cards per page)
  - Character card grid display
  - Navigation to detail page
- Data caching for performance
- Abort controller for cleanup

#### **CharacterCardsDetailPage.tsx**
- Detailed character information page
- Features:
  - Comprehensive character data
  - Organized sections with cards
  - Loading states for async data
  - Back navigation
  - Error handling

#### **SiteHeader.tsx**
- Sticky application header
- Features:
  - Logo and title
  - User avatar with initials
  - Username display
  - Session refresh indicator
  - Logout button
  - Gradient background with pattern

#### **Loader.tsx**
- Star-twinkling loading animation
- Features:
  - 10 animated stars
  - Central spinning star
  - Pinging background stars
  - Pulsing surrounding stars
  - Gradient text label
  - Customizable label text

### UI Components (src/components/ui/)

#### **button.tsx**
- Reusable button component
- Variants: default, destructive, outline, secondary, ghost, link
- Sizes: default, sm, lg, icon
- Built with Radix UI Slot

#### **card.tsx**
- Card container component
- Sub-components: CardHeader, CardTitle, CardDescription, CardContent, CardFooter
- Used throughout the app for content sections

#### **input.tsx**
- Text input component
- Supports all HTML input types
- Styled with Tailwind classes
- Error state styling

#### **label.tsx**
- Form label component
- Built with Radix UI Label
- Accessible and semantic

#### **select.tsx**
- Dropdown select component
- Built with Radix UI Select
- Sub-components: SelectTrigger, SelectValue, SelectContent, SelectItem
- Keyboard navigation support

#### **alert.tsx**
- Alert/notification component
- Variants: default, destructive
- Sub-components: AlertDescription
- Used for error messages and empty states

#### **dialog.tsx**
- Modal dialog component
- Built with Radix UI Dialog
- Sub-components: DialogTrigger, DialogContent, DialogHeader, DialogTitle, etc.
- Accessible with keyboard support

#### **table.tsx**
- Table component for tabular data
- Sub-components: TableHeader, TableBody, TableRow, TableCell, etc.
- Used in character details page

---

## 🔐 Authentication System

### Overview
The application uses a custom authentication system with session management and automatic token refresh.

### Components

#### **auth-constants.ts**
```typescript
export const VALID_ACCOUNTS = [
  { email: "jedi@force.com", password: "maytheforce" },
  { email: "sith@empire.com", password: "darkside123" }
]
```

#### **auth-context.ts**
- Defines the authentication context type
- Provides type safety for auth operations

#### **auth.tsx**
- **AuthProvider**: Context provider component
- **useAuth**: Custom hook for accessing auth state

### Features

#### Session Management
- **Token Generation**: Unique tokens using crypto.randomUUID()
- **Session Duration**: 5 minutes (300,000ms)
- **Refresh Leeway**: 30 seconds before expiration
- **Persistent Storage**: localStorage with key "sw.session"

#### Authentication Flow
1. User enters credentials
2. Validation against VALID_ACCOUNTS array
3. Session creation with token and refresh token
4. State persistence to localStorage
5. Automatic token refresh before expiration

#### State Structure
```typescript
type AuthState = {
  token: string | null
  refreshToken: string | null
  expiresAt: number | null
  user: { username: string } | null
}
```

#### Available Methods
- **login(username, password)**: Authenticate user
- **logout()**: Clear session and tokens
- **refresh()**: Refresh authentication token
- **isAuthenticated**: Boolean flag
- **isRefreshing**: Boolean flag for refresh state
- **user**: Current user object

### Security Notes
⚠️ **Important**: This is a demo authentication system. For production:
- Implement server-side authentication
- Use secure password hashing (bcrypt, argon2)
- Implement HTTPS
- Add CSRF protection
- Use secure HTTP-only cookies
- Implement rate limiting
- Add multi-factor authentication

---

## 🌐 API Integration

### SWAPI (Star Wars API)

**Base URL**: `https://swapi.dev/api/`

### Endpoints Used

#### 1. **People (Characters)**
```
GET https://swapi.dev/api/people/?page={page}
```
- Fetches character data
- Paginated (10 per page)
- Returns: name, height, mass, hair_color, eye_color, skin_color, birth_year, gender, homeworld, films, species, vehicles, starships

#### 2. **Planets**
```
GET https://swapi.dev/api/planets/{id}/
```
- Fetches planet data
- Returns: name, climate, terrain, population

#### 3. **Species**
```
GET https://swapi.dev/api/species/{id}/
```
- Fetches species data
- Returns: name, classification, designation, language

#### 4. **Films**
```
GET https://swapi.dev/api/films/{id}/
```
- Fetches film data
- Returns: title, episode_id, release_date

#### 5. **Vehicles**
```
GET https://swapi.dev/api/vehicles/{id}/
```
- Fetches vehicle data
- Returns: name, model, manufacturer

#### 6. **Starships**
```
GET https://swapi.dev/api/starships/{id}/
```
- Fetches starship data
- Returns: name, model, manufacturer, starship_class

### Data Fetching Strategy

#### Caching
```typescript
const dataCache = new Map<string, unknown>()
```
- In-memory cache for API responses
- Prevents duplicate requests
- Improves performance

#### Resource Fetcher
```typescript
const getResource = async <T,>(url: string, signal?: AbortSignal): Promise<T>
```
- Generic function for fetching resources
- Supports AbortSignal for cancellation
- Automatic caching
- Error handling

#### Data Aggregation
1. Fetch all character pages
2. Extract unique homeworld, species, and film URLs
3. Fetch all related resources in parallel
4. Create lookup maps for quick access
5. Enrich character data with names/titles

### Error Handling
- Network errors caught and displayed to user
- Abort controller for cleanup on unmount
- Graceful degradation for missing data
- User-friendly error messages

---

## 🎨 Styling & Design

### Design System

#### Color Palette

**Primary Colors:**
- Purple: `from-purple-600 to-pink-600` (Login form)
- Blue: `from-blue-600 via-indigo-600 to-purple-600` (Character header)
- Yellow/Amber: `from-yellow-400 via-amber-500 to-orange-600` (Logo, loader)

**Species Colors:**
- Human: Blue (`bg-blue-50`, `border-blue-200`)
- Droid: Gray (`bg-gray-50`, `border-gray-300`)
- Wookiee: Amber (`bg-amber-50`, `border-amber-200`)
- Rodian: Green (`bg-green-50`, `border-green-200`)
- Hutt: Yellow (`bg-yellow-50`, `border-yellow-200`)
- Yoda's species: Emerald (`bg-emerald-50`, `border-emerald-200`)

**Background Gradients:**
- Login: `from-slate-900 via-blue-900 to-purple-900`
- Main: `from-slate-50 via-blue-50 to-slate-100`
- Header: `from-slate-900 via-blue-900 to-slate-900`

#### Typography
- **Font Weights**:
  - `font-black` (900): Headings and important text
  - `font-bold` (700): Labels and emphasis
  - `font-semibold` (600): Secondary text
  - `font-medium` (500): Body text

- **Font Sizes**:
  - `text-5xl`: Main headings
  - `text-3xl`: Section titles
  - `text-2xl`: Card titles
  - `text-lg`: Labels
  - `text-base`: Body text
  - `text-sm`: Secondary text
  - `text-xs`: Captions

#### Spacing
- **Borders**: `border-2`, `border-3`, `border-4` for visual hierarchy
- **Padding**: Consistent spacing with `p-4`, `p-6`, `p-8`
- **Gaps**: `gap-2`, `gap-3`, `gap-4`, `gap-6` for flex/grid layouts
- **Rounded Corners**: `rounded-lg`, `rounded-xl`, `rounded-2xl`

#### Shadows
- `shadow-sm`: Subtle elevation
- `shadow-lg`: Medium elevation
- `shadow-xl`: High elevation
- `shadow-2xl`: Maximum elevation
- Colored shadows: `shadow-amber-500/50` for glowing effects

### Animations

#### Loader Animations
- **Spin**: `animate-spin` (3s duration) - Central star
- **Ping**: `animate-ping` - Background stars with staggered delays
- **Pulse**: `animate-pulse` - Surrounding stars and text

#### Hover Effects
- **Scale**: `hover:scale-105` - Buttons
- **Translate**: `hover:-translate-y-1` - Character cards
- **Shadow**: `hover:shadow-2xl` - Cards
- **Opacity**: `hover:opacity-100` - Overlays

#### Transitions
- `transition-all`: Smooth transitions for all properties
- `duration-300`: 300ms transition duration
- `duration-500`: 500ms for image transforms

### Responsive Design

#### Breakpoints
- **sm**: 640px - Small devices
- **md**: 768px - Medium devices
- **lg**: 1024px - Large devices
- **xl**: 1280px - Extra large devices

#### Grid Layouts
- Mobile: 1 column (`grid-cols-1`)
- Tablet: 2 columns (`md:grid-cols-2`)
- Desktop: 3 columns (`lg:grid-cols-3`)

#### Flexbox
- Login page: Stacked on mobile, side-by-side on desktop
- Header: Responsive spacing and hidden elements on small screens

### Accessibility
- Semantic HTML elements
- ARIA labels on buttons
- Keyboard navigation support
- Focus states on interactive elements
- High contrast text
- Screen reader friendly

---

## 👨‍💻 Development Guide

### Project Setup

#### Environment
- Node.js 18+
- npm 9+
- Modern browser with ES6+ support

#### Development Server
```bash
npm run dev
```
- Hot Module Replacement (HMR)
- Fast refresh for React components
- Instant updates on file changes

### Code Structure

#### Component Pattern
```typescript
// Functional component with TypeScript
const ComponentName = ({ prop1, prop2 }: Props) => {
  // Hooks
  const [state, setState] = useState()
  
  // Effects
  useEffect(() => {
    // Side effects
  }, [dependencies])
  
  // Handlers
  const handleEvent = () => {
    // Logic
  }
  
  // Render
  return (
    <div>
      {/* JSX */}
    </div>
  )
}

export default ComponentName
```

#### Type Definitions
- All types in `src/types/`
- Interface for API responses
- Type for component props
- Enum for constants

#### Styling Approach
- Tailwind utility classes
- No custom CSS files (except global styles)
- Conditional classes with `cn()` utility
- Responsive modifiers (`sm:`, `md:`, `lg:`)

### Best Practices

#### State Management
- Use `useState` for local state
- Use `useContext` for global state (auth)
- Use `useMemo` for expensive computations
- Use `useCallback` for stable function references

#### Performance
- Memoize filtered/computed data
- Implement data caching
- Use AbortController for cleanup
- Lazy load images with `loading="lazy"`
- Pagination to limit rendered items

#### Error Handling
- Try-catch blocks for async operations
- User-friendly error messages
- Graceful degradation
- Loading states for async operations

#### Code Quality
- TypeScript for type safety
- ESLint for code linting
- Consistent naming conventions
- Component composition over inheritance

### Testing

#### Unit Tests
```bash
npm run test
```
- Vitest test runner
- React Testing Library
- jsdom for DOM simulation

#### Test Structure
```typescript
import { render, screen } from '@testing-library/react'
import Component from './Component'

describe('Component', () => {
  it('should render correctly', () => {
    render(<Component />)
    expect(screen.getByText('Text')).toBeInTheDocument()
  })
})
```

### Building for Production

#### Build Command
```bash
npm run build
```
- TypeScript compilation
- Vite bundling
- Code minification
- Asset optimization

#### Output
- `dist/` folder contains production files
- Optimized JavaScript bundles
- Minified CSS
- Optimized images

#### Preview
```bash
npm run preview
```
- Test production build locally
- Verify optimizations
- Check for build issues

### Deployment

#### Static Hosting
The app can be deployed to:
- Vercel
- Netlify
- GitHub Pages
- AWS S3 + CloudFront
- Any static hosting service

#### Steps
1. Run `npm run build`
2. Upload `dist/` folder to hosting service
3. Configure routing for SPA (redirect all to index.html)
4. Set up custom domain (optional)

### Troubleshooting

#### Common Issues

**Issue**: Dependencies not installing
```bash
# Solution
rm -rf node_modules package-lock.json
npm install
```

**Issue**: Port already in use
```bash
# Solution: Change port in vite.config.ts
server: {
  port: 3000
}
```

**Issue**: TypeScript errors
```bash
# Solution: Check tsconfig.json and type definitions
npm run build
```

**Issue**: Tailwind classes not working
```bash
# Solution: Check tailwind.config.ts content paths
content: ['./src/**/*.{ts,tsx}']
```

---

## 📝 Additional Notes

### Future Enhancements
- Add character comparison feature
- Implement favorites/bookmarks
- Add sorting options (by name, height, etc.)
- Implement infinite scroll
- Add character search suggestions
- Create character relationship graph
- Add dark mode toggle
- Implement advanced filters (age range, etc.)
- Add character statistics dashboard
- Implement user preferences

### Known Limitations
- Demo authentication (not production-ready)
- Client-side only (no backend)
- Limited to SWAPI data
- No real-time updates
- No user-generated content

### Credits
- **SWAPI**: Star Wars API for character data
- **Lucide**: Icon library
- **Radix UI**: Accessible component primitives
- **Tailwind CSS**: Utility-first CSS framework
- **React Team**: React framework

### License
This is a demo project for educational purposes.

---

## 📞 Support

For issues or questions:
1. Check this documentation
2. Review the code comments
3. Check the console for errors
4. Verify API availability (swapi.dev)

---

**Last Updated**: November 2025
**Version**: 1.0.0
**Author**: Star Wars Characters Team
