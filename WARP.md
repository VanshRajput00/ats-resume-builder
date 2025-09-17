# WARP.md

This file provides guidance to WARP (warp.dev) when working with code in this repository.

## Project Overview

This is a **Resume Builder with ATS Checker** - a modern, client-side web application that helps users create professional resumes and analyze their ATS (Applicant Tracking System) compatibility. The application is built with vanilla JavaScript, HTML, and CSS, with no backend dependencies.

## Essential Development Commands

### Start Development Server
```bash
npm run dev
```
Launches the application on http://localhost:3000 with live reloading and watches the `src` directory for changes.

### Build for Production
```bash
npm run build
```
Copies source files and index.html to a `dist` directory for deployment.

### Start Server (without watching)
```bash
npm start
```
Launches the application on http://localhost:3000 without file watching.

### Clean Build Directory
```bash
npm run clean
```
Removes the `dist` directory.

### Install Dependencies
```bash
npm install
```
Required libraries: `jspdf`, `html2canvas` for PDF generation, and `live-server` for development.

## Architecture Overview

### Single-Page Application Structure
The application is structured as a single-page app with three main tabs managed by a central `ResumeBuilder` class:
- **Builder Tab**: Interactive form for resume data entry
- **ATS Checker Tab**: Analysis engine for resume optimization
- **Preview Tab**: Full resume preview with export capabilities

### Core Application Class: `ResumeBuilder`
Located in `src/index.js`, this class manages all application state and functionality:

**Data Model (`this.resumeData`)**:
```javascript
{
    personal: { fullName, email, phone, location, linkedin },
    summary: string,
    experience: [{ id, title, company, startDate, endDate, description }],
    education: [{ id, degree, school, graduationDate, description }],
    skills: [string]
}
```

**Key Methods**:
- `bindEvents()`: Attaches all event listeners
- `addExperience()`, `addEducation()`: Dynamic form management
- `updatePreview()`: Real-time preview updates
- `performATSAnalysis()`: ATS scoring algorithm
- `downloadPDF()`: PDF generation using jsPDF + html2canvas
- `generateResumeHTML()`: Template rendering engine

### Dynamic Form Management
Experience and education sections are dynamically created with unique IDs. Each form element has data attributes that map to the data model, enabling real-time updates.

### ATS Analysis Engine
The `performATSAnalysis()` method implements a scoring algorithm that evaluates:
- Contact information completeness (20 points)
- Professional summary quality (15 points)
- Work experience depth (25 points)
- Education information (15 points)
- Skills quantity (20 points)
- Action verb usage (5 points)

Maximum score: 100 points with detailed feedback and improvement suggestions.

### PDF Generation Pipeline
1. Captures the full preview div using html2canvas
2. Converts to image data
3. Uses jsPDF to create multi-page PDF if content overflows
4. Automatically names file based on user's full name

## File Structure Details

```
resume-builder-ats/
├── src/
│   ├── index.js           # Main application class and logic
│   ├── styles/
│   │   └── main.css      # Complete styling (gradient design system)
│   ├── components/       # Empty - reserved for future modularization
│   └── utils/           # Empty - reserved for utility functions
├── templates/           # Empty - reserved for resume template variations
├── index.html          # Single HTML file with tab-based UI
├── package.json        # Dependencies and scripts
└── README.md          # User documentation
```

### Current Architecture Limitations
- **Monolithic JavaScript**: All functionality is in a single 650-line class
- **No State Persistence**: Resume data is lost on page refresh
- **Single Template**: Only one resume design available
- **No Testing**: Test command currently returns error

## Development Patterns

### Event-Driven Architecture
All user interactions trigger data model updates followed by preview regeneration:
```
User Input → Data Model Update → updatePreview() → DOM Regeneration
```

### CSS Design System
- **Color Palette**: Primary gradient `#667eea → #764ba2`
- **Typography**: Inter font family with weight variations
- **Layout**: CSS Grid for responsive two-column builder layout
- **Components**: Consistent form styling with 8px border-radius

### Dynamic DOM Manipulation
Form sections (experience, education) are created programmatically with:
- Template literal HTML generation
- Event listener binding on creation
- Remove functionality with array filtering and DOM regeneration

## Key Technical Considerations

### PDF Generation Challenges
- Uses html2canvas which may have rendering inconsistencies
- Multi-page handling splits content automatically
- Print styles are embedded inline for print functionality

### ATS Analysis Logic
The scoring algorithm uses keyword matching and content analysis but is rule-based, not AI-powered. Keywords checked include: 'managed', 'developed', 'created', 'improved', etc.

### Browser Compatibility
- Requires modern JavaScript (ES6+ classes, async/await)
- Depends on HTML5 features (canvas, local storage potential)
- CDN dependencies for FontAwesome, jsPDF, and html2canvas

## Future Development Areas

Based on the README roadmap and current architecture:
1. **Template System**: Multiple resume designs in `templates/` directory
2. **State Persistence**: localStorage or cloud save functionality  
3. **Component Modularization**: Break down monolithic class
4. **Testing Framework**: Implement unit tests for ATS analysis
5. **Advanced ATS Analysis**: AI-powered content suggestions
6. **Multi-language Support**: Internationalization framework

## Critical Development Notes

- **No Backend**: This is a client-side only application
- **Live Reload**: Development server watches `src/` directory only
- **Build Process**: Simple file copying, no bundling or transpilation
- **Dependencies**: Keep minimal - currently only 3 runtime dependencies
- **Performance**: All processing happens in browser - consider worker threads for large resumes

When making changes, always test the PDF generation functionality as it's the most complex feature with external dependencies.