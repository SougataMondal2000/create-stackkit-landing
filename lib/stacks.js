import { siExpress, siNestjs, siVite, siNextdotjs } from 'simple-icons';

const shared = [
  ['components/', 'Reusable UI pieces, so a button or card is written once.'],
  ['services/', 'All API calls. If the backend changes, you edit one place, not every screen.'],
  ['utils/', 'Small helpers with no UI, such as date formatting. Easy to test.'],
  ['constants/', 'Fixed values like route names and limits, so they are not retyped.'],
  ['types/', 'Shared TypeScript types (TypeScript projects only).'],
];
const react = [
  ['hooks/', 'Reusable stateful logic, keeping components short.'],
  ['context/', 'State many components need, such as the signed-in user or theme.'],
];

export const stacks = [
  {
    id: 'express', name: 'Express + MongoDB', icon: siExpress,
    value: 'A layered API: each file has one job, so features can grow without turning into one large server file. Includes env validation, security headers, CORS, request logging, input validation, central error handling, password hashing and token auth as a starting point.',
    choose: 'Choose it when you want full control and little magic. Available in TypeScript or JavaScript, on Node.js or Bun.',
    setup: 'cd my-app\nnpm run dev',
    after: 'Start MongoDB first, or put your Atlas connection string in MONGO_URI. The server runs on port 8000.',
    flow: ['Route', 'Middleware', 'Controller', 'Service', 'Model', 'MongoDB'],
    folders: [
      ['src/config/', 'Loads and validates environment variables and connects the database. A missing value fails at startup, not mid-request.'],
      ['src/routes/', 'Maps URLs to handlers, giving one place to see what the API exposes.'],
      ['src/middlewares/', 'Checks that run before handlers (auth, validation) and the error handler.'],
      ['src/controllers/', 'Read the request and send the response. Kept thin.'],
      ['src/services/', 'Business rules. Reusable from jobs or scripts because they do not depend on HTTP.'],
      ['src/models/', 'Mongoose schemas: the shape of your data.'],
      ['src/validators/', 'Zod schemas describing what input is accepted.'],
      ['src/utils/', 'Shared helpers such as the custom error class.'],
      ['tests/', 'Empty home for your tests. Add the test runner you like.'],
      ['public/', 'Static files. Add express.static to serve them.'],
    ],
  },
  {
    id: 'nest', name: 'NestJS + MongoDB', icon: siNestjs,
    value: 'The official Nest starter with config and Mongoose already connected, plus a sample users module to copy for new features. Dependency injection keeps parts replaceable and testable.',
    choose: 'Choose it for larger apps or teams that want one consistent way of doing things. TypeScript only.',
    setup: 'cd my-app\nnpm run start:dev',
    after: 'Set MONGO_URI in .env. The server runs on port 8000.',
    flow: ['Guard', 'Interceptor', 'Pipe', 'Controller', 'Service', 'Model'],
    folders: [
      ['src/modules/', 'One folder per feature, holding its controller, service and schema together.'],
      ['src/config/', 'Your typed configuration.'],
      ['src/common/guards/', 'Decide who may access a route.'],
      ['src/common/pipes/', 'Validate and transform input.'],
      ['src/common/interceptors/', 'Wrap handlers, for logging or response shaping.'],
      ['src/common/filters/', 'Turn exceptions into consistent responses.'],
      ['src/common/decorators/', 'Your own shortcuts, such as reading the current user.'],
    ],
  },
  {
    id: 'vite', name: 'Vite', icon: siVite,
    value: 'A fast dev server and build for single-page apps, with an API client and env files ready. React, Vue, Svelte or vanilla, in TypeScript or JavaScript.',
    choose: 'Choose it for dashboards and apps that do not need server rendering.',
    setup: 'cd my-app\nnpm run dev',
    after: 'Opens on port 5173. Set VITE_API_URL in .env.local.',
    flow: ['Page', 'Component', 'Service', 'Backend API'],
    folders: [
      ...shared, ...react,
      ['pages/', 'React only. One component per screen.'],
      ['layouts/', 'React only. Shared frames such as navbar and sidebar.'],
      ['composables/', 'Vue only. Reusable reactive logic.'],
      ['views/', 'Vue only. Screen-level components.'],
      ['stores/', 'Vue only. Shared state.'],
    ],
    note: 'Folders sit inside src/. Routing and state libraries are not installed, so you choose them.',
  },
  {
    id: 'next', name: 'Next.js', icon: siNextdotjs,
    value: 'The official Next.js setup plus an organised set of folders and an API client. Server rendering and file-based routing come with the framework.',
    choose: 'Choose it when search visibility or first-load speed matters.',
    setup: 'cd my-app\nnpm run dev',
    after: 'Opens on port 3000. Set NEXT_PUBLIC_API_URL in .env.local.',
    flow: ['Route', 'Component', 'Service', 'Backend API'],
    folders: [['app/', 'Created by Next.js. Each folder with a page file becomes a URL.'], ...shared, ...react],
    note: 'If you pick a src/ directory in the Next.js questions, these folders go inside it.',
  },
];
