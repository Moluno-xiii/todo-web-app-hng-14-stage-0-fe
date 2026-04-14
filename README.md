# Todo Web App

A clean, interactive, and accessible todo card built for the **HNG Stage 0 & Stage 1 Frontend Tasks**. The project is implemented with plain `HTML`, `CSS`, and `JavaScript`, with no external frameworks or libraries.

## Overview

This project presents a modern task card interface that highlights a single todo item with:

- Semantic HTML structure
- Accessible controls and keyboard navigation
- Dynamic time-remaining updates with overdue detection
- Editable content via an inline edit form
- Status transitions synced across checkbox and dropdown
- Priority indicator with visual color changes
- Expand/collapse behavior for long descriptions
- Tag management with editable chips
- Responsive layout across desktop and mobile screens

## Features

### Core (Stage 0)

- Accessible todo card with required `data-testid` attributes
- Task title, description, priority badge, due date, and time remaining
- Completion toggle using `<input type="checkbox">`
- Dynamic status badge (`Pending`, `In Progress`, `Done`)
- Live time formatter: `Due in 6 days, 5 hours and 30 minutes`
- Tag list for task categorization
- `Edit` and `Delete` action buttons (dummy actions -> shows a window prompt)
- Responsive layout with visible focus states

### Enhancements (Stage 1)

- **Edit mode**: Click Edit to switch into an inline form with inputs for title, description, priority, due date, and tags. Save applies changes; Cancel restores previous values. Focus returns to Edit button on close.
- **Status controls**: A `<select>` dropdown with Pending / In Progress / Done. Bidirectionally synced with the completion checkbox:
  - Checkbox checked → status becomes "Done"
  - Status set to "Done" → checkbox checks
  - Unchecked after "Done" → reverts to "Pending"
- **Priority indicator**: A colored left-border accent on the card that changes based on priority level (red for High, amber for Medium, green for Low). The priority badge in the header updates to match.
- **Expand/collapse**: A chevron toggle button next to the title. Descriptions longer than 120 characters are collapsed by default. Uses `aria-expanded` and `aria-controls` for accessibility.
- **Overdue detection**: When the deadline has passed and the task is not complete, a red "Overdue" badge appears and the time-remaining meta item turns red. When marked as Done, the time display shows "Completed" and the overdue indicator is hidden.
- **Time management**: Time remaining updates every 30 seconds with granular display including weeks, days, hours, and minutes. Timer stops when status becomes "Done".
- **Live priority preview**: Changing priority in the edit form immediately updates the priority badge and left-border indicator.
- **State-driven rendering**: A central `todoState` object is the single source of truth. All DOM content is populated by `renderCard()` in JavaScript — the HTML contains only structural shells.

## Technologies Used

- HTML
- CSS (with CSS custom properties)
- Vanilla JavaScript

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

## Accessibility Notes

- Uses semantic elements: `<article>`, `<section>`, `<h2>`, `<h3>`, `<p>`, `<time>`, `<dl>`/`<dt>`/`<dd>`, `<button>`, `<label>`
- Visible focus styles (`outline`) on all interactive elements including `<select>` and `<textarea>`
- Real checkbox for completion toggle
- `aria-expanded` and `aria-controls` on the expand/collapse toggle
- `aria-live="polite"` on the time-remaining display for screen reader updates
- `aria-label` on priority badge, status badge, status dropdown, and action buttons
- `<label for="">` on all edit form fields
- `role="status"` on the overdue indicator
- Keyboard tab order: Checkbox → Status dropdown → Expand toggle → Edit → Delete → Save/Cancel (in edit mode)

## Test-Friendly Markup

The component includes all required `data-testid` attributes for automated evaluation.

### Stage 0 testids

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

### Stage 1 testids

- `test-todo-edit-form`
- `test-todo-edit-title-input`
- `test-todo-edit-description-input`
- `test-todo-edit-priority-select`
- `test-todo-edit-due-date-input`
- `test-todo-edit-tags-input`
- `test-todo-save-button`
- `test-todo-cancel-button`
- `test-todo-status-control`
- `test-todo-priority-indicator`
- `test-todo-expand-toggle`
- `test-todo-collapsible-section`
- `test-todo-overdue-indicator`

### Tag testids

Each tag chip gets a dynamic `data-testid` based on its name (lowercased, spaces replaced with hyphens):

- `test-todo-tag-hng`
- `test-todo-tag-hng-14`
- `test-todo-tag-hng-stage-0`
- `test-todo-tag-hng-stage-1`
- `test-todo-tag-hng-frontend`

## Built as part of the **HNG Internship Stage 0 & Stage 1 Frontend Tasks**.
