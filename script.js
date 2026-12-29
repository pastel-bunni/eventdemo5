const count = document.getElementById('count');
if (count) {
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const days = Math.round((new Date(2027, 6, 17) - today) / 864e5);
  if (days > 0) count.textContent = `${days} ${days === 1 ? 'day' : 'days'} to go`;
  else if (days >= -1) count.textContent = 'Happening now!';
  else count.textContent = 'Thanks for coming!';
}
document.querySelectorAll('form').forEach(form => form.addEventListener('submit', e => {
  e.preventDefault();
  let note = form.querySelector('[role=status]');
  if (!note) {
    note = form.appendChild(document.createElement('p'));
    note.setAttribute('role', 'status');
  }
  note.textContent = `${form.dataset.done} This is a demo, so nothing was sent.`;
  form.reset();
}));
