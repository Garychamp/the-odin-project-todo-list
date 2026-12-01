export function renderProject(project, onAddTodo) {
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

  const form = document.createElement('form');
  const input = document.createElement('input');
  input.type = 'text';
  input.placeholder = 'New todo title';
  const button = document.createElement('button');
  button.type = 'submit';
  button.textContent = 'Add';
  form.append(input, button);

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const title = input.value.trim();
    if (title === '') return;
    onAddTodo({ title });
  });

  app.appendChild(form);
}