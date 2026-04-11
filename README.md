# Todo Web App

A clean and accessible todo card built for the **HNG Stage 0 Frontend Task**. The project is implemented with plain `HTML`, `CSS`, and `JavaScript`, with no external frameworks or libraries.

## Overview

This project presents a modern task card interface that highlights a single todo item with:

- semantic HTML structure
- accessible controls and keyboard navigation
- dynamic time-remaining updates
- task status management
- action buttons for editing and deleting

The UI is designed to be simple, readable, and responsive across desktop and mobile screens.

## Features

- Accessible todo card with required `data-testid` attributes
- Task title, description, priority, due date, and time remaining
- Real completion toggle using `<input type="checkbox">`
- Dynamic status badge that switches between `In Progress` and `Done`
- Distinct status badge colors:
  `In Progress` uses a yellow tone, `Done` uses green
- Live due-time formatter such as:
  `Due in 2 days, 3 hours and 15 minutes`
- Tag list for task categorization
- `Edit` and `Delete` buttons with click alerts
- Responsive layout with visible focus states for keyboard users

## Technologies Used

- HTML
- CSS
- Vanilla JavaScript

## How It Works

- `index.html` contains the semantic markup for the todo card
- `style.css` handles layout, responsiveness, colors, and accessibility-focused visual states
- `index.js` powers:
  - due-time calculations
  - status updates from the checkbox
  - click events for the action buttons

## Getting Started

1. Clone the repository:

```bash
git clone https://github.com/Moluno-xiii/todo-web-app-hng-14-stage-0-fe
```

2. Move into the project folder:

```bash
cd todo-web-app-hng-14-stage-0-fe
```

3. Open `index.html` in your browser.

No installation or build step is required.

## Accessibility Notes

- Uses semantic elements such as `<article>`, `<section>`, `<h2>`, `<p>`, `<time>`, and `<button>`
- Includes visible focus styles for keyboard navigation
- Uses a real checkbox for completion
- Supports accessible labels for status and priority badges
- Maintains keyboard order through:
  checkbox → edit button → delete button

## Test-Friendly Markup

The component includes all required `data-testid` accessibility tags for automated evaluation, including:

- `test-todo-card`
- `test-todo-title`
- `test-todo-description`
- `test-todo-priority`
- `test-todo-due-date`
- `test-todo-time-remaining`
- `test-todo-status`
- `test-todo-complete-toggle`
- `test-todo-tags`
- `test-todo-edit-button`
- `test-todo-delete-button`

## Built as part of the **HNG Internship Stage 0 Frontend Task**.
