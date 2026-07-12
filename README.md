# Supabase Todo Demo

1. Create a project at [Supabase](https://supabase.com/dashboard), then wait for it to finish starting.
2. In that project, open **SQL Editor** → **New query**, paste `supabase/todos.sql`, and click **Run**. This creates the `todos` table and the demo permissions.
3. Copy `.env.example` to a new file named `.env.local`.
4. In Supabase, click **Connect** and copy the Project URL and **Publishable key** into `.env.local`. You can also find them in **Settings** → **API Keys**.
5. Run `npm run dev`, open the shown local URL, and add a task.

Never put an `sb_secret_...` / `service_role` key in this React app. The browser uses only the publishable key. This demo's SQL lets anyone using the app see and change all demo todos; add Supabase Auth and per-user RLS policies before using this pattern in a real app.

## CRUD in the code

- Create: `.insert({ task })`
- Read: `.select('*')`
- Update: `.update({ is_complete: ... })`
- Delete: `.delete()`

The calls live in `src/App.tsx`, and `src/supabase.ts` creates the Supabase client once using your environment variables.

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is enabled on this template. See [this documentation](https://react.dev/learn/react-compiler) for more information.

Note: This will impact Vite dev & build performances.

## Expanding the ESLint configuration

If you are developing a production application, we recommend updating the configuration to enable type-aware lint rules:

```js
export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...

      // Remove tseslint.configs.recommended and replace with this
      tseslint.configs.recommendedTypeChecked,
      // Alternatively, use this for stricter rules
      tseslint.configs.strictTypeChecked,
      // Optionally, add this for stylistic rules
      tseslint.configs.stylisticTypeChecked,

      // Other configs...
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])

```

You can also install [eslint-plugin-react-x](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from 'eslint-plugin-react-x'
import reactDom from 'eslint-plugin-react-dom'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])

```
# supabase-test
