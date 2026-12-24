# News Hunter

A React news reader that groups current articles by category through News API.

## Run Locally

Use Node.js 22.12+ and npm. The frontend uses Vite.

```bash
npm ci
npm start
```

The app runs at `http://localhost:3000`. Set `VITE_API_KEY` in ignored `.env.local` before starting. Existing `REACT_APP_API_KEY` values also work. Browser builds expose this value to visitors. Use a development key only.

## Commands

- `npm start` — development server
- `npm run build` — production build
- `npm run preview` — preview the production build

See the [root project index](../README.md) for a screenshot.
