import './styles.css';
import { createProject } from './todo';
import { renderProject } from './dom';

const project = createProject('To Do Project');
renderProject(project);