# The Odin Project: Todo List

A todo list app built as part of [The Odin Project](https://www.theodinproject.com/) JavaScript curriculum. It lets you organise todos into projects, with notes, checklists, due dates, and priority levels.

## Features

- Multiple projects, with the ability to create new ones and switch between them
- Todos with a title, description, due date, priority, notes, and checklist
- Expand a todo to view its details, and edit or delete it
- Tick off todos and checklist items
- Move a todo to a different project
- Priority shown as a colour on each todo (green for low, amber for medium, red for high)
- Due dates formatted with `date-fns`
- Data saved in `localStorage`, so it survives a page refresh
- Light and dark themes, with the choice remembered between visits

## Built with

- JavaScript (ES modules)
- HTML and CSS
- [webpack](https://webpack.js.org/) with `html-webpack-plugin`, `css-loader`, and `style-loader`
- [date-fns](https://date-fns.org/)

## Getting started

Requires [Node.js](https://nodejs.org/).

```bash
git clone https://github.com/Garychamp/the-odin-project-todo-list.git
cd the-odin-project-todo-list
npm install
npx webpack serve
```

Then open `http://localhost:8080` in your browser.

## Project structure

```
src/
├── index.html   # page template
├── index.js     # entry point: connects the data and rendering, handles the theme
├── todo.js      # application logic: projects, todos, and saving to localStorage
├── dom.js       # rendering: builds the page from the data
└── styles.css   # styling, including light and dark themes
```

Application logic (`todo.js`) and DOM code (`dom.js`) are kept separate, so the data can change without touching the page directly.

## What I learned

- Building objects with factory functions, and restoring their methods after loading from JSON
- Using `localStorage` to save and load data
- Organising a project into modules with webpack
- Using `<details>` for collapsible content, and CSS variables for theming
