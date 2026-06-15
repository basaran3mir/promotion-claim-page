# Promotion Claim Page

A professional landing page built with HTML, CSS, and JavaScript for managing promotional offers and membership claims. This project provides a responsive interface for users to claim promotional codes by entering their IMEI numbers.

## Key Features

- **Responsive Design**: Fully responsive layout that works seamlessly on desktop, tablet, and mobile devices
- **Promotional Banner**: Eye-catching hero section with branding and call-to-action
- **IMEI Input Form**: Secure form for capturing and validating IMEI numbers
- **Code Generation**: Backend-ready system for generating promotional codes
- **Expandable Details**: Interactive accordion-style promotion details section
- **Professional Styling**: Modern UI with Google Fonts integration
- **Cross-browser Support**: Compatible with all modern browsers
- **Mobile Optimized**: Touch-friendly interface with proper viewport configuration

## Getting Started

Follow these instructions to set up and run the project on your local machine.

### Prerequisites

- **Web Browser**: Any modern web browser (Chrome, Firefox, Safari, Edge)
- **Text Editor** (optional): VS Code, Sublime Text, or any code editor for modifications
- **HTTP Server** (optional): For local development with proper CORS handling

### Install

1. **Clone or Download the Repository**
   ```bash
   git clone https://github.com/basaran3mir/promotion-claim-page.git
   cd promotion-claim-page
   ```

2. **No Dependencies Required**
   This is a static project with no npm packages or build steps needed.

3. **Optional: Start a Local Server**
   ```bash
   # Using Python 3
   python -m http.server 8000

   # Using Node.js (if installed)
   npx http-server

   # Or use VS Code Live Server extension
   ```

4. **Open in Browser**
   - Direct file access: Open `index.html` directly in your browser
   - Local server: Navigate to `http://localhost:8000`

## Usage

### User Flow

1. **View Promotion**: Users see the promotional banner and offer details
2. **Enter IMEI**: Users click "START NOW" and scroll to the form
3. **Submit IMEI**: Enter a valid IMEI number (15 digits)
4. **Get Code**: Click "GET YOUR CODE" to submit the form
5. **View Details**: Expand promotion details by clicking on section headers

### Form Validation

- IMEI input accepts only numeric characters
- Maximum length is automatically limited to 15 digits
- Form submission triggers code generation endpoint

### Expandable Sections

Click on any "PROMOTION DETAILS" header to expand/collapse additional information with smooth animation.

## Project Structure

```
promotion-claim-page/
├── index.html              # Main HTML file with page structure
├── README.md              # Project documentation
├── LICENSE                # License file
└── static/
    ├── css/
    │   └── style.css      # Styling and responsive design
    ├── js/
    │   └── script.js      # Interactive features and form handling
    └── images/
        └── logo.jpg       # Brand logo and promotional images
```

## Configuration

### Customization Options

**Update Form Endpoint** (in `index.html`):
```html
<form id="promoForm" action="YOUR_BACKEND_URL" method="post">
```

**Modify Branding** (in `static/css/style.css`):
- Change color scheme in CSS variables
- Update typography in font declarations
- Adjust spacing and layout values

**Update Content** (in `index.html`):
- Modify promotion message in `.promotion-summary` section
- Update details in `.info-section` items
- Change button text and links

### Environment Variables

If using a backend server, configure:
- API endpoint URL
- Authentication tokens
- CORS settings

## Development

### Local Development Setup

1. **Open project in VS Code**
   ```bash
   code promotion-claim-page
   ```

2. **Install Live Server Extension** (optional)
   - Open Extensions (Ctrl+Shift+X)
   - Search for "Live Server"
   - Click Install

3. **Start Development Server**
   - Right-click `index.html`
   - Select "Open with Live Server"

### Making Changes

- **HTML Structure**: Edit `index.html` to modify page layout
- **Styling**: Update `static/css/style.css` for visual changes
- **Functionality**: Modify `static/js/script.js` for interactive features

### Testing

- Test on multiple browsers (Chrome, Firefox, Safari, Edge)
- Verify responsive design using browser DevTools (F12)
- Test form submission with valid/invalid IMEI numbers
- Verify expandable sections animation on all devices

### Code Style

- Use semantic HTML elements
- Follow CSS naming conventions (BEM or similar)
- Write clear, commented JavaScript code
- Maintain consistent indentation (2 or 4 spaces)

## Contributing

We welcome contributions to improve this project!

### How to Contribute

1. **Fork the Repository**
   ```bash
   git clone https://github.com/yourusername/promotion-claim-page.git
   ```

2. **Create a Feature Branch**
   ```bash
   git checkout -b feature/your-feature-name
   ```

3. **Make Your Changes**
   - Keep commits focused and descriptive
   - Follow the project's code style
   - Test your changes thoroughly

4. **Commit Your Changes**
   ```bash
   git commit -m "Add: brief description of your changes"
   ```

5. **Push to Your Fork**
   ```bash
   git push origin feature/your-feature-name
   ```

6. **Submit a Pull Request**
   - Provide clear description of changes
   - Reference any related issues
   - Include before/after screenshots if UI changes

### Guidelines

- Write clear commit messages
- Test across different browsers and devices
- Update documentation if needed
- Follow existing code patterns
- Be respectful and constructive in feedback

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

You are free to use, modify, and distribute this project for personal and commercial purposes.

## Contact

For questions, suggestions, or support, please reach out:

- **GitHub Issues**: [Open an issue](https://github.com/basaran3mir/promotion-claim-page/issues)
- **Discord**: [Join our community](https://discord.gg/yourserver)