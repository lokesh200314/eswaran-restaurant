# Eswaran Restaurant - React + Tailwind (Vite)

1. Node.js install pannunga (nodejs.org, LTS)
2. Terminal-la: `npm install`
3. `npm run dev` -> http://localhost:5173
4. `npm run build` -> `dist` folder ready (Cloudflare: `wrangler.jsonc` idhaye deploy pannum)

## Edhu enga irukku

- `src/data.js` - menu, price, phone, address, timings, reviews. Maathanumna idhu mattum podhum.
- `src/components/` - Intro, Navbar, Hero, Menu, MealsLeaf (ilai animation), CoffeeBand, About, Contact, CartBar
- `src/hooks.js` - cart (localStorage), open/close status, scroll effects
- `src/fx.js` - card tilt, fly-to-cart animation
- `src/index.css` - colors (light/dark), animations
- `public/logo.svg` - logo. `logo-512.png` print / social media-ku.
- `public/images/` - dish photos (names: `public/images/README.txt`)
