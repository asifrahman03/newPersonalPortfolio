---
name: Add Resume Section
overview: Add a new dedicated Resume section to the portfolio with an embedded PDF preview and a download button, plus a "Resume" link in the navbar.
todos:
  - id: add-resume-pdf
    content: Instruct user to place resume.pdf in public/ folder
    status: pending
  - id: create-resume-css
    content: Create src/components/Resume.css with styles matching the site theme
    status: pending
  - id: create-resume-js
    content: Create src/components/Resume.js with iframe preview and download button
    status: pending
  - id: update-app-js
    content: Import and render Resume component in App.js between About and Work
    status: pending
  - id: update-navbar
    content: Add Resume link to navbar.js between About and Work
    status: pending
isProject: false
---

# Add Resume Preview and Download Section

## Approach

Create a new `Resume` component placed between the **About** and **Work** sections. It will display an embedded PDF preview using an `<iframe>` (works natively in all modern browsers, no extra dependencies needed) alongside a prominent download button. A "Resume" link will also be added to the navbar.

## File Changes

### 1. Add resume PDF to `public/`

You will need to place your resume PDF at `public/resume.pdf`. (I'll reference this path in the code -- let me know if you want a different filename.)

### 2. Create `[src/components/Resume.js](src/components/Resume.js)` (new file)

- A `<section id="resume">` with a section title ("Resume") using the same `.section-title` pattern as About/Work/Projects
- An `<iframe>` embedding the PDF from `/resume.pdf` for inline preview, sized to roughly fill the viewport width (max ~800px) and ~1000px tall
- A styled download button (`<a href="/resume.pdf" download>`) below the preview
- Consistent dark background, radial gradient overlay, and glassmorphism card wrapping the preview -- matching the existing site theme

### 3. Create `[src/components/Resume.css](src/components/Resume.css)` (new file)

Styles matching the site's design system:

- Dark gradient background (`#1a1a1a` to `#2d2d2d`) with radial gradient overlay
- Glassmorphism card wrapping the iframe (`rgba(255,255,255,0.05)` background, `backdrop-filter: blur(10px)`, rounded corners)
- Teal accent (`#77C3B7`) for the download button matching the `.cta-button` style
- Responsive breakpoints at 768px and 480px to scale the iframe down on smaller screens

### 4. Update `[src/App.js](src/App.js)`

Import `Resume` and render it between `<About />` and `<Work />`:

```jsx
<About />
<Resume />
<Work />
```

### 5. Update `[src/components/navbar.js](src/components/navbar.js)`

Add a "Resume" nav item between "About" and "Work":

```jsx
<li className="nav-item">
    <a href="#resume">Resume</a>
</li>
```

## Visual Layout (Resume Section)

```
+------------------------------------------+
|              Resume                       |
|           ___________                     |
|                                           |
|  +------------------------------------+   |
|  |                                    |   |
|  |     Embedded PDF Preview           |   |
|  |     (iframe, ~800px x 1000px)      |   |
|  |                                    |   |
|  +------------------------------------+   |
|                                           |
|        [ Download Resume ]                |
|                                           |
+------------------------------------------+
```

## No New Dependencies

The `<iframe>` approach uses the browser's built-in PDF viewer -- no extra npm packages needed. This keeps the project lightweight and consistent with its current zero-dependency approach.