# St. Teresa of Avila Academy Website - QUICK START GUIDE

## ⚡ Start Here (3 Simple Steps)

### Step 1: Open Terminal
- **Windows**: Press `Win + R`, type `cmd` or `powershell`
- **Mac**: Open Applications → Utilities → Terminal
- **Linux**: Open your terminal

### Step 2: Go to Project Folder
```bash
cd "E:\St. Teresa of Avila Academy"
```

### Step 3: Run This Command
```bash
npm run dev
```

**That's it!** Your website will be running at: `http://localhost:5173/`

---

## 📍 URL Guide
- **Home**: `http://localhost:5173/`
- **About**: `http://localhost:5173/about`
- **Academics**: `http://localhost:5173/academics`
- **Faculty**: `http://localhost:5173/faculty`
- **Admissions**: `http://localhost:5173/admissions`
- **Contact**: `http://localhost:5173/contact`

---

## 🎨 Pages Overview

### Home Page
- Welcome hero section
- Mission & Vision statements
- Why Choose STAA features
- Call to action

### About Page
- School history
- Core values
- Facilities list
- Accreditations

### Academics Page
- Academic levels (Preschool, Elementary, Junior High)
- Core subjects
- Extracurricular activities
- Special programs

### Faculty Page
- Faculty directory (8 members shown as example)
- Professional development
- Teaching philosophy

### Admissions Page
- Admissions timeline
- Requirements checklist
- Open admission levels
- Financial information
- Contact details

### Contact Page
- Contact form
- Contact information
- Office hours
- Map placeholder

---

## 🛠️ Common Tasks

### Edit Content
1. Open the `src/` folder
2. Navigate to the page you want to edit:
   - `src/pages/Home.tsx`
   - `src/pages/About.tsx`
   - etc.
3. Edit the text directly
4. Save the file (Ctrl+S)
5. Browser will automatically refresh

### Change Colors
1. Open `tailwind.config.js`
2. Find the `colors:` section
3. Change the hex values:
   - Green colors: `#22A447`, `#3CB46A`, `#1B7E3A`
   - White: `#FFFFFF`
4. Save - changes appear instantly!

### Add New Faculty Member
1. Open `src/pages/Faculty.tsx`
2. Find the `facultyMembers` array (near line 7)
3. Add a new object:
   ```typescript
   {
     name: 'Full Name',
     position: 'Job Title',
     qualification: 'Degree Details',
     experience: '5 years',
   }
   ```
4. Save and refresh

### Stop the Server
In terminal: Press `Ctrl + C`

---

## 📱 Colors Used

| Name | Hex Code | Usage |
|------|----------|-------|
| Main Green | #22A447 | Navbar, buttons, accents |
| Light Green | #3CB46A | Hover effects, gradients |
| Dark Green | #1B7E3A | Text, headings |
| White | #FFFFFF | Background, text |

---

## 🚀 Deploy Your Site

### After Making Changes:

1. Build for production:
   ```bash
   npm run build
   ```

2. Upload `dist/` folder to your hosting (Netlify, Vercel, GitHub Pages, etc.)

---

## ⚠️ Quick Fixes

**Website not loading?**
- Make sure `npm run dev` is running
- Check if URL is `http://localhost:5173/`
- Hard refresh: `Ctrl + Shift + Delete` (Windows) or `Cmd + Shift + Delete` (Mac)

**Changes not showing?**
- Check if file is saved (should show checkmark next to filename)
- Look at browser console for errors (F12 → Console tab)

**Error "npm not found"?**
- Install Node.js from [nodejs.org](https://nodejs.org/)
- Restart terminal after installation

---

## 📁 File Structure (What You'll Edit)

```
St. Teresa of Avila Academy/
├── src/
│   ├── pages/              ← EDIT THESE FOR CONTENT
│   │   ├── Home.tsx
│   │   ├── About.tsx
│   │   ├── Academics.tsx
│   │   ├── Faculty.tsx
│   │   ├── Admissions.tsx
│   │   └── Contact.tsx
│   ├── components/         ← EDIT FOR NAVBAR/FOOTER
│   │   ├── Navbar.tsx
│   │   └── Footer.tsx
│   ├── App.tsx             ← ROUTING
│   └── index.css           ← GLOBAL STYLES
├── tailwind.config.js      ← COLORS
├── package.json            ← DEPENDENCIES
└── README.md               ← FULL DOCUMENTATION
```

---

## 🔗 Helpful Links

- [Full README](./README.md) - Complete documentation
- [React Docs](https://react.dev) - Learn React
- [TailwindCSS](https://tailwindcss.com) - CSS classes

---

## 💾 First Time Setup Only

This is a one-time setup (takes ~2 minutes):

```bash
cd "E:\St. Teresa of Avila Academy"
npm install
npm run dev
```

After this, just use `npm run dev` to start the website.

---

**Happy coding! 🎉**
