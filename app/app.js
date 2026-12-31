const appointments = [
  { specialty: 'Cardiologia', professional: 'Dr. Carlos Souza', date: '08/01/2027', time: '14:30' },
  { specialty: 'Clínica Geral', professional: 'Dra. Ana Lima', date: '15/01/2027', time: '09:00' }
];

function renderAppointments() {
  for (const id of ['appointments', 'home-appointments']) {
    const list = document.getElementById(id);
    if (!list) continue;
    list.innerHTML = appointments.map((item, index) => `
      <li>
        <div><strong>${item.specialty}</strong><span>${item.professional} · ${item.date} às ${item.time}</span></div>
        ${id === 'appointments' ? `<button class="cancel-btn" data-index="${index}" aria-label="Cancelar ${item.specialty}">Cancelar</button>` : ''}
      </li>`).join('');
  }
  document.querySelectorAll('.cancel-btn').forEach(button => button.addEventListener('click', cancelAppointment));
}

function cancelAppointment(event) {
  const index = Number(event.currentTarget.dataset.index);
  const removed = appointments.splice(index, 1)[0];
  renderAppointments();
  showToast(`Consulta de ${removed.specialty} cancelada`);
}

function showToast(message) {
  const toast = document.getElementById('toast');
  toast.textContent = message;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 2600);
}

function showView(viewName) {
  document.querySelectorAll('.view').forEach(view => view.classList.remove('active'));
  document.querySelectorAll('.nav-item').forEach(item => item.classList.remove('active'));
  document.getElementById(`view-${viewName}`).classList.add('active');
  document.querySelector(`[data-view="${viewName}"]`)?.classList.add('active');
  const titles = { inicio: 'Olá, Diogenes', agendamento: 'Consultas', prontuario: 'Prontuário', teleconsulta: 'Teleconsulta', administracao: 'Administração' };
  document.getElementById('page-title').textContent = titles[viewName];
}

document.querySelectorAll('[data-view]').forEach(button => button.addEventListener('click', () => showView(button.dataset.view)));
document.querySelectorAll('[data-go]').forEach(button => button.addEventListener('click', () => showView(button.dataset.go)));

document.getElementById('appointment-form').addEventListener('submit', event => {
  event.preventDefault();
  const specialty = document.getElementById('specialty').value;
  const professional = document.getElementById('professional').value;
  const rawDate = document.getElementById('date').value;
  const date = rawDate ? rawDate.split('-').reverse().join('/') : '';
  appointments.push({ specialty, professional, date, time: '10:30' });
  renderAppointments();
  event.target.reset();
  showToast('Consulta agendada com sucesso');
});

document.getElementById('enter-room').addEventListener('click', () => showToast('A sala segura foi aberta'));
document.getElementById('notification-button').addEventListener('click', () => {
  document.getElementById('notification-count').textContent = '0';
  showToast('Você não possui novas notificações');
});

renderAppointments();
