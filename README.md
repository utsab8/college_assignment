# Interactive Product Card & User Registration Form

A modern, responsive web application featuring an interactive product card and a comprehensive user registration form with real-time validation, password visibility toggles, and persistent dark/light mode theming.

## 📋 Project Description

This project is a web development lab assignment that demonstrates core HTML, CSS, and JavaScript concepts through interactive and user-friendly web components. The application includes a featured product card with "Add to Cart" functionality and a user registration form with comprehensive client-side validation.

## ✨ Features Implemented

### 1. Product Card Component
- ✅ Visually appealing card design with modern aesthetics
- ✅ Product image with hover effects
- ✅ Product title, description, and price display
- ✅ "Add to Cart" button with success message feedback
- ✅ Image fallback handling for failed image loads
- ✅ Responsive layout for all screen sizes
- ✅ Dark/light mode support

### 2. User Registration Form
- ✅ Full Name input field
- ✅ Email Address input field
- ✅ Password input field
- ✅ Confirm Password input field
- ✅ Submit button with hover effects

### 3. Form Validation & Error Handling
- ✅ Full Name validation (must not be empty)
- ✅ Email validation (valid email format using regex)
- ✅ Password validation (minimum 8 characters)
- ✅ Confirm Password validation (must match password)
- ✅ Real-time validation on blur events
- ✅ Real-time validation on input (after initial error)
- ✅ Clear, user-friendly error messages
- ✅ Visual error highlighting with red borders
- ✅ Automatic error clearing on correction
- ✅ Success state indication with green borders

### 4. Password Show/Hide Feature
- ✅ Toggle button for password field
- ✅ Toggle button for confirm password field
- ✅ Visual icon changes (👁️ / 🙈)
- ✅ Smooth toggle transitions

### 5. Form Submission Behavior
- ✅ Prevents submission on validation failure
- ✅ Clears all form fields on successful submission
- ✅ Displays success message without page reload
- ✅ No alert() usage - inline success messages
- ✅ Auto-scrolls to first error if validation fails

### 6. Dark/Light Mode
- ✅ Theme toggle button in header
- ✅ Smooth theme transitions
- ✅ Affects all page elements:
  - Background gradients
  - Text colors
  - Product card styling
  - Form elements
  - Buttons and interactive elements
- ✅ Theme persistence using localStorage
- ✅ Theme loads automatically on page refresh

## 🛠️ Technologies Used

- **HTML5** - Semantic structure and accessibility
- **CSS3** - Modern styling with CSS variables, gradients, and animations
- **JavaScript (Vanilla)** - All functionality implemented without frameworks
- **Google Fonts** - Inter font family for premium typography
- **localStorage API** - Theme persistence

## 📁 Folder Structure

```
hvh/
│
├── index.html          # Main HTML file with product card and form
├── css/
│   └── style.css      # All styles including dark/light mode
├── js/
│   └── script.js      # All JavaScript functionality
└── README.md          # This file
```

## 🚀 Instructions to Run the Project

1. **Download/Clone the Project**
   - Download all files maintaining the folder structure shown above

2. **Open in Browser**
   - Navigate to the project folder
   - Double-click `index.html` to open in your default browser
   - OR right-click `index.html` → Open with → Choose your browser

3. **Alternative: Use Live Server (Recommended)**
   - If using VS Code, install the "Live Server" extension
   - Right-click `index.html` → "Open with Live Server"
   - This provides auto-reload on file changes

4. **No Build Process Required**
   - This is a pure HTML/CSS/JavaScript project
   - No npm, webpack, or other build tools needed
   - Works directly in any modern browser

## 🎨 Design Features

- **Modern Aesthetics**: Vibrant gradient backgrounds and smooth animations
- **Glassmorphism**: Semi-transparent cards with backdrop blur effects
- **Premium Typography**: Inter font family from Google Fonts
- **Micro-interactions**: Hover effects, button animations, and smooth transitions
- **Responsive Design**: Mobile-first approach with breakpoints for tablets and desktops
- **Accessibility**: ARIA labels, focus states, and keyboard navigation support

## 📸 Screenshots

### Light Mode - Product Card
![Light Mode Product Card](screenshots/light-product-card.png)
*Product card with gradient button and hover effects in light mode*

### Dark Mode - Product Card
![Dark Mode Product Card](screenshots/dark-product-card.png)
*Product card with adjusted colors and shadows in dark mode*

### Form Validation Errors
![Form Validation](screenshots/form-validation-errors.png)
*Registration form showing validation errors with red borders and error messages*

### Form Success State
![Form Success](screenshots/form-success.png)
*Registration form showing success message after valid submission*

### Dark Mode - Full Page
![Dark Mode Full](screenshots/dark-mode-full.png)
*Complete page view in dark mode showing theme consistency*

### Light Mode - Full Page
![Light Mode Full](screenshots/light-mode-full.png)
*Complete page view in light mode with gradient background*

## 🧪 Testing Checklist

### Product Card Tests
- [x] Click "Add to Cart" → Success message appears
- [x] Success message auto-hides after 3 seconds
- [x] Card has hover effect (lifts up with shadow)
- [x] Image loads correctly
- [x] Fallback appears if image URL is broken

### Form Validation Tests
- [x] Submit empty form → All fields show errors
- [x] Enter invalid email → Email error appears
- [x] Enter password < 8 chars → Password error appears
- [x] Enter mismatched passwords → Confirm password error
- [x] Blur from empty field → Error appears
- [x] Correct invalid input → Error disappears
- [x] Submit valid form → Success message appears
- [x] Form fields clear after successful submission

### Password Toggle Tests
- [x] Click password toggle → Password becomes visible
- [x] Click again → Password becomes hidden
- [x] Icon changes between 👁️ and 🙈
- [x] Same functionality for confirm password field

### Theme Toggle Tests
- [x] Click theme toggle → Theme switches
- [x] All elements update colors smoothly
- [x] Icon changes between 🌙 and ☀️
- [x] Refresh page → Theme persists
- [x] Clear localStorage → Defaults to light mode

### Responsive Tests
- [x] Test on mobile (< 480px)
- [x] Test on tablet (768px)
- [x] Test on desktop (> 1200px)
- [x] All elements remain usable at all sizes

## 📝 Code Quality

- ✅ Valid HTML5 (W3C compliant)
- ✅ Clean, organized CSS with comments
- ✅ Modular JavaScript with clear function names
- ✅ No console errors
- ✅ Cross-browser compatible (Chrome, Firefox, Edge, Safari)
- ✅ Accessibility features (ARIA labels, keyboard navigation)
- ✅ SEO optimized (meta tags, semantic HTML, heading hierarchy)

## 👨‍💻 Author

Created as part of Web Development Lab Assignment

## 📄 License

This project is created for educational purposes.

---

**Note**: This project uses only vanilla HTML, CSS, and JavaScript with no external libraries or frameworks as per assignment requirements.
