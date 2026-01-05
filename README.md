# Community Message Board

A secure, accessible, and responsive message board application where visitors can post messages using a shared password. Built with accessibility (WCAG 2.2) and responsive design as core principles.

## Features

- **Secure Posting**: Messages require a shared password to post and delete
- **Fully Accessible**: WCAG 2.2 AA compliant with screen reader support, keyboard navigation, and proper ARIA labels
- **Responsive Design**: Mobile-first design that works on all screen sizes
- **Real-time Updates**: Auto-refreshes messages every 30 seconds
- **Clean UI**: Modern, intuitive interface with proper focus management
- **Client & Server Validation**: Input validation on both frontend and backend

## Accessibility Features

This application is built with accessibility as a core feature:

- ✅ Semantic HTML5 elements
- ✅ ARIA labels and live regions
- ✅ Keyboard navigation support
- ✅ Skip to main content link
- ✅ Proper heading hierarchy
- ✅ Focus management and visible focus indicators
- ✅ Color contrast ratios meeting WCAG 2.2 AA standards (4.5:1)
- ✅ Touch target sizes of 44x44px minimum
- ✅ Screen reader announcements for dynamic content
- ✅ Support for reduced motion preferences
- ✅ High contrast mode support
- ✅ Responsive text scaling

## Tech Stack

- **Backend**: Node.js with Express
- **Frontend**: Vanilla HTML, CSS, JavaScript (no framework dependencies)
- **Storage**: In-memory (messages stored in server memory)

## Prerequisites

- Node.js (version 14 or higher)
- npm or yarn

## Installation

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd test
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create environment configuration:
   ```bash
   cp .env.example .env
   ```

4. Edit `.env` and set your own password:
   ```
   PORT=3000
   SECRET_PASSWORD=your_secure_password_here
   ```

## Usage

### Start the Server

Development mode (with auto-restart):
```bash
npm run dev
```

Production mode:
```bash
npm start
```

The server will start on `http://localhost:3000` (or the port specified in your `.env` file).

### Using the Application

1. Open your browser and navigate to `http://localhost:3000`
2. Enter your message (max 500 characters)
3. Enter the shared password
4. Click "Post Message"
5. Your message will appear in the message list below

### Deleting Messages

1. Click the "Delete" button on any message
2. Confirm the deletion
3. Enter the shared password when prompted
4. The message will be removed

### Keyboard Shortcuts

- `Ctrl/Cmd + R`: Refresh messages (when not in an input field)
- `Tab`: Navigate between interactive elements
- `Enter`: Submit form or activate focused button

## Project Structure

```
test/
├── public/              # Frontend files
│   ├── index.html       # Main HTML file
│   ├── styles.css       # Responsive, accessible styles
│   └── script.js        # Client-side JavaScript
├── server.js            # Express server
├── package.json         # Dependencies and scripts
├── .env.example         # Environment variables template
├── .gitignore           # Git ignore rules
└── README.md            # This file
```

## Security Considerations

- The shared password is stored in the `.env` file (never commit this file!)
- Messages are validated on both client and server
- Input is sanitized to prevent XSS attacks
- Password is required for posting and deleting messages
- Rate limiting should be added for production use

## Deployment

For production deployment:

1. Set a strong `SECRET_PASSWORD` in your environment variables
2. Consider adding rate limiting middleware
3. Use a process manager like PM2
4. Set up HTTPS with a reverse proxy (nginx, Apache)
5. Consider using a database for persistent storage instead of in-memory storage

## Browser Support

- Chrome/Edge (latest 2 versions)
- Firefox (latest 2 versions)
- Safari (latest 2 versions)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Contributing

Contributions are welcome! Please ensure any changes maintain WCAG 2.2 AA compliance and responsive design principles.

## License

MIT

## Support

For issues or questions, please open an issue in the repository.
