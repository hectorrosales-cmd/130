let tasks = JSON.parse(localStorage.getItem('db_tasks')) || [];
let filter = 'all';

const container = document.getElementById('task-container');
const form = document.getElementById('todo-form');

document.getElementById('date-display').innerText = new Date().toLocaleDateString('es-ES', { 
    weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' 
});

function render() {
    container.innerHTML = '';
    let filtered = tasks;
    
    if (filter === 'pending') filtered = tasks.filter(t => !t.done);
    if (filter === 'completed') filtered = tasks.filter(t => t.done);

    filtered.forEach(t => {
        const div = document.createElement('div');
        div.className = `task-card ${t.done ? 'done' : ''}`;
        div.innerHTML = `
            <div class="check-btn" onclick="toggle(${t.id})"></div>
            <div class="task-info">
                <span class="badge-prio ${t.priority}">${t.priority}</span>
                <h3>${t.title}</h3>
                <p>${t.desc}</p>
                <small>Límite: ${t.date}</small>
            </div>
            <button class="btn-delete" onclick="remove(${t.id})">Eliminar</button>
        `;
        container.appendChild(div);
    });

    document.getElementById('count-total').innerText = tasks.length;
    document.getElementById('count-done').innerText = tasks.filter(t => t.done).length;
    localStorage.setItem('db_tasks', JSON.stringify(tasks));
}

form.addEventListener('submit', (e) => {
    const newTask = {
        id: Date.now(),
        title: document.getElementById('in-title').value,
        priority: document.getElementById('in-priority').value,
        desc: document.getElementById('in-desc').value,
        date: document.getElementById('in-date').value,
        done: false
    };
    tasks.push(newTask);
    localStorage.setItem('db_tasks', JSON.stringify(tasks));
});

function toggle(id) {
    tasks = tasks.map(t => t.id === id ? {...t, done: !t.done} : t);
    render();
}

function remove(id) {
    if(confirm('¿Borrar tarea?')) {
        tasks = tasks.filter(t => t.id !== id);
        render();
    }
}

document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
        document.querySelector('.filter-btn.active').classList.remove('active');
        e.target.classList.add('active');
        filter = e.target.dataset.filter;
        render();
    });
});

render();