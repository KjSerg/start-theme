# WordPress Starter Theme

A lightweight and modern boilerplate for WordPress theme development. This starter theme uses [Laravel Mix](https://laravel-mix.com/) to provide a fluent API for defining Webpack build steps for your CSS and JavaScript.

## ✨ Features

- **SCSS Compilation:** Write modern styling with SCSS.
- **Autoprefixer:** Automatically adds vendor prefixes to your CSS rules (last 6 versions, Grid support).
- **Vanilla JS Bundling:** Clean and fast JavaScript compilation.
- **Minification & Versioning:** Production builds are automatically minified and versioned for cache-busting.
- **CI/CD Ready:** Compiled assets are ignored in Git by design to avoid merge conflicts and support automated deployment pipelines.

## 🚀 Prerequisites

Make sure you have the following installed on your local machine:
- [Node.js](https://nodejs.org/) and npm
- A local WordPress environment (e.g., LocalWP, XAMPP, Docker)

## 🛠️ Getting Started

1. **Clone the repository** into your WordPress themes directory (`wp-content/themes/`):
   ```bash
   git clone <your-repository-url> your-theme-name
   cd your-theme-name
   ```

2. **Install Node.js dependencies**:
   ```bash
   npm install
   ```

3. **Start development**:
   ```bash
   npm run watch
   ```

## 📜 Available Commands

- `npm run watch` — Compiles assets and watches for changes in your `src/` directory. Perfect for active development.
- `npm run dev` — Compiles assets for development once (without watching).
- `npm run prod` — Compiles, minifies, and versions assets for production.

## 📁 Folder Structure

```text
your-theme-name/
├── src/                # Your uncompiled source files
│   ├── js/main.js
│   └── scss/style.scss
├── dist/               # Compiled assets (auto-generated, ignored by Git)
│   ├── css/style.css
│   └── js/main.js
├── .gitignore          # Git ignored files and directories
├── functions.php       # WordPress theme functions
├── index.php           # Main template file
├── style.css           # WordPress theme stylesheet header
├── package.json        # Node dependencies and scripts
└── webpack.mix.js      # Laravel Mix configuration
```

## 🚢 Deployment Notes

The `dist/` directory and `mix-manifest.json` are excluded from version control (`.gitignore`).

When setting up your CI/CD pipeline (e.g., GitHub Actions, GitLab CI), ensure your workflow includes the following steps before deploying to the server:
1. `npm install` (to install dependencies)
2. `npm run prod` (to generate the compiled and minified `dist/` folder)

## 📝 License

This project is open-sourced software licensed under the [MIT license](https://opensource.org/licenses/MIT).