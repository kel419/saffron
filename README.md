# Saffron & Stone

A responsive restaurant website with a searchable, filterable menu, a persistent order basket, WhatsApp checkout, contact links, and an interactive Leaflet map with four selectable map styles.

## Run locally

Requires Node.js 18 or later. No npm packages are required.

```sh
npm run dev
```

Open the address printed by the server (usually http://localhost:4173). The `npm start` command runs the same server.

## Replace the sample restaurant details

Edit `restaurantConfig` near the top of `app.js`. The name, WhatsApp number, phone, email, street address, coordinates, and opening hours are sample details. Set the WhatsApp number to digits only, including the country code, before accepting real orders. Update the menu and prices in the `menuItems` list in the same file.

The contact note opens the visitor's default email app. WhatsApp checkout opens a prepared order for the customer to review and send; this site does not process payments or send orders in the background. The map uses OpenStreetMap, CARTO, and OpenStreetMap France tile services and requires an internet connection.
# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some Oxlint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the Oxlint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and Oxlint's TypeScript related rules in your project.
