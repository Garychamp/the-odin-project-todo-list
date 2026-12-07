function createInput(type, placeholder, value = '') {
  const input = document.createElement('input');
  input.type = type;
  input.placeholder = placeholder;
  input.value = value;
  return input;
}

function parseChecklist(text) {
  return text
    .split(',')
    .map((item) => item.trim())
    .filter((item) => item !== '')
    .map((item) => ({ text: item, done: false }));
}

function buildTodoForm(initial, submitLabel, onSubmit, onCancel) {
  const form = document.createElement('form');

  const titleInput = createInput('text', 'Title', initial.title || '');
  const descriptionInput = createInput('text', 'Description', initial.description || '');
  const dueDateInput = createInput('date', '', initial.dueDate || '');

  const prioritySelect = document.createElement('select');
  ['low', 'medium', 'high'].forEach((level) => {
    const option = document.createElement('option');
    option.value = level;
    option.textContent = level;
    option.selected = level === (initial.priority || 'low');
    prioritySelect.appendChild(option);
  });

  const notesInput = createInput('text', 'Notes', initial.notes || '');
  const checklistText = (initial.checklist || []).map((item) => item.text).join(', ');
  const checklistInput = createInput('text', 'Checklist items, separated by commas', checklistText);

  const submitButton = document.createElement('button');
  submitButton.type = 'submit';
  submitButton.textContent = submitLabel;

  form.append(
    titleInput,
    descriptionInput,
    dueDateInput,
    prioritySelect,
    notesInput,
    checklistInput,
    submitButton,
  );

  if (onCancel) {
    const cancelButton = document.createElement('button');
    cancelButton.type = 'button';
    cancelButton.textContent = 'Cancel';
    cancelButton.addEventListener('click', onCancel);
    form.appendChild(cancelButton);
  }

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const title = titleInput.value.trim();
    if (title === '') return;

    onSubmit({
      title,
      description: descriptionInput.value.trim(),
      dueDate: dueDateInput.value,
      priority: prioritySelect.value,
      notes: notesInput.value.trim(),
      checklist: parseChecklist(checklistInput.value),
    });
  });

  return form;
}

export function renderProject(project, editingIndex, handlers) {
  const app = document.querySelector('#app');
  app.textContent = '';

  const heading = document.createElement('h1');
  heading.textContent = project.name;
  app.appendChild(heading);

  project.todos.forEach((todo, index) => {
    if (index === editingIndex) {
      app.appendChild(
        buildTodoForm(
          todo,
          'Save',
          (data) => handlers.onSaveEdit(index, data),
          handlers.onCancelEdit,
        ),
      );
      return;
    }

    const details = document.createElement('details');

    const summary = document.createElement('summary');
    summary.textContent = `${todo.title} (due ${todo.dueDate}, ${todo.priority}) `;

    const editButton = document.createElement('button');
    editButton.textContent = 'Edit';
    editButton.addEventListener('click', () => handlers.onStartEdit(index));

    const deleteButton = document.createElement('button');
    deleteButton.textContent = 'Delete';
    deleteButton.addEventListener('click', () => handlers.onDeleteTodo(index));

    summary.append(editButton, deleteButton);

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

  app.appendChild(buildTodoForm({}, 'Add', handlers.onAddTodo));
}