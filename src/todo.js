export function createProject(name) {
  return { name, todos: [] };
}

export function createTodo({
  title,
  description = '',
  dueDate = '',
  priority = 'low',
  notes = '',
  checklist = [],
  done = false,
}) {
  return {
    title,
    description,
    dueDate,
    priority,
    notes,
    checklist,
    done,
    toggle() {
      this.done = !this.done;
    },
  };
}

export function addTodo(project, todoData) {
  const todo = createTodo(todoData);
  project.todos.push(todo);
  saveProject(project);
  return todo;
}

const STORAGE_KEY = 'todoProjects';

export function saveProject(project) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(project));
}

export function loadProject() {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (saved === null) return null;

  const data = JSON.parse(saved);
  const project = createProject(data.name);
  data.todos.forEach((todoData) => {
    project.todos.push(createTodo(todoData));
  });
  return project;
}

export function deleteTodo(project, index) {
  project.todos.splice(index, 1);
  saveProject(project);
}

export function updateTodo(project, index, changes) {
  Object.assign(project.todos[index], changes);
  saveProject(project);
}

