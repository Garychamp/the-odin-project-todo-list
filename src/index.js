import './styles.css';
import { createProject, addTodo, loadProject } from './todo';
import { renderProject } from './dom';

let project = loadProject();
if (project === null) {
  project = createProject('To Do Project');
}

function handleAddTodo(todoData) {
  addTodo(project, todoData);
  renderProject(project, handleAddTodo);
}

renderProject(project, handleAddTodo);