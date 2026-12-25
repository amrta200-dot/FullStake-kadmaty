# Khadamaty (خدماتي) - Angular

Arabic, right-to-left services marketplace. Angular 21 standalone components, Bootstrap 5.3 RTL, Font Awesome Free.

## Run

Needs Node.js 20.19+, 22.12+ or 24+.

```bash
npm install
npm start        # http://localhost:4200
npm run build    # output: dist/khadamaty/browser
npm test
```

## Before the first run

Copy these two images from your Figma Make project into `src/assets/images/` (they were not in the export).
The pages show a placeholder until you do.

- `khadamaty-portrait.webp`
- `khadamaty-market.webp`

## Demo accounts

Password for all of them: `Demo1234`

| Role | Email |
| --- | --- |
| Customer | demo@khadamaty.example |
| Provider | provider@khadamaty.example |
| Admin | admin@khadamaty.example |
| Owner | owner@khadamaty.example |

Data lives in memory, so reloading the page resets it and signs you out (same as the React version).

## Folders (`src/app`)

| Folder | Contents |
| --- | --- |
| `pages/` | One folder per screen, grouped by area |
| `components/` | Reusable pieces (navbar, sidebar, table, cards, dialog...) |
| `layouts/` | Auth, public and dashboard layouts |
| `services/` | All data and session logic; demo data is in `services/mock/` |
| `guards/`, `interceptors/` | Route access, JWT header, loading and error handling |
| `models/`, `pipes/`, `directives/`, `shared/` | Types, formatting, constants |

Routes are in `app.routes.ts`. Theme colours are CSS variables at the top of `src/styles.css`.

## Connecting your Node.js backend

The app does **not** call a backend yet. No endpoints were made up.

1. Set `apiUrl` in `src/environments/environment.ts` (production) and `environment.development.ts`.
2. In each service marked `BACKEND TODO`, inject `ApiService` and call your real paths.
3. In `AuthService.login`, save the JWT with `tokens.save(token)`. `authInterceptor` then sends it as `Authorization: Bearer`. Change it if your backend expects something else.
4. Restore the session on page reload (the demo does not keep one).
5. Writes already return Observables. Reads are signals, so fill a signal from the HTTP response in the service.
6. Delete `services/mock/`, the demo accounts, the demo passwords and the on-screen verification code.

Guards only control what the interface shows. Your backend must check the user and role on every request.

## Deployment

The app uses normal paths (`/home`) instead of the old `#home`, so the web server must return `index.html` for unknown paths.
