'use client';
import { useState } from 'react';

const stacks = {
  Express: `my-app/
├── src/
│   ├── config/        db.ts  env.ts
│   ├── controllers/   auth.controller.ts
│   ├── middlewares/   auth  error  validate
│   ├── models/        user.model.ts
│   ├── routes/        index.ts  auth.routes.ts
│   ├── services/      auth.service.ts
│   ├── utils/         ApiError.ts
│   ├── validators/    auth.validator.ts
│   ├── app.ts
│   └── server.ts
├── tests/
├── .env  .env.example  .gitignore
└── tsconfig.json`,
  NestJS: `my-app/
├── src/
│   ├── common/
│   │   ├── decorators/  filters/  guards/
│   │   └── interceptors/  pipes/
│   ├── config/
│   ├── modules/users/   schema  service  controller
│   ├── app.module.ts
│   └── main.ts
└── .env  .env.example  .gitignore`,
  'Vite + React': `my-app/
├── src/
│   ├── components/  constants/  context/
│   ├── hooks/  layouts/  pages/
│   ├── services/    api.ts
│   └── types/  utils/
└── .env.local  .env.example  .gitignore`,
  'Next.js': `my-app/
├── app/
├── components/  constants/  context/
├── hooks/
├── services/        api.ts
├── types/  utils/
└── .env.local  .env.example  .gitignore`,
};

export default function Explorer() {
  const [active, setActive] = useState('Express');
  return (
    <div className="explorer">
      <div className="tabs" role="group" aria-label="Choose a stack">
        {Object.keys(stacks).map((name) => (
          <button key={name} aria-pressed={name === active} onClick={() => setActive(name)}>{name}</button>
        ))}
      </div>
      <pre key={active}><code>{stacks[active].split('\n').map((line, i) => (
        <span key={i} className="row" style={{ animationDelay: i * 35 + 'ms' }}>{line}</span>
      ))}</code></pre>
    </div>
  );
}
