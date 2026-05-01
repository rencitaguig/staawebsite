# CUSTOMIZATION GUIDE - St. Teresa of Avila Academy Website

This guide explains how to customize the website for your specific needs.

---

## 1️⃣ CHANGE SCHOOL NAME

### In Browser Title & Navbar
1. Open `public/index.html`
2. Find `<title>` tag (around line 7)
3. Change: `<title>STAA - St. Teresa of Avila Academy</title>`

### In Navbar Logo
1. Open `src/components/Navbar.tsx`
2. Find line with: `<span>St. Teresa of Avila Academy</span>`
3. Replace with your school name

### In Pages Content
- Edit directly in each page file under `src/pages/`

---

## 2️⃣ UPDATE CONTACT INFORMATION

### Phone, Email, Address

1. **Footer** - `src/components/Footer.tsx` (Line ~30-50):
   ```tsx
   <span>(123) 456-7890</span>  ← Change phone
   <span>info@staa.edu</span>    ← Change email
   <span>123 Academy Street...</span>  ← Change address
   ```

2. **Contact Page** - `src/pages/Contact.tsx` (Line ~30-50):
   ```tsx
   <span>Main: (123) 456-7890</span>
   <span>Admissions: (123) 456-7891</span>
   <span>info@staa.edu</span>
   <span>admissions@staa.edu</span>
   ```

3. **Admissions Page** - `src/pages/Admissions.tsx` (bottom section):
   ```tsx
   <span>admissions@staa.edu</span>
   <span>(123) 456-7890</span>
   ```

---

## 3️⃣ CHANGE COLORS TO YOUR SCHOOL'S THEME

### Primary Colors

Open `tailwind.config.js` and modify:

```javascript
colors: {
  'staa-green': '#22A447',        // Main color (change this first)
  'staa-light-green': '#3CB46A',  // Lighter shade
  'staa-dark-green': '#1B7E3A',   // Darker shade
  'staa-white': '#FFFFFF',        // Keeps white
}
```

**How to find your color code:**
1. Open a color picker online: [color-picker.online](https://www.color-picker.online/)
2. Upload your school logo or select your color
3. Copy the HEX code (looks like `#123456`)
4. Paste into the config file

**Example - Change to Blue Theme:**
```javascript
colors: {
  'staa-green': '#1E40AF',        // Dark blue
  'staa-light-green': '#3B82F6',  // Light blue
  'staa-dark-green': '#0C3C93',   // Very dark blue
  'staa-white': '#FFFFFF',        // Keep white
}
```

**Where Colors Are Used:**
- Navbar background & text
- Buttons
- Headings
- Icons
- Hover effects

---

## 4️⃣ UPDATE FACULTY MEMBERS

### Add/Edit Faculty

Open `src/pages/Faculty.tsx` and find the `facultyMembers` array (around line 5):

```typescript
const facultyMembers = [
  {
    name: 'Dr. Maria Santos',
    position: 'School Principal',
    qualification: 'Ed.D. in Educational Management',
    experience: '15 years',
  },
  // Add more below...
];
```

**To add a new member:**
```typescript
{
  name: 'Your Name',
  position: 'Your Job Title',
  qualification: 'Your Degree',
  experience: '5 years',
}
```

**Tip:** Keep the same format for each entry.

---

## 5️⃣ UPDATE ACADEMIC INFORMATION

### Edit Subjects List

Open `src/pages/Academics.tsx` and find subjects (around line 100):

```typescript
'English Language Arts',
'Mathematics',
'Science',
// Add or remove subjects here
```

### Edit Academic Levels

Find the section about Preschool, Elementary, and Junior High (around line 25):

```tsx
<h3 className="text-xl font-bold...">Elementary</h3>
<p className="text-gray-600 mb-4">
  <span className="font-semibold">Grades:</span> 1-6  ← Edit here
</p>
```

### Edit Extracurricular Activities

Find sports, arts, clubs sections (around line 140) and add/remove items:

```typescript
<li>• Basketball</li>
<li>• Volleyball</li>
// Add or remove activities
```

---

## 6️⃣ UPDATE ADMISSIONS TIMELINE

Open `src/pages/Admissions.tsx` and find timeline (around line 20):

```typescript
{
  month: 'November - December',
  event: 'Admissions open for the next school year'
}
// Edit months and events
```

Change the months and events to match your school's schedule.

---

## 7️⃣ ADD/REMOVE PAGES

### Create a New Page

1. Create new file: `src/pages/YourPageName.tsx`
2. Copy this template:

```tsx
export default function YourPageName() {
  return (
    <div className="min-h-screen">
      <section className="bg-staa-green text-white py-16">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl font-bold">Your Page Title</h1>
        </div>
      </section>

      <section className="py-16">
        <div className="container mx-auto px-4">
          {/* Your content here */}
        </div>
      </section>
    </div>
  );
}
```

### Add Navigation Link

Open `src/components/Navbar.tsx` and add:

```tsx
<Link to="/yourpage">Your Page Name</Link>
```

Add in BOTH desktop menu (line ~20) and mobile menu (line ~30).

### Add Route

Open `src/App.tsx` and add:

```tsx
import YourPageName from './pages/YourPageName';

// Inside Routes:
<Route path="/yourpage" element={<YourPageName />} />
```

---

## 8️⃣ ADD IMAGES

### Add Logo or Images

1. Place image in `public/` folder
2. Reference in your page:

```tsx
<img 
  src="/your-image.png" 
  alt="Description of image"
  className="w-full h-auto"
/>
```

**Image folder structure:**
```
public/
├── logo.png
├── school-photo.jpg
├── staff-photo.jpg
└── ...other images
```

---

## 9️⃣ CUSTOMIZE MISSION & VISION

Open `src/pages/Home.tsx` (around line 22):

```tsx
<h2 className="text-3xl font-bold text-staa-green mb-4">Our Mission</h2>
<p className="text-gray-700 leading-relaxed">
  Replace this text with your actual mission statement
</p>
```

Same for Vision section below.

---

## 🔟 CHANGE FOOTER CONTENT

Open `src/components/Footer.tsx`:

### Footer Sections

**About Section (Line ~10):**
```tsx
<h3 className="text-xl font-bold mb-4">School Name</h3>
<p className="text-gray-200">Your description here</p>
```

**Quick Links (Line ~30):**
```tsx
<li><a href="/link">Link Text</a></li>
// Add or remove links
```

**Copyright (Line ~50):**
```tsx
<p>&copy; {currentYear} Your School Name. All rights reserved.</p>
```

---

## 🎨 STYLING TIPS

### Modify Text Size
Replace `text-4xl` with:
- `text-2xl` - smaller
- `text-3xl` - medium
- `text-4xl` - large
- `text-5xl` - extra large

### Modify Spacing (Padding/Margin)
- `p-4` - padding (4 units)
- `py-16` - padding top/bottom
- `mb-6` - margin bottom
- `gap-8` - space between items

### Modify Colors
- `bg-staa-green` - background color
- `text-staa-green` - text color
- `border-staa-green` - border color
- `hover:bg-staa-dark-green` - hover effect

---

## 🔧 COMMON CHANGES CHECKLIST

- [ ] Update school name in navbar and pages
- [ ] Change contact information (phone, email, address)
- [ ] Update colors to match school branding
- [ ] Replace faculty members with actual staff
- [ ] Update academic levels and subjects
- [ ] Change admissions timeline to your dates
- [ ] Update mission and vision statements
- [ ] Add school logo to public folder
- [ ] Test all pages and links

---

## ❓ TROUBLESHOOTING EDITS

### Problem: Changes don't appear
- Make sure file is saved (look for dot after filename in editor)
- Check browser is showing `http://localhost:5173/`
- Hard refresh: `Ctrl+Shift+Del` (Windows) or `Cmd+Shift+Del` (Mac)

### Problem: Page shows error
- Check browser console for error message (F12)
- Make sure you didn't break JSX syntax (missing closing tags, brackets, etc.)
- Revert the file and try again

### Problem: Styling looks broken
- Make sure you're using correct TailwindCSS class names
- Common classes: `p-6`, `mb-4`, `text-2xl`, `bg-white`, `rounded-lg`
- Check tailwind.config.js for correct color names

---

## 📚 USEFUL REFERENCES

**Tailwind Classes Cheat Sheet:**
- Padding: `p-2`, `p-4`, `p-6`, `p-8`
- Margin: `m-2`, `m-4`, `m-6`
- Text size: `text-sm`, `text-base`, `text-lg`, `text-xl`, `text-2xl`
- Colors: `bg-white`, `text-staa-green`, `border-staa-light-green`
- Rounded: `rounded-lg`, `rounded-full`
- Shadow: `shadow-lg`, `hover:shadow-xl`

---

## 💡 NEED MORE HELP?

1. Check the full [README.md](./README.md)
2. Check [QUICK_START.md](./QUICK_START.md)
3. Review the file structure in VS Code
4. Look at existing pages for examples

---

**Happy customizing! 🎉**
