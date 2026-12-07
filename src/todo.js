const STORAGE_KEY = "todoProjectsV2";

let projects = [];

function save() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(projects));
}

export function createTodo({
  title,
  description = "",
  dueDate = "",
  priority = "low",
  notes = "",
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

export function loadProjects() {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (saved === null) {
    projects = [{ name: "To Do Project", todos: [] }];
    save();
  } else {
    projects = JSON.parse(saved).map((project) => ({
      name: project.name,
      todos: project.todos.map((todo) => createTodo(todo)),
    }));
  }
  return projects;
}

export function addProject(name) {
  projects.push({ name, todos: [] });
  save();
}

export function addTodo(projectIndex, todoData) {
  projects[projectIndex].todos.push(createTodo(todoData));
  save();
}

export function deleteTodo(projectIndex, todoIndex) {
  projects[projectIndex].todos.splice(todoIndex, 1);
  save();
}

export function updateTodo(projectIndex, todoIndex, changes) {
  Object.assign(projects[projectIndex].todos[todoIndex], changes);
  save();
}

export function moveTodo(fromIndex, todoIndex, toIndex) {
  const [todo] = projects[fromIndex].todos.splice(todoIndex, 1);
  projects[toIndex].todos.push(todo);
  save();
}

export function toggleTodo(projectIndex, todoIndex) {
  projects[projectIndex].todos[todoIndex].toggle();
  save();
}

export function toggleChecklistItem(projectIndex, todoIndex, itemIndex) {
  const item = projects[projectIndex].todos[todoIndex].checklist[itemIndex];
  item.done = !item.done;
  save();
}
