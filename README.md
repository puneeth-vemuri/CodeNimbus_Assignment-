# Fleur - Wedding Studio & Floral Design Clone

This project is a pixel-perfect clone of the [Fleur](https://fleur.qodeinteractive.com/) website landing page, developed as an assignment for **CodeNimbus**. It demonstrates proficiency in modern React development, precise CSS styling, and responsive layout implementation without relying on external UI libraries for core components.

## 🚀 Live Demo
[Link](https://codenimbus-assingment.netlify.app/)]

## 🛠️ Tech Stack

- **Framework**: [React 19](https://react.dev/)
- **Build Tool**: [Vite](https://vitejs.dev/)
- **Styling**: Vanilla CSS (Custom properties, Flexbox/Grid)
- **Routing**: [React Router DOM](https://reactrouter.com/)
- **Icons**: [React Icons](https://react-icons.github.io/react-icons/) (FontAwesome)

## ✨ Key Features

### 1. **Hero Section (Slider)**
- Full-screen image slider with smooth fading transitions.
- "We Create" and "Tasteful & Elegant" slides using high-quality assets.
- Custom navigation arrows and text animations.

### 2. **Dynamic Header**
- **Logo Left / Nav Center / Icons Right** layout (Refactored to match specific design requirements).
- **Scroll Effect**: Transparent background with white text initially, transitioning to a white background with dark text upon scrolling.
- Sticky positioning for easy navigation.

### 3. **Responsive Grid Layouts**
- **Portfolio Section**: Interactive image grid showcasing wedding/floral concepts.
- **Testimonials**: Clean typographic layout for client reviews.
- **Key Features**: 3-column promotional text area.

### 4. **Complex Footer**
- **3-Column Dark Theme**: Matches the reference design exactly.
- **Top Quote Section**: "Less is definitely more" full-width banner.
- **Interactive Elements**: "Subscribe" form (visual only), "Latest Tweets" placeholder, and an Instagram grid simulation.
- **Bottom Bar**: Organized layout with Logo, Navigation Links, and Copyright info.

## 📦 Installation & Setup

1.  **Clone the repository**
    ```bash
    git clone https://github.com/puneeth-vemuri/CodeNimbus_Assignment-.git
    cd CodeNimbus_Assignment-
    ```

2.  **Install dependencies**
    ```bash
    npm install
    ```

3.  **Run logicall**
    ```bash
    npm run dev
    ```
    The app will start at `http://localhost:5173/`.

4.  **Build for Production**
    ```bash
    npm run build
    ```
    Output files will be generated in the `dist/` directory, ready for deployment.

## 📁 Project Structure

```
src/
├── assets/         # Images and static resources
├── components/     # Reusable UI components
│   ├── Footer.jsx  # Refactored 3-column footer
│   ├── Header.jsx  # Dynamic scroll-aware header
│   ├── Hero.jsx    # Image slider
│   └── ...
├── App.jsx         # Main layout integration
└── main.jsx        # Entry point
```

## 👤 Author

**Puneeth Vemuri**
- GitHub: [puneeth-vemuri](https://github.com/puneeth-vemuri)

---
*Developed for CodeNimbus Assignment.*
