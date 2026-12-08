import './styles.css';
import {
  loadProjects,
  addProject,
  addTodo,
  deleteTodo,
  updateTodo,
  moveTodo,
  toggleTodo,
  toggleChecklistItem,
} from './todo';
import { renderProject } from './dom';

const projects = loadProjects();
let currentIndex = 0;
let editingIndex = null;

setupTheme();

function setupTheme() {
  const toggle = document.createElement('button');
  toggle.className = 'theme-toggle';
  document.body.appendChild(toggle);

  function applyTheme(theme) {
    document.documentElement.dataset.theme = theme;
    toggle.textContent = theme === 'dark' ? 'Light mode' : 'Dark mode';
  }

  const saved = localStorage.getItem('theme');
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  applyTheme(saved || (prefersDark ? 'dark' : 'light'));

  toggle.addEventListener('click', () => {
    const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
    localStorage.setItem('theme', next);
    applyTheme(next);
  });
}

function render() {
  renderProject(projects, currentIndex, editingIndex, {
    onSelectProject: handleSelectProject,
    onAddProject: handleAddProject,
    onAddTodo: handleAddTodo,
    onDeleteTodo: handleDeleteTodo,
    onToggleTodo: handleToggleTodo,
    onToggleChecklist: handleToggleChecklist,
    onStartEdit: handleStartEdit,
    onSaveEdit: handleSaveEdit,
    onCancelEdit: handleCancelEdit,
  });
}

function handleSelectProject(index) {
  currentIndex = index;
  editingIndex = null;
  render();
}

function handleAddProject(name) {
  addProject(name);
  currentIndex = projects.length - 1;
  editingIndex = null;
  render();
}

function handleAddTodo(data) {
  const { projectIndex, ...todoData } = data;
  addTodo(projectIndex, todoData);
  render();
}

function handleDeleteTodo(index) {
  deleteTodo(currentIndex, index);
  editingIndex = null;
  render();
}

function handleToggleTodo(index) {
  toggleTodo(currentIndex, index);
  render();
}

function handleToggleChecklist(todoIndex, itemIndex) {
  toggleChecklistItem(currentIndex, todoIndex, itemIndex);
  render();
}

function handleStartEdit(index) {
  editingIndex = index;
  render();
}

function handleSaveEdit(todoIndex, data) {
  const { projectIndex: targetIndex, ...changes } = data;
  const existing = projects[currentIndex].todos[todoIndex];

  changes.checklist = changes.checklist.map((item) => {
    const previous = existing.checklist.find((old) => old.text === item.text);
    return previous ? { text: item.text, done: previous.done } : item;
  });

  updateTodo(currentIndex, todoIndex, changes);

  if (targetIndex !== currentIndex) {
    moveTodo(currentIndex, todoIndex, targetIndex);
    currentIndex = targetIndex;
  }

  editingIndex = null;
  render();
}

function handleCancelEdit() {
  editingIndex = null;
  render();
}

render();