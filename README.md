# Next.js 16 Enterprise Skeleton

A scalable, production-ready full-stack boilerplate built with **Next.js 16 (App Router)**, **React 19**, **Tailwind CSS v4**, **Redux Toolkit & RTK Query**, **NextAuth.js**, and containerized with **Docker**.

Engineered with clean architectural principles, modular directory structure, strict type safety, pre-configured Git hooks, and optimized state management.

---

## Features

- **Framework**: [Next.js 16](https://nextjs.org/) (App Router, Turbopack support, Server & Client Components)
- **Library**: [React 19](https://react.dev/) with `babel-plugin-react-compiler`
- **State Management**: [@reduxjs/toolkit](https://redux-toolkit.js.org/) & [RTK Query](https://redux-toolkit.js.org/rtk-query/overview) with SSR-safe store hydration and automated slice registration
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/) with `@tailwindcss/postcss` and `tailwind-merge`
- **Authentication**: [NextAuth.js v4](https://next-auth.js.org/) configured with session provider
- **Network & API**: [Axios](https://axios-http.com/) configured with interceptors, token auto-attachment, and centralized request handling
- **Validation**: [Zod v4](https://zod.dev/) for type-safe environment variables and schema validations
- **UI & Animations**: [Framer Motion](https://www.framer.com/motion/) for micro-interactions and transitions
- **Notifications & Navigation**: [React-Toastify](https://fkhadra.github.io/react-toastify/) and [nextjs-toploader](https://github.com/TheSGJ/nextjs-toploader)
- **DevOps & Containers**: Multi-stage `Dockerfile` configurations and `docker-compose` setups for both Development and Production
- **Code Quality**: [ESLint 9](https://eslint.org/), [Prettier 3](https://prettier.io/), [Husky](https://typicode.github.io/husky/), and [lint-staged](https://github.com/lint-staged/lint-staged) pre-commit hooks

---

## Tech Stack & Dependencies

| Category | Technologies |
| :--- | :--- |
| **Core** | Next.js 16.1.6, React 19.2.3, TypeScript 5 |
| **State Management** | Redux Toolkit 2.11, React Redux 9.2, RTK Query |
| **Styling** | Tailwind CSS 4.x, PostCSS, `tailwind-merge` |
| **Auth** | NextAuth 4.24 |
| **HTTP & Data** | Axios 1.13, RTK Query |
| **Validation** | Zod 4.3 |
| **Animations & UI** | Framer Motion 12.34, React-Toastify 11, Next.js TopLoader |
| **Tooling & DX** | Prettier 3.8, ESLint 9, Husky 9.1, lint-staged 16.4 |
| **Containerization** | Docker, Docker Compose |

---

## Project Structure

```text
├── .husky/                  # Git hooks (pre-commit lint-staged)
├── public/                  # Static assets and media files
├── src/
│   ├── app/                 # Next.js App Router (pages, layouts, error boundaries)
│   ├── components/          # Reusable UI & layout components
│   │   ├── common/          # Atomic / shared components (Buttons, Inputs, etc.)
│   │   ├── layout/          # Structural components (Navbar, Sidebar, Footer)
│   │   └── modules/         # Feature-specific component blocks
│   ├── config/              # Centralized environment & app configurations
│   ├── constants/           # Global immutable constants & enums
│   ├── helpers/             # Utility classes & helper services (e.g. ReduxToolKit)
│   ├── hooks/               # Custom React hooks
│   ├── lib/                 # Third-party wrappers and library configurations
│   │   ├── auth/            # NextAuth options and handler setup
│   │   ├── axios/           # Axios instance with request/response interceptors
│   │   ├── redux/           # Redux store, query endpoints, and slice registry
│   │   └── toaster/         # Toast notification utility wrappers
│   ├── providers/           # Context and state providers (Auth, Store, ProgressBar, Toast)
│   ├── schema/              # Form & data validation schemas
│   ├── styles/              # Global CSS & Tailwind stylesheets
│   ├── types/               # Global TypeScript declarations & interface contracts
│   ├── utils/               # Pure helper functions
│   └── validators/          # Environment variable and runtime payload validators
├── Dockerfile.dev           # Development container image specification
├── Dockerfile.prod          # Multi-stage optimized production container image
├── docker-compose.dev.yml   # Docker Compose config for local development
├── docker-compose.prod.yml  # Docker Compose config for production
├── eslint.config.mjs        # Flat ESLint configuration
├── next.config.ts           # Next.js configuration & React Compiler plugin
├── package.json             # Scripts and dependencies
├── postcss.config.mjs       # Tailwind CSS PostCSS plugin config
└── tsconfig.json            # TypeScript path aliases and compiler flags
```

---

## Getting Started

### Prerequisites

- **Node.js**: `v20.x` or higher
- **Package Manager**: `npm` (v10+ recommended) or `yarn` / `pnpm`
- **Docker** *(optional)*: Docker Desktop / Docker Engine (for containerized runs)

### 1. Clone the Repository

```bash
git clone <your-repository-url>
cd next-js-redux-tailwind-skeleton
```

### 2. Configure Environment Variables

Create a `.env` file in the root directory (or copy from `.env.example` if available):

```bash
cp .env.example .env
```

Ensure all variables are populated:

```env
# ===============================
# NextAuth Configuration
# ===============================
NEXTAUTH_SECRET="your-generated-jwt-secret"
NEXTAUTH_URL="http://localhost:3000"

# ===============================
# Frontend Configuration
# ===============================
NEXT_URL="http://localhost:3000"
NEXT_PUBLIC_MAIN_DOMAIN="localhost"
NEXT_PUBLIC_PORT=3000
NEXT_PUBLIC_NODE_ENV="development"

# ===============================
# Backend API Service
# ===============================
NEXT_PUBLIC_BE_API_URL="http://localhost:8000/api"
```

> [!TIP]
> You can generate a secure `NEXTAUTH_SECRET` via terminal:
> ```bash
> openssl rand -base64 32
> ```

### 3. Install Dependencies

```bash
npm install
```
*Husky hooks will be initialized automatically via the `prepare` script.*

---

## Development

Run the local development server with Turbopack / Next Dev:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## Available Scripts

| Command | Description |
| :--- | :--- |
| `npm run dev` | Starts the Next.js development server on port `3000` |
| `npm run build` | Builds the production bundle with type check and React Compiler optimization |
| `npm run start` | Runs the compiled production application |
| `npm run lint` | Lints TypeScript & TSX files using ESLint with auto-fix enabled |
| `npm run format:write` | Formats all code files using Prettier |
| `npm run format:check` | Validates formatting consistency using Prettier |
| `npm run docker:dev` | Spins up the development container with live reload & volume mounts |
| `npm run docker:prod` | Builds and runs the standalone production container image |
| `npm run prepare` | Configures Husky Git hooks |

---

## Docker Support

### Development Environment (with Hot-Reload)

Mounts your local `./src` and `./public` folders inside the container:

```bash
npm run docker:dev
# or
docker-compose -f docker-compose.dev.yml up --build
```

### Production Build

Uses a multi-stage Dockerfile to generate a minimal, secure standalone artifact:

```bash
npm run docker:prod
# or
docker-compose -f docker-compose.prod.yml up --build -d
```

---

## State Management (Redux Toolkit & RTK Query)

The project uses a structured Redux Toolkit integration:
- **Centralized Registry**: Redux slices and RTK Query APIs are registered in `src/lib/redux/slices` and `src/lib/redux/query`.
- **SSR-Friendly Store**: Managed via `ReduxToolKit` helper in [store.ts](file:///d:/Projects/next-js-redux-tailwind-skeleton/src/lib/redux/store.ts) and mounted inside [store-provider.tsx](file:///d:/Projects/next-js-redux-tailwind-skeleton/src/providers/store-provider.tsx).
- **Custom Hooks**: Typed hooks `useAppDispatch` and `useAppSelector` are exported from `@/lib/redux`.

---

## Code Quality & Git Hooks

- **Pre-commit Checks**: Powered by [Husky](file:///.husky/pre-commit) and [lint-staged](file:///d:/Projects/next-js-redux-tailwind-skeleton/package.json):
  - Automatically formats `.json` and `.css` files.
  - Formats and runs ESLint (`--fix`) on staged `.ts`, `.tsx`, `.js`, and `.jsx` files before each commit.
- **Strict ESLint Rules**: Enforces clean imports, React hooks safety, and zero unhandled lint warnings.

---

## Contributing

1. Create a feature branch (`git checkout -b feature/amazing-feature`)
2. Commit your changes (`git commit -m 'feat: add amazing feature'`)
3. Push to the branch (`git push origin feature/amazing-feature`)
4. Open a Pull Request

---

## License

This project is licensed under the [MIT License](LICENSE).