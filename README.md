This application presents a personal CV and cover letter across multiple pages using React Router.

The project demonstrates component composition, structured data mapping, and separation of concerns between data and presentation components.

Features

Multi-page navigation using React Router

Dedicated pages for:

Home

Cover Letter

Curriculum Vitae

Structured CV layout

Data-driven rendering using mapped datasets

Modular and reusable components

Routing

Routing is handled using react-router-dom.

/ renders the Home page

/cover-letter renders the Cover Letter

/c_v renders the Curriculum Vitae

Data Structure Pattern

The application separates data from presentation:

Data files export structured arrays or objects.

Presentation components receive data via props.

Components map over datasets to render structured CV sections.

Example:

<Projects deets={projects} />
<Tools tools_p={tools} />
<Education edu={education} />
<Experience exper={experience} />

This approach improves:

Maintainability

Scalability

Readability

Reusability

Installation

Clone the repository:

git clone https://github.com/yourusername/cv-portfolio-app.git

Install dependencies:

npm install

Start the development server:

npm run dev

Technologies Used

React

Vite

React Router DOM

JavaScript (ES6+)

CSS

Purpose

This project demonstrates:

Component-based architecture

Data-driven rendering using props

Separation of data and UI layers

Structured multi-page navigation

Clean modular organization
