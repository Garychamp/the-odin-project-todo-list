export function renderProject(project) {
  const app = document.querySelector('#app');
  app.textContent = '';

  const heading = document.createElement('h1');
  heading.textContent = project.name;
  app.appendChild(heading);

  project.todos.forEach((todo) => {
    const item = document.createElement('p');
    item.textContent = `${todo.title} (due ${todo.dueDate}, ${todo.priority})`;
    app.appendChild(item);
  });
}