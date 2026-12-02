import './styles.css';
import { createProject, addTodo, deleteTodo, loadProject } from './todo';
import { renderProject } from './dom';

let project = loadProject();
if (project === null) {
  project = createProject('To Do Project');
}

function render() {
  renderProject(project, handleAddTodo, handleDeleteTodo);
}

function handleAddTodo(todoData) {
  addTodo(project, todoData);
  render();
}

function handleDeleteTodo(index) {
  deleteTodo(project, index);
  render();
}

render();

