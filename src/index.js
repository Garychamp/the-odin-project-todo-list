import './styles.css';
import { createProject, addTodo } from './todo';
import { renderProject } from './dom';

const project = createProject('To Do Project');

addTodo(project, {
  title: 'Buy milk',
  description: 'Full fat',
  dueDate: '2026-12-05',
  priority: 'high',
  notes: 'Check the fridge first',
  checklist: [{ text: 'Go to shop', done: false }],
});

renderProject(project);