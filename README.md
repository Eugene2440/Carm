# Car Rental & Sales Website - Kenya

A modern, responsive website for a car rental and sales business operating in Kenya. Built with HTML, CSS, and JavaScript using the Vite development environment.

## Features

### 🚗 Car Rental Services
- Interactive search form with location, date, and car type filters
- Real-time form validation
- Featured vehicle showcase with detailed specifications
- Rental pricing in Kenyan Shillings (KES)

### 🛒 Car Sales
- Vehicle listings with purchase options
- Detailed car information including fuel type, transmission, and seating capacity
- Purchase inquiry system

### 🎨 Modern Design
- Clean, professional layout using the Quicksand font family
- Responsive design for mobile, tablet, and desktop
- Smooth animations and hover effects
- Professional color scheme with blue gradient themes

### 📱 Responsive Features
- Mobile-first design approach
- Collapsible navigation menu for mobile devices
- Optimized layouts for all screen sizes
- Touch-friendly interface elements

### 💼 Business Sections
- **Homepage**: Hero section with search functionality and key features
- **How It Works**: 3-step rental process explanation
- **Fleet Showcase**: Featured vehicles with rent/buy options
- **About Us**: Company information, statistics, and trust indicators
- **Customer Reviews**: Testimonials with star ratings
- **Contact**: Comprehensive contact form and business information
- **Newsletter**: Email subscription for updates and offers

## Technologies Used

- **HTML5**: Semantic markup structure
- **CSS3**: Modern styling with Flexbox and Grid layouts
- **JavaScript**: Interactive functionality and form handling
- **Vite**: Fast development build tool
- **Font Awesome**: Icon library for visual enhancements
- **Google Fonts**: Quicksand font family

## Installation & Setup

1. **Prerequisites**: Ensure you have Node.js installed (version 14 or higher)

2. **Clone or download** the project files

3. **Install dependencies**:
   ```bash
   npm install
   ```

4. **Start development server**:
   ```bash
   npm run dev
   ```

5. **Build for production**:
   ```bash
   npm run build
   ```

## Project Structure

```
├── public/
│   ├── images/           # Car images and assets
│   └── vite.svg         # Vite logo
├── src/
│   ├── main.js          # JavaScript functionality
│   └── style.css        # Styling and responsive design
├── index.html           # Main HTML structure
├── package.json         # Dependencies and scripts
└── README.md           # Project documentation
```

## Key Features Implementation

### Search Functionality
- Location dropdown with major Kenyan cities
- Date validation ensuring return date is after pickup
- Car type filtering (Sedan, SUV, Hatchback, Luxury)
- Form submission handling with validation

### Car Listings
- Image galleries with hover effects
- Detailed specifications (fuel type, transmission, seating)
- Dual pricing for rental and purchase
- Interactive buttons for booking/inquiries

### Contact System
- Professional contact form with validation
- Business hours and location information
- Multiple contact methods (phone, email, address)
- Service type selection for targeted inquiries

### Mobile Optimization
- Hamburger menu for mobile navigation
- Responsive grid layouts
- Touch-optimized button sizes
- Optimized images and loading

## Customization

### Adding New Cars
1. Add car images to the `public/images/` directory
2. Update the car listings in `index.html` with new vehicle information
3. Ensure consistent pricing format in KES

### Styling Changes
- Modify CSS variables in `:root` for color scheme changes
- Adjust breakpoints in media queries for responsive behavior
- Update font selections in the CSS import statements

### Functionality Enhancements
- Extend form validation in `main.js`
- Add new sections by following the existing HTML structure
- Implement backend integration for form submissions

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## License

This project is created for educational and business purposes. All images used should be replaced with properly licensed content for commercial use.

## Support

For technical support or customization requests, please contact the development team.

---

**Built with ❤️ for the Kenyan automotive industry**
