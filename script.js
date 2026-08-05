const entryForm = document.getElementById('entryForm');
const entriesList = document.getElementById('entriesList');

// Carregar entradas salvas ao iniciar a página
document.addEventListener('DOMContentLoaded', loadEntries);

entryForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const title = document.getElementById('title').value;
    const date = document.getElementById('date').value;
    const description = document.getElementById('description').value;

    const newEntry = {
        id: Date.now(),
        title,
        date,
        description
    };

    saveEntryToLocalStorage(newEntry);
    entryForm.reset();
    loadEntries();
});

function getEntriesFromLocalStorage() {
    const entries = localStorage.getItem('diario_entries');
    return entries ? JSON.parse(entries) : [];
}

function saveEntryToLocalStorage(entry) {
    const entries = getEntriesFromLocalStorage();
    entries.unshift(entry); // Adiciona no início da lista
    localStorage.setItem('diario_entries', JSON.stringify(entries));
}

function deleteEntry(id) {
    let entries = getEntriesFromLocalStorage();
    entries = entries.filter(entry => entry.id !== id);
    localStorage.setItem('diario_entries', JSON.stringify(entries));
    loadEntries();
}

function loadEntries() {
    const entries = getEntriesFromLocalStorage();
    entriesList.innerHTML = '';

    if (entries.length === 0) {
        entriesList.innerHTML = '<p class="empty-message">Nenhuma entrada registrada ainda.</p>';
        return;
    }

    entries.forEach(entry => {
        // Formatar data para o padrão brasileiro (DD/MM/AAAA)
        const [year, month, day] = entry.date.split('-');
        const formattedDate = `${day}/${month}/${year}`;

        const card = document.createElement('div');
        card.classList.add('entry-card');
        card.innerHTML = `
            <h3>${entry.title}</h3>
            <div class="date">${formattedDate}</div>
            <p>${entry.description}</p>
            <button class="btn-delete" onclick="deleteEntry(${entry.id})">Remover</button>
        `;
        entriesList.appendChild(card);
    });
}

// Registro do Service Worker
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('./service-worker.js')
            .then((reg) => console.log('Service Worker registrado com sucesso:', reg.scope))
            .catch((err) => console.log('Falha ao registrar o Service Worker:', err));
    });
}

// Configuração do evento beforeinstallprompt (Instalação na tela inicial)
let deferredPrompt;
window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferredPrompt = e;
    
    // Se quiser criar um botão de instalação customizado na tela futuramente, 
    // você pode disparar o 'deferredPrompt.prompt()' aqui.
});