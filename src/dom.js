export function renderProject(project, onAddTodo, onDeleteTodo) {
  const app = document.querySelector('#app');
  app.textContent = '';

  const heading = document.createElement('h1');
  heading.textContent = project.name;
  app.appendChild(heading);

  project.todos.forEach((todo, index) => {
    const details = document.createElement('details');

    const summary = document.createElement('summary');
    summary.textContent = `${todo.title} (due ${todo.dueDate}, ${todo.priority}) `;

    const deleteButton = document.createElement('button');
    deleteButton.textContent = 'Delete';
    deleteButton.addEventListener('click', () => onDeleteTodo(index));
    summary.appendChild(deleteButton);

    const description = document.createElement('p');
    description.textContent = `Description: ${todo.description}`;

    const notes = document.createElement('p');
    notes.textContent = `Notes: ${todo.notes}`;

    const checklist = document.createElement('ul');
    todo.checklist.forEach((item) => {
      const li = document.createElement('li');
      li.textContent = `${item.done ? '[x]' : '[ ]'} ${item.text}`;
      checklist.appendChild(li);
    });

    details.append(summary, description, notes, checklist);
    app.appendChild(details);
  });

  const form = document.createElement('form');

  const titleInput = document.createElement('input');
  titleInput.type = 'text';
  titleInput.placeholder = 'Title';

  const descriptionInput = document.createElement('input');
  descriptionInput.type = 'text';
  descriptionInput.placeholder = 'Description';

  const dueDateInput = document.createElement('input');
  dueDateInput.type = 'date';

  const prioritySelect = document.createElement('select');
  ['low', 'medium', 'high'].forEach((level) => {
    const option = document.createElement('option');
    option.value = level;
    option.textContent = level;
    prioritySelect.appendChild(option);
  });

  const notesInput = document.createElement('input');
  notesInput.type = 'text';
  notesInput.placeholder = 'Notes';

  const checklistInput = document.createElement('input');
  checklistInput.type = 'text';
  checklistInput.placeholder = 'Checklist items, separated by commas';

  const button = document.createElement('button');
  button.type = 'submit';
  button.textContent = 'Add';

  form.append(
    titleInput,
    descriptionInput,
    dueDateInput,
    prioritySelect,
    notesInput,
    checklistInput,
    button,
  );

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const title = titleInput.value.trim();
    if (title === '') return;

    const checklist = checklistInput.value
      .split(',')
      .map((text) => text.trim())
      .filter((text) => text !== '')
      .map((text) => ({ text, done: false }));

    onAddTodo({
      title,
      description: descriptionInput.value.trim(),
      dueDate: dueDateInput.value,
      priority: prioritySelect.value,
      notes: notesInput.value.trim(),
      checklist,
    });
  });

  app.appendChild(form);
}