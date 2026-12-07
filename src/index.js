import './styles.css';
import {
  loadProjects,
  addProject,
  addTodo,
  deleteTodo,
  updateTodo,
  moveTodo,
} from './todo';
import { renderProject } from './dom';

const projects = loadProjects();
let currentIndex = 0;
let editingIndex = null;

function render() {
  renderProject(projects, currentIndex, editingIndex, {
    onSelectProject: handleSelectProject,
    onAddProject: handleAddProject,
    onAddTodo: handleAddTodo,
    onDeleteTodo: handleDeleteTodo,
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

function handleStartEdit(index) {
  editingIndex = index;
  render();
}

function handleSaveEdit(todoIndex, data) {
  const { projectIndex: targetIndex, ...changes } = data;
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