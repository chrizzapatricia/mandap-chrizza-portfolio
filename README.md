# JSON-Driven Personal Portfolio Website

**Author:** Chrizza Patricia E. Mandap  
**Section:** AIBJ1  
**Course:** IT 110 – Final Project

## Description

A personal portfolio website that presents my profile, skills, education, projects, and contact links. All portfolio content is stored in `data/portfolio.json`. JavaScript loads the file with `fetch()`, parses it with `response.json()`, and builds every section in the DOM, so adding a new project, skill, social link, or education record only requires editing the JSON file.

## Technologies

- HTML5 (semantic elements: header, nav, main, section, article, footer)
- CSS3 (Flexbox, CSS Grid, media query, CSS variables)
- Vanilla JavaScript (fetch, DOM manipulation, try/catch)
- JSON (static data file)
- GitHub and GitHub Pages

## Features

- Content loaded from `data/portfolio.json` and rendered dynamically
- Loading message while data loads and a visible error message if loading fails
- Responsive layout for desktop, tablet, and mobile
- **Mobile menu:** a toggle button opens and closes the navigation on small screens
- **Dark/light mode:** a theme switch that remembers your choice with localStorage
- **Project filter:** filter buttons generated from the technologies in the JSON
- **Back-to-top button:** appears after scrolling down and returns to the top
- **Project search:** type a keyword to search project titles, descriptions, and technologies (works together with the filter)
- **Active navigation:** the menu link of the section currently on screen is highlighted
- Cards that lift on hover and sections that fade in while scrolling (turned off for users who prefer reduced motion)

## Folder Structure

```
Mandap_Chrizza_AIBJ1/
├── index.html
├── README.md
├── data/portfolio.json
├── css/style.css
├── js/script.js
└── images/ (profile.jpg, project1.jpg, project2.jpg, project3.jpg)
```

## Links

- **Repository:** https://github.com/chrizzapatricia/mandap-chrizza-portfolio
- **Live Site:** https://chrizzapatricia.github.io/mandap-chrizza-portfolio/

## Acknowledgements
The projects featured in this portfolio were team efforts:
- **Student Management System:** developed with my groupmates (team of four).
- **QR Code-Based Parking Management System:** developed with my partner (team of two).
- **CSU-TBI Track:** capstone research developed with my co-researcher for the CSU Technology Business Incubator.
