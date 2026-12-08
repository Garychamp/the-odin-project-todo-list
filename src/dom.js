import { format, parseISO } from 'date-fns';
const openTodos = new Set();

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

function buildTodoForm({
  initial,
  projectNames,
  projectIndex,
  submitLabel,
  onSubmit,
  onCancel,
}) {
  const form = document.createElement('form');

  const projectSelect = document.createElement('select');
  projectNames.forEach((name, i) => {
    const option = document.createElement('option');
    option.value = i;
    option.textContent = name;
    option.selected = i === projectIndex;
    projectSelect.appendChild(option);
  });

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
    projectSelect,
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
      projectIndex: Number(projectSelect.value),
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

export function renderProject(projects, currentIndex, editingIndex, handlers) {
  const app = document.querySelector('#app');
  app.textContent = '';

  const projectNames = projects.map((p) => p.name);

  const nav = document.createElement('div');
  projects.forEach((p, i) => {
    const button = document.createElement('button');
    button.textContent = p.name;
    button.disabled = i === currentIndex;
    button.addEventListener('click', () => handlers.onSelectProject(i));
    nav.appendChild(button);
  });
  app.appendChild(nav);

  const newProjectInput = createInput('text', 'New project name');
  const newProjectButton = document.createElement('button');
  newProjectButton.textContent = 'Add project';
  newProjectButton.addEventListener('click', () => {
    const name = newProjectInput.value.trim();
    if (name === '') return;
    handlers.onAddProject(name);
  });
  app.append(newProjectInput, newProjectButton);

  const project = projects[currentIndex];

  const heading = document.createElement('h1');
  heading.textContent = project.name;
  app.appendChild(heading);

  project.todos.forEach((todo, index) => {
    if (index === editingIndex) {
      app.appendChild(
        buildTodoForm({
          initial: todo,
          projectNames,
          projectIndex: currentIndex,
          submitLabel: 'Save',
          onSubmit: (data) => handlers.onSaveEdit(index, data),
          onCancel: handlers.onCancelEdit,
        }),
      );
      return;
    }

    const details = document.createElement('details');
    details.open = openTodos.has(todo);
    details.classList.add(`priority-${todo.priority}`);
    if (todo.done) {
      details.classList.add('done');
    }
    details.addEventListener('toggle', () => {
      if (details.open) {
        openTodos.add(todo);
      } else {
        openTodos.delete(todo);
      }
    });

    const summary = document.createElement('summary');

    const doneBox = document.createElement('input');
    doneBox.type = 'checkbox';
    doneBox.checked = todo.done;
    doneBox.addEventListener('click', (event) => event.stopPropagation());
    doneBox.addEventListener('change', () => handlers.onToggleTodo(index));

    const label = document.createElement('span');
    const dueText = todo.dueDate ? format(parseISO(todo.dueDate), 'PPP') : 'no date';
    label.textContent = `${todo.title} (due ${dueText}, ${todo.priority}) `;

    const editButton = document.createElement('button');
    editButton.textContent = 'Edit';
    editButton.addEventListener('click', () => handlers.onStartEdit(index));

    const deleteButton = document.createElement('button');
    deleteButton.textContent = 'Delete';
    deleteButton.addEventListener('click', () => handlers.onDeleteTodo(index));

    summary.append(doneBox, label, editButton, deleteButton);

    const description = document.createElement('p');
    description.textContent = `Description: ${todo.description}`;

    const notes = document.createElement('p');
    notes.textContent = `Notes: ${todo.notes}`;

    const checklist = document.createElement('ul');
    todo.checklist.forEach((item, itemIndex) => {
      const li = document.createElement('li');

      const itemBox = document.createElement('input');
      itemBox.type = 'checkbox';
      itemBox.checked = item.done;
      itemBox.addEventListener('change', () =>
        handlers.onToggleChecklist(index, itemIndex),
      );

      li.append(itemBox, ` ${item.text}`);
      checklist.appendChild(li);
    });

    details.append(summary, description, notes, checklist);
    app.appendChild(details);
  });

  app.appendChild(
    buildTodoForm({
      initial: {},
      projectNames,
      projectIndex: currentIndex,
      submitLabel: 'Add',
      onSubmit: handlers.onAddTodo,
    }),
  );
}