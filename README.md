# Resume Website - FONG Bunsong

A professional resume website built with Express.js and Handlebars template engine, showcasing academic background, professional experience, technical skills, and projects.

## Features

This project implements all required Handlebars features:

- Handlebars Render Context - Dynamic data rendering from server-side context
- View Partials - Reusable components (header, footer, skill-item)
- Custom Section Helper - Custom Handlebars helper for section layout
- Built-in Helpers - Implementation of `if`, `each`, `unless`, and custom helpers

## Technologies Used

- Node.js - Runtime environment
- Express.js - Web application framework
- Handlebars - Template engine
- CSS3 - Styling and responsive design

## Project Structure

The project contains the following main directories:

- `server.js` - Main application file with Express routes and data
- `helpers/` - Custom Handlebars helper functions
- `views/layouts/` - Main layout template
- `views/partials/` - Reusable view components (header, footer, skill-item)
- `views/` - Page templates (home, resume)
- `public/css/` - Stylesheets
- `public/images/` - Image assets

## Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd Bunsong_Resume
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to:
```
http://localhost:3000
```

## Available Routes

- `/` - Home page with overview
- `/resume` - Full resume page with detailed information

## Handlebars Implementation

### 1. Render Context
Data is passed from server to views through render context in server.js
```javascript
res.render('resume', {
    title: 'Professional Resume',
    ...resumeData,
    showProfile: true
});
```

### 2. View Partials
Reusable components included in layout:
```handlebars
{{> header}}
{{{body}}}
{{> footer}}
```

### 3. Custom Section Helper
Creates structured sections with IDs:
```handlebars
{{#section "Professional Experience"}}
    <!-- content -->
{{/section}}
```

### 4. Built-in Helpers

if/else - Conditional rendering:
```handlebars
{{#if (eq level 1)}}Beginner
{{else if (eq level 2)}}Intermediate
{{else}}Advanced
{{/if}}
```

each - Loop through arrays:
```handlebars
{{#each experience}}
    <div>{{title}} at {{company}}</div>
{{/each}}
```

unless - Negative conditional:
```handlebars
{{#unless projects.length}}
    <p>No projects available</p>
{{/unless}}
```

## Custom Helpers

- `section` - Creates structured section layouts
- `multiply` - Performs multiplication for progress bars
- `eq` - Equality comparison
- `proficiencyBar` - Generates language proficiency bars
- `join` - Joins array elements
- `lookup` - Array/object lookup

## Author

FONG Bunsong
- Email: 2023276fong@aupp.edu.kh
- LinkedIn: [bunsong-fong](https://www.linkedin.com/in/bunsong-fong-3bb74628a/)
- GitHub: [FongBunsong](https://github.com/FongBunsong)

## License

This project is created for educational purposes on Back-End Development Class at AUPP only. 
