# Aminur Rahman's Personal Website

A modern, dark-themed portfolio website for Aminur Rahman - Software Developer, featuring a single-page design with smooth animations and functional contact form.

## Features

- **Modern Dark Design**: Clean, minimalist black theme with glassmorphism effects
- **Single Page Layout**: All content seamlessly integrated into one scrolling page
- **Smooth Animations**: Fade-in effects, parallax scrolling, and micro-interactions
- **Responsive Design**: Fully optimized for mobile, tablet, and desktop devices
- **Contact Form**: Functional contact form with email notifications
- **Resume Integration**: Complete integration of work experience, skills, and education
- **Interactive Navigation**: Smooth scrolling with active state indicators
- **Mobile Menu**: Hamburger menu for mobile devices

## Technologies Used

- **HTML5**: Semantic markup
- **TailwindCSS**: Utility-first CSS framework
- **JavaScript**: Interactive features and animations
- **Node.js**: Backend server for email functionality
- **Express**: Web framework for the backend
- **Nodemailer**: Email sending functionality
- **Font Awesome**: Icon library

## File Structure

```
personal-website/
├── index.html          # Main HTML file
├── script.js           # JavaScript for interactivity
├── server.js           # Node.js backend server
├── package.json        # Node.js dependencies
├── .env               # Environment variables (email config)
└── README.md          # Project documentation
```

## Setup Instructions

### Prerequisites

- Node.js (version 14 or higher)
- npm or yarn package manager
- Gmail account with app password enabled

### Installation

1. **Clone or download the project files**

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Configure email settings:**
   
   Create a `.env` file with your Gmail credentials:
   ```env
   EMAIL_USER=your-email@gmail.com
   EMAIL_PASS=your-app-password
   PORT=3000
   ```

4. **Enable Gmail App Password:**
   - Go to your Google Account settings
   - Enable 2-Step Verification if not already enabled
   - Go to Security → App passwords
   - Generate a new app password for this application
   - Use the app password in the `EMAIL_PASS` field

5. **Start the server:**
   ```bash
   npm start
   ```
   
   For development with auto-restart:
   ```bash
   npm run dev
   ```

6. **Access the website:**
   Open your browser and navigate to `http://localhost:3000`

## Customization

### Personal Information

The website is pre-configured with Aminur's information. To update:

1. **Hero Section** (line 198-202):
   - Update the role description and introduction text

2. **Experience Section** (line 260-273):
   - Update work experience, companies, and descriptions

3. **Skills Section** (line 333-396):
   - Modify skill categories and individual skills

4. **Contact Section** (line 442):
   - Update email: `kanon754@gmail.com`
   - Update phone and location as needed

### Email Configuration

The contact form sends emails to `kanon754@gmail.com`. To change:

1. Update the recipient email in `server.js` (line 44):
   ```javascript
   to: 'your-email@example.com',
   ```

2. Update the contact information displayed on the website in `index.html`

### Styling

The website uses a dark theme with glassmorphism effects. To customize:

1. Modify CSS variables in the `<style>` section of `index.html`
2. Update TailwindCSS classes throughout the HTML
3. Adjust animation timings in `script.js`

## Features Breakdown

### Sections

1. **Hero**: Introduction with call-to-action buttons
2. **About**: Personal background and key attributes
3. **Experience**: Work history with timeline design
4. **Education**: Academic background and certifications
5. **Skills**: Categorized technical and soft skills
6. **Contact**: Functional contact form and social links

### Animations

- Fade-in animations on scroll
- Parallax effect on hero section
- Hover effects on cards
- Smooth scrolling navigation
- Floating animation on hero icon

### Contact Form Features

- Client-side validation
- Loading states
- Success/error messages
- Auto-reply to sender
- Email notification to owner

## Deployment

### Static Hosting (No Backend)

For static hosting without the contact form:
- Deploy `index.html`, `script.js` to any static host
- Remove the contact form or replace with a link to external contact method

### Full Application Hosting

For hosting with the contact form functionality:
- **Heroku**: Connect Git repository and deploy
- **Vercel**: Use serverless functions
- **DigitalOcean**: Deploy on a droplet
- **AWS EC2**: Deploy on a virtual server

Environment variables must be configured on the hosting platform.

## License

This project is open source and available under the [MIT License](LICENSE).

## Support

For any questions or issues, please reach out through the contact form on the website or directly at kanon754@gmail.com.

---

**Note**: The contact form requires proper Gmail configuration with app passwords to function correctly. Make sure to follow the setup instructions carefully.
