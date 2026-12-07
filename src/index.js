import './styles.css';
import { createProject, addTodo, deleteTodo, updateTodo, loadProject } from './todo';
import { renderProject } from './dom';

let project = loadProject();
if (project === null) {
  project = createProject('To Do Project');
}

let editingIndex = null;

function render() {
  renderProject(project, editingIndex, {
    onAddTodo: handleAddTodo,
    onDeleteTodo: handleDeleteTodo,
    onStartEdit: handleStartEdit,
    onSaveEdit: handleSaveEdit,
    onCancelEdit: handleCancelEdit,
  });
}

function handleAddTodo(todoData) {
  addTodo(project, todoData);
  render();
}

function handleDeleteTodo(index) {
  deleteTodo(project, index);
  editingIndex = null;
  render();
}

function handleStartEdit(index) {
  editingIndex = index;
  render();
}

function handleSaveEdit(index, data) {
  updateTodo(project, index, data);
  editingIndex = null;
  render();
}

function handleCancelEdit() {
  editingIndex = null;
  render();
}

render();