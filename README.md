# ☕ Brew & Bean

<div align="center">

**A warm, modern coffee shop website for exploring the menu, placing demo orders, reserving tables, and managing a local cafe storefront.**

[![React](https://img.shields.io/badge/React-19-20232A?logo=react&logoColor=61DAFB)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white)](https://vite.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-38B2AC?logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![License](https://img.shields.io/badge/license-MIT-green.svg)](#-license)

[Live Demo](#) · [Features](#-features) · [Getting Started](#-getting-started) · [Admin Panel](#-admin-panel)

</div>

---

## ✨ Features

### 🛍️ Customer Experience
- Browse a rich coffee and food menu with category filters and sorting
- Search for drinks, snacks, desserts, and comfort food
- Customize drinks with size, temperature, extras, quantity, and barista notes
- Add products to a persistent shopping bag
- Apply percentage or BOGO coupon codes
- Choose pickup or local delivery with an itemized order summary
- Complete a demo checkout with no real payment processing
- View order confirmation and saved order history
- Reserve a table for a date, time, and party size
- Explore cafe offers, gallery, contact details, and the Brew & Bean story

### 🔐 Local Admin Panel
- Review an at-a-glance demo dashboard
- Create, edit, delete, feature, search, and hide menu products
- Upload local product images or use image URLs
- Manage menu categories
- Search and update demo order statuses
- Approve or reject table reservations
- Create and manage promotional offers
- Review or moderate customer feedback
- Customize shop details and social links

### 🎨 Interface and Quality
- Responsive desktop, tablet, and mobile layouts
- Animated page transitions and reveals with reduced-motion support
- Accessible navigation, controls, labels, and keyboard focus states
- Tailwind CSS design system with a custom coffee-inspired palette
- Lucide icons and Unsplash-hosted product photography
- Indian rupee (₹) formatting

---

## 🧰 Tech Stack

| Area | Technology |
| --- | --- |
| UI | React 19 |
| Build Tool | Vite 8 |
| Styling | Tailwind CSS 4 |
| Routing | React Router 7 |
| Animations | Motion |
| Icons | Lucide React |
| Data Storage | Browser `localStorage` |

---

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) 18 or newer
- npm

### Installation

```bash
# Clone the repository
git clone https://github.com/<your-username>/<your-repository>.git

# Enter the project directory
cd <your-repository>

# Install dependencies
npm install

# Start the development server
npm run dev
```

Open the URL printed by Vite, usually <http://localhost:5173>.

### Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server |
| `npm run build` | Create a production build in `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run Oxlint across the project |

### 📱 Open on a Phone

1. Run `npm run dev` from a single terminal.
2. Find your computer's IPv4 address with `ipconfig`.
3. Open `http://<computer-ip>:5173` on your phone.
4. Keep the devices on the same Wi-Fi network and allow Vite through Windows Firewall if prompted.

> Run only one development server for this project at a time.

---

## 🛠️ Admin Panel

Visit the `/admin` route to open the local demo management dashboard:

```text
http://localhost:5173/admin
```

The admin panel includes products, categories, orders, reservations, offers, reviews, and shop settings.

> This is a frontend-only portfolio demo. It does not include authentication or a secure backend. Do not use real payment details or sensitive personal information.

---

## 🗂️ Project Structure

```text
src/
├── App.jsx                 # Application routes
├── components/
│   ├── admin/              # Admin-specific UI
│   ├── cart/               # Shopping bag components
│   ├── common/             # Shared primitives
│   ├── layout/             # Site and admin layouts
│   └── products/           # Product UI
├── context/
│   ├── ShopContext.jsx     # Shared storefront state
│   └── useShop.js          # Store context hook
├── data/
│   └── seed.js             # Starter catalog and cafe content
├── pages/
│   ├── admin/              # Admin management pages
│   └── customer/           # Customer-facing pages
└── utils/
    ├── currency.js         # Currency formatting
    ├── pricing.js          # Pricing and discount helpers
    └── storage.js          # localStorage utilities
```

---

## 💾 Local Data

The application saves demo state in browser `localStorage`. Data is isolated per browser and origin.

Stored values include:

- Menu products and categories
- Shopping bag and preferences
- Demo orders
- Table reservations
- Offers and reviews
- Shop settings

Clear the site's browser storage to reset the project to its starter data.

---

## 🌐 Deployment

Build the project with:

```bash
npm run build
```

Deploy the generated `dist/` directory to a static host such as GitHub Pages, Vercel, Netlify, or Cloudflare Pages.

For routes such as `/menu`, `/cart`, and `/admin`, configure the host to rewrite all unmatched routes to `index.html`.

---

## 🤝 Contributing

Contributions are welcome.

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/new-feature`
3. Commit your changes: `git commit -m "Add new feature"`
4. Push the branch: `git push origin feature/new-feature`
5. Open a pull request

---

## 📄 License

This project is available under the MIT License.

---

<div align="center">

Made with ☕, care, and a little extra foam.

</div>
