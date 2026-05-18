# Developer Dashboard - Implementation Plan

## 1. Project Structure
```text
/frontend
  /src
    /assets          # Static assets (images, global CSS)
    /components      # Reusable UI components
      /common        # Generic components (Buttons, Inputs)
      /layout        # Layout wrappers (Sidebar, Header)
      /features      # Feature-specific complex components (TaskBoard)
    /contexts        # React Context providers and consumers
    /hooks           # Custom React hooks
    /pages           # Route-level components
    /services        # API calls and external integrations
    /types           # Global TypeScript definitions
    /utils           # Helper functions
/backend
  /src
    /controllers     # Request handlers
    /routes          # Express route definitions
    /services        # Business logic and mock DB interactions
    /data            # In-memory seed data
```
**Explanation:** This structure separates concerns logically. `components/common` contains pure presentational components, while `features` contains domain-specific logic. `pages` acts as the glue for routing. `contexts` and `hooks` isolate state management and side effects.

## 2. Page-by-Page Breakdown
- **Login Page (`/login`)**: Demonstrates controlled forms, form validation, consuming `AuthContext` to trigger login, and programmatic navigation via `useNavigate` upon success.
- **Dashboard Home (`/`)**: Demonstrates `useEffect` for initial data fetching, `useMemo` for computing summary stats from the fetched data, and a live activity feed consuming Server-Sent Events (SSE).
- **Projects List (`/projects`)**: Demonstrates `useSearchParams` for persisting filter/pagination state in the URL, and `useDeferredValue` for a non-blocking search input.
- **Project Detail (`/projects/:id`)**: Demonstrates nested routes with `<Outlet>`, reading URL params via `useParams`, and a Tabs interface using the Compound Component pattern.
- **Task Board (`/projects/:id/board`)**: Demonstrates complex state management with `useReducer` for columns/tasks, basic drag-and-drop concepts, and optimistic UI updates.
- **Team Page (`/team`)**: Demonstrates a generic `<Table<T>>` component, using `useCallback` to pass stable row-action handlers, and `React.memo` to prevent unnecessary row re-renders.
- **Settings Page (`/settings`)**: Demonstrates consuming `ThemeContext`, persisting local settings via `useLocalStorage`, controlled forms, and `useId` for accessible input labels.
- **Admin Panel (`/admin`)**: Demonstrates a Role-Based Protected Route wrapper (`<RequireAuth role="admin">`) and administrative features.
- **Profile Page (`/profile`)**: Demonstrates `useRef` for a hidden file input (avatar upload), `forwardRef` for generic input wrapping, and an uncontrolled form example.
- **404 Page (`*`)**: Demonstrates a catch-all route, an error boundary, and a `useNavigate` hook to redirect back to the home page.

## 3. Component Inventory & React Concepts
- **`<Button>` (common)**: Demonstrates union types for variants (`type ButtonVariant = 'primary' | 'secondary'`), and `React.FC` vs standard function.
- **`<Input>` (common)**: Demonstrates `forwardRef` to pass DOM refs, and uncontrolled component access.
- **`<Modal>` (common)**: Demonstrates React Portals (rendering outside the root DOM node) and `useClickOutside` hook.
- **`<Table<T>>` (common)**: Demonstrates generic components bounded by interfaces (e.g., `T extends { id: string }`).
- **`<Tabs>` (common)**: Demonstrates the Compound Components pattern (`<Tabs>`, `<Tabs.List>`, `<Tabs.Tab>`, `<Tabs.Panel>`).
- **`<ListRender>` (common)**: Demonstrates the Render Props pattern (`renderItem={(item) => <Item {...item} />}`).
- **`<ErrorBoundary>` (common)**: Class component demonstrating `componentDidCatch` and typed props/state.
- **`<Sidebar>` (layout)**: Demonstrates `useMatch` and `NavLink` for active state highlighting.
- **`<Header>` (layout)**: Demonstrates Context consumption (User profile, Theme toggle).
- **`<RequireAuth>` (layout)**: Demonstrates layout route protection using `<Outlet>` and conditional redirection.
- **`<TaskCard>` (features)**: Demonstrates `React.memo` and performance optimizations.

## 4. Custom Hook Inventory
- **`useLocalStorage<T>`**: Generic typed hook for persisting state to `localStorage` with JSON parsing.
- **`useFetch<T>`**: Generic data fetching hook with loading, error, and data states (teaching the fundamentals behind React Query).
- **`useDebounce<T>`**: Debounces a fast-changing value (like search inputs) to limit API calls.
- **`useWebSocket`**: Establishes a WebSocket connection, manages connection state, and handles reconnect logic.
- **`useSSE`**: Subscribes to Server-Sent Events for the live activity feed.
- **`useMediaQuery`**: Detects responsive breakpoints (e.g., mobile vs desktop) for JS-driven layout changes.
- **`useClickOutside`**: Uses `useEffect` and `useRef` to detect clicks outside a specific element (used in modals/dropdowns).
- **`usePrevious<T>`**: Uses `useRef` to track the previous value of a state or prop across renders.
- **`useAuth`**: Wrapper around `useContext(AuthContext)` that throws an error if used outside of its Provider.

## 5. Context Inventory
- **`AuthContext`**: Manages the user object, JWT token, `login()` and `logout()` functions, `isLoggedIn` boolean, and user `role`.
- **`ThemeContext`**: Manages the current theme ('light' or 'dark'), a toggle function, and synchronizes with `localStorage`.
- **`NotificationContext`**: Manages a global toast/notification queue with `addNotification` and `removeNotification` actions.

*Note: Each context will demonstrate `createContext`, the `<Provider>` component, a consuming hook, and strict TypeScript typing for the context value.*

## 6. TypeScript Patterns Inventory
- **Interface vs Type Alias**: Showing `interface` for extendable object shapes and `type` for unions/primitives.
- **Generic Components**: `<Table<T>>` and `<List<T>>`.
- **Generic Hooks**: `useFetch<T>` returning `T | null`.
- **Union Types**: Component variants (e.g., `variant="success" | "warning"`).
- **Discriminated Unions**: Used in `useReducer` for strongly typed actions (`{ type: 'ADD', payload: Task } | { type: 'REMOVE', payload: string }`).
- **Type Guards**: Custom functions like `function isApiError(error: unknown): error is ApiError` for safe error handling.
- **Utility Types**: `Partial<T>` for edit payloads and `Readonly<T>` for immutable state.
- **React.FC vs Functions**: Comments comparing both approaches and explaining why standard functions are often preferred for generic props.
- **Event Handler Types**: Typing `onChange={...}` with `React.ChangeEvent<HTMLInputElement>`.
- **forwardRef & typed refs**: `React.forwardRef<HTMLInputElement, InputProps>`.
- **PropsWithChildren**: Explicitly typing `children` for layout wrappers.
- **Enums**: Route constants (e.g., `enum Routes { HOME = '/', LOGIN = '/login' }`).

## 7. React Router Features
- `BrowserRouter`, `Routes`, `Route`
- `Link`, `NavLink` (with active styling)
- Nested Routes & `<Outlet>` (for Shared Layouts and Project Detail tabs)
- Protected Routes (using `<RequireAuth>`)
- Role-based protection
- `useParams` (reading `/projects/:id`)
- `useSearchParams` (query string manipulation for filters)
- `useNavigate` (programmatic redirects after forms)
- `useLocation` (accessing current path and passing router state)
- `useMatch` (active nav states)
- `<Navigate>` component (declarative redirects)
- `404` catch-all route (`path="*"`)
- Route-level Code Splitting (`React.lazy` and `<Suspense>`)

## 8. React Hooks Inventory
- **`useState`**: Basic state, generic typings (`useState<User | null>`).
- **`useEffect`**: API calls, subscriptions, and returning cleanup functions.
- **`useContext`**: Consuming global state.
- **`useReducer`**: Complex board state with discriminated union actions.
- **`useRef`**: DOM manipulation (focusing inputs) and mutable instance variables without triggering re-renders.
- **`useMemo`**: Memoizing expensive dashboard calculations.
- **`useCallback`**: Memoizing functions passed as props to prevent child re-renders.
- **`useId`**: Generating unique IDs for accessibility (`<label htmlFor={id}>`).
- **`useTransition`**: Marking non-urgent UI updates (e.g., background filtering).
- **`useDeferredValue`**: Delaying the visual update of a heavy list based on search input.
- **`useLayoutEffect`**: Synchronous DOM measurements before browser paint (with explanation of why `useEffect` is usually preferred).

## 9. Technology Stack
- **Frontend**: React 18
- **TypeScript**: ^5.x (Strict mode enabled)
- **Bundler**: Vite
- **Routing**: `react-router-dom` v6
- **Styling**: Plain CSS Modules (e.g., `Button.module.css`) + global CSS variables. No UI libraries.
- **Backend**: Express + TypeScript
- **Real-time**: `ws` package for WebSockets, standard Node HTTP for SSE
- **Linting**: ESLint + standard rules

## 10. Backend Route Inventory (Express + TS)
The backend is intentionally minimal, designed solely to support the frontend concepts.

- **`POST /api/auth/login`**: Accepts credentials, returns a mock JWT token and user info.
- **`GET /api/auth/me`**: Validates JWT and returns the current user profile.
- **`GET /api/projects`**: Returns a list of projects. Supports query parameters `?search=xyz&page=1` for testing `useSearchParams`.
- **`GET /api/projects/:id`**: Returns details for a single project.
- **`GET /api/tasks`**: Returns tasks, filterable by `?projectId=xyz`.
- **`POST / PATCH / DELETE /api/tasks/:id`**: CRUD operations to support the task board and `useReducer` interactions.
- **`GET /api/team`**: Returns team members (to populate the generic Table).
- **`GET /api/events`**: Server-Sent Events (SSE) endpoint emitting continuous "activity" objects (e.g., "User X completed Task Y").
- **`WS /ws`**: WebSocket server endpoint pushing instant notifications to connected clients.
- **Seed Data**: An in-memory object or `data.json` file to reset state on server restart, avoiding database configuration overhead.

## Code Quality & Documentation Strategy
- **File Header Comments**: Every file will start with a block explaining its educational purpose.
- **Inline Explanations**: Hooks and complex logic will have inline comments.
- **`// 💡 INTERVIEW:`**: Markers for common interview questions (e.g., stale closures in `useEffect`).
- **`// ⚡ PERFORMANCE:`**: Markers explaining performance trade-offs (e.g., when *not* to use `useMemo`).
- **`// 🔄 ALTERNATIVE:`**: Markers showing alternative patterns (e.g., traditional Redux vs Context+Reducer).
- **TypeScript Comments**: Explanations for why specific TS utilities (like `Partial` or `extends`) were chosen.

## User Review Required
> [!IMPORTANT]
> Please review this implementation plan to ensure it covers all your educational goals before I begin scaffolding the application. Let me know if you would like any modifications!
