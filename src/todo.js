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
  return todo;
}