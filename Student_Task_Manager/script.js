const form = document.querySelector('#taskForm');
const input = document.querySelector('#task');
const filter = document.querySelector('#filter');
const list = document.querySelector('#tasks');
let tasks = [];
try {
  const saved = JSON.parse(localStorage.getItem('studentTasks') || '[]');
  if (Array.isArray(saved)) tasks = saved.filter(t => t && typeof t.text === 'string' && typeof t.done === 'boolean');
} catch (error) { document.querySelector('#notice').textContent = 'Saved tasks could not be loaded.'; }
function save() {
  try { localStorage.setItem('studentTasks', JSON.stringify(tasks)); }
  catch (error) { document.querySelector('#notice').textContent = 'Browser storage unavailable. Tasks will not persist.'; }
}
function render() {
  list.replaceChildren();
  const completed = tasks.filter(t => t.done).length;
  document.querySelector('#total').textContent = tasks.length;
  document.querySelector('#pending').textContent = tasks.length - completed;
  document.querySelector('#completed').textContent = completed;
  const visible = tasks.filter(t => filter.value === 'all' || (filter.value === 'completed' ? t.done : !t.done));
  document.querySelector('#empty').hidden = visible.length > 0;
  visible.forEach(task => {
    const li = document.createElement('li');
    li.classList.toggle('done', task.done);
    const label = document.createElement('label');
    const check = document.createElement('input');
    check.type = 'checkbox'; check.checked = task.done;
    check.addEventListener('change', () => { task.done = check.checked; save(); render(); });
    const span = document.createElement('span'); span.textContent = task.text;
    label.append(check, span);
    const remove = document.createElement('button');
    remove.type = 'button'; remove.className = 'delete'; remove.textContent = 'Delete';
    remove.setAttribute('aria-label', 'Delete ' + task.text);
    remove.addEventListener('click', () => { tasks = tasks.filter(t => t !== task); save(); render(); });
    li.append(label, remove); list.append(li);
  });
}
form.addEventListener('submit', event => {
  event.preventDefault();
  const text = input.value.trim();
  if (!text) return;
  tasks.push({text, done: false});
  input.value = ''; filter.value = 'all'; save(); render(); input.focus();
});
filter.addEventListener('change', render);
render();
