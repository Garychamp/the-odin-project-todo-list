export function renderProject(project) {
  const app = document.querySelector('#app');
  app.textContent = project.name;
}

