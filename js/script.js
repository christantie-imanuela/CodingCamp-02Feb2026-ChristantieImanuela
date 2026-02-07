
let tasks = JSON.parse(localStorage.getItem('tasks')) || [];
let currentFilter = 'all';


function render() {
    const tableBody = document.getElementById('taskTableBody');
    const historyBody = document.getElementById('historyTableBody');
    const emptyState = document.getElementById('emptyState');

    tableBody.innerHTML = '';
    historyBody.innerHTML = '';


    const filteredTasks = tasks.filter(task => {
        if (currentFilter === 'pending') return !task.completed;
        if (currentFilter === 'completed') return task.completed;
        return true;
    });

    filteredTasks.forEach(task => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td class="px-6 py-4 ${task.completed ? 'line-through text-slate-500' : 'text-white'}">
                ${task.text}
            </td>
            <td class="px-6 py-4 text-slate-400 text-sm">${task.date}</td>
            <td class="px-6 py-4">
                <span class="px-2 py-1 rounded text-[10px] font-bold ${task.completed ? 'bg-emerald-500/10 text-emerald-400' : 'bg-amber-500/10 text-amber-400'}">
                    ${task.completed ? 'DONE' : 'PENDING'}
                </span>
            </td>
            <td class="px-6 py-4 text-center">
                <div class="flex justify-center gap-2">
                    <button onclick="toggleTask(${task.id})" class="text-indigo-400 hover:bg-indigo-500/10 p-2 rounded-lg transition-all">
                        <i data-lucide="${task.completed ? 'rotate-ccw' : 'check'}"></i>
                    </button>
                    <button onclick="deleteTask(${task.id})" class="text-red-400 hover:bg-red-500/10 p-2 rounded-lg transition-all">
                        <i data-lucide="x"></i>
                    </button>
                </div>
            </td>
        `;
        tableBody.appendChild(row);
    });


    tasks.filter(t => t.completed).forEach(task => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td class="px-6 py-3 text-slate-400 italic">${task.text}</td>
            <td class="px-6 py-3 text-slate-500 text-xs text-right italic">Completed at ${task.timestamp}</td>
        `;
        historyBody.appendChild(row);
    });


    emptyState.classList.toggle('hidden', filteredTasks.length > 0);


    lucide.createIcons();
}


function addTask() {
    const input = document.getElementById('taskInput');
    const dateInput = document.getElementById('dateInput');

    if (!input.value.trim()) return alert("Tugas tidak boleh kosong!");

    const newTask = {
        id: Date.now(),
        text: input.value,
        date: dateInput.value || 'No Deadline',
        completed: false,
        timestamp: new Date().toLocaleDateString()
    };

    tasks.push(newTask);
    saveData();
    input.value = '';
    dateInput.value = '';
}


function toggleTask(id) {
    tasks = tasks.map(task =>
        task.id === id ? { ...task, completed: !task.completed } : task
    );
    saveData();
}


function deleteTask(id) {
    tasks = tasks.filter(task => task.id !== id);
    saveData();
}


function filterTasks(type, btnElement) {
    currentFilter = type;
    document.querySelectorAll('.filter-btn').forEach(btn => btn.classList.remove('active'));
    btnElement.classList.add('active');
    render();
}


function clearAll() {
    if (confirm("Delete all tasks?")) {
        tasks = [];
        saveData();
    }
}


function saveData() {
    localStorage.setItem('tasks', JSON.stringify(tasks));
    render();
}

render();