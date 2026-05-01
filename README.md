# St. Teresa of Avila Academy - School Website

A modern, responsive school website built with React, TypeScript, and TailwindCSS featuring a green and white theme.

## 📋 Features

- **Home Page**: Hero section, mission/vision, and key features
- **About Page**: School history, core values, facilities, and accreditations
- **Academics Page**: Academic levels, subjects, extracurricular activities, and special programs
- **Faculty Page**: Faculty directory, professional development, and teaching philosophy
- **Admissions Page**: Admissions timeline, requirements, financial information
- **Contact Page**: Contact information and inquiry form
- **Responsive Design**: Fully mobile-friendly and accessible
- **Modern UI**: Green and white color scheme with smooth animations

## 🚀 Quick Start

### Prerequisites

Before you begin, make sure you have the following installed:
- **Node.js** (version 16 or higher) - [Download](https://nodejs.org/)
- **npm** (comes with Node.js)

To check if you have them installed, run:
```bash
node --version
npm --version
```

### Installation Steps (Step by Step)

#### Step 1: Open Terminal/Command Prompt
- **Windows**: Open PowerShell or Command Prompt
- **Mac**: Open Terminal
- **Linux**: Open your terminal application

#### Step 2: Navigate to Project Folder
```bash
cd "path/to/St. Teresa of Avila Academy"
```
Replace `path/to/` with the actual path where your project is located.

#### Step 3: Install All Dependencies
```bash
npm install
```
This command downloads and installs all required packages. It may take a few minutes.

#### Step 4: Start Development Server
```bash
npm run dev
```

#### Step 5: View Your Website
1. Look at the terminal output - you'll see a URL like `http://localhost:5173`
2. Copy the URL
3. Open your web browser (Chrome, Firefox, Safari, Edge, etc.)
4. Paste the URL in the address bar and press Enter
5. The website will now be running locally!

### Live Editing
- Any changes you make to files in the `src/` folder will automatically update in your browser
- No need to restart or refresh manually (with hot reload enabled)

## 📝 Project Structure

```
src/
├── components/          # Reusable React components
│   ├── Navbar.tsx      # Navigation bar with links
│   └── Footer.tsx      # Footer component
├── pages/              # Page components (one per page)
│   ├── Home.tsx        # Homepage
│   ├── About.tsx       # About us page
│   ├── Academics.tsx   # Academics page
│   ├── Faculty.tsx     # Faculty/Staff page
│   ├── Admissions.tsx  # Admissions page
│   └── Contact.tsx     # Contact page
├── App.tsx             # Main app with routing
├── main.tsx            # Entry point
└── index.css           # Global styles (TailwindCSS)
```

## 🎨 Customization Guide

### Changing Colors

The green and white theme colors are defined in `tailwind.config.js`. To modify them:

1. Open `tailwind.config.js` in VS Code
2. Find the colors section (look for 'staa-green', etc.)
3. Update the hex color codes:
   ```javascript
   colors: {
     'staa-green': '#22A447',        // Main green (currently light green)
     'staa-light-green': '#3CB46A',  // Lighter shade
     'staa-dark-green': '#1B7E3A',   // Darker shade
     'staa-white': '#FFFFFF',        // White
   }
   ```
4. Save the file - changes will reflect immediately

### Updating Text Content

1. **School Name/Info**: Edit the text in page files under `src/pages/`
2. **Contact Details**: 
   - Footer: `src/components/Footer.tsx`
   - Contact Page: `src/pages/Contact.tsx`
3. **Faculty Members**: Edit the array in `src/pages/Faculty.tsx` near the top
4. **Courses/Subjects**: Edit arrays in `src/pages/Academics.tsx`

### Adding Your Own Images

1. Place images in the `public/` folder
2. Reference them in components like this:
   ```tsx
   <img src="/image-name.jpg" alt="Description" />
   ```

### Adding New Navigation Links

1. Open `src/components/Navbar.tsx`
2. Add a new `<Link>` in both desktop and mobile menu sections:
   ```tsx
   <Link to="/newpage" className="...">New Page</Link>
   ```
3. Add the page route to `src/App.tsx`

## 🔧 Available Commands

### Development (with live reload)
```bash
npm run dev
```
Runs the development server. Changes appear instantly in the browser.

### Build for Production
```bash
npm run build
```
Creates an optimized production build in the `dist/` folder. Use this before deploying.

### Preview Production Build Locally
```bash
npm run preview
```
Lets you see how the production build looks locally before uploading to server.

### Check for Code Issues
```bash
npm run lint
```
Checks code for errors and style issues.

## 📦 What's Installed

- **React 18**: Modern UI framework
- **TypeScript**: Adds type safety to JavaScript
- **React Router DOM**: Handles page navigation
- **TailwindCSS**: Modern CSS utility framework
- **Lucide React**: Beautiful icons

## 🌐 Deploying Your Website

### Option 1: Netlify (Easiest)
1. Go to [netlify.com](https://netlify.com)
2. Sign up with GitHub or email
3. Click "New site from Git"
4. Connect your GitHub repository
5. Netlify automatically builds and deploys!

### Option 2: Vercel
1. Go to [vercel.com](https://vercel.com)
2. Sign up and click "New Project"
3. Import your GitHub repository
4. Vercel handles the rest automatically

### Option 3: Traditional Web Hosting
1. Run `npm run build` to create the `dist/` folder
2. Upload the `dist` folder to your hosting via FTP or cPanel
3. Set the root directory to the `dist` folder

### Option 4: GitHub Pages
1. Push your project to GitHub
2. Enable GitHub Pages in repository settings
3. Select the branch to deploy from

## 🐛 Troubleshooting

### Problem: "Port 5173 is already in use"
- Vite will automatically try the next port (5174, 5175, etc.)
- Check your terminal for the actual URL

### Problem: "npm: command not found"
- Node.js may not be installed
- Download and install from [nodejs.org](https://nodejs.org/)
- Restart your terminal after installation

### Problem: "Module not found" error
- Run `npm install` again
- Delete `node_modules` folder
- Delete `package-lock.json`
- Run `npm install` again

### Problem: Changes not showing in browser
- Make sure you're editing files in the `src/` folder
- Verify the development server is running
- Hard refresh browser: `Ctrl+Shift+Del` (Windows) or `Cmd+Shift+Del` (Mac)

### Problem: Build fails with CSS errors
- Make sure `tailwind.config.js` syntax is correct
- Check for missing semicolons or brackets
- Run `npm run build` to see detailed error messages

## 📚 Learning Resources

- [React Documentation](https://react.dev) - Learn React
- [TypeScript Handbook](https://www.typescriptlang.org/docs/) - TypeScript guide
- [TailwindCSS Documentation](https://tailwindcss.com/docs) - CSS classes reference
- [Vite Documentation](https://vitejs.dev/guide/) - Vite guide

## 💡 Quick Tips

1. **Keyboard Shortcuts in VS Code**:
   - Format code: `Shift + Alt + F`
   - Find & replace: `Ctrl + H`
   - Open terminal: `Ctrl + J`

2. **Development Tips**:
   - Use Ctrl+Shift+I to inspect elements (browser developer tools)
   - Check Console tab for error messages
   - Use Components tab to explore React component hierarchy

3. **Performance**:
   - Compress images before adding to site
   - Use TailwindCSS classes instead of custom CSS when possible
   - Minimize external scripts

## 📞 Need Help?

1. Check the Troubleshooting section above
2. Review the official documentation links
3. Check your terminal for error messages
4. Search for your error message + "React" or "Vite" online

---

**Enjoy building your school website! 🎉**
