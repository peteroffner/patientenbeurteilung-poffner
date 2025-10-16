// =========================
// app.js
// =========================


// Accordion Funktionalität
const acc = document.getElementsByClassName('accordion-btn');
for (let i = 0; i < acc.length; i++) {
acc[i].addEventListener('click', function() {
this.classList.toggle('active');
const panel = this.nextElementSibling;
if (panel.style.display === 'block') {
panel.style.display = 'none';
} else {
panel.style.display = 'block';
}
});
}


// Alle Checkboxen/Textfelder IDs sammeln
const fields = [
'x1','x2','x3','a1','a2','a3','b1','b2','b3','b4','c1','c2','c3','c4','c5','d1','d2','d3','d4','d5','d6','e1','e2','e3',
's','allergien','med','pmh','lastmeal','ereignis','risiko',
'onset','provocation','quality','region','severity','time'
];


const saveBtn = document.getElementById('save');
const loadBtn = document.getElementById('load');
const clearBtn = document.getElementById('clear');


// Speichern
saveBtn.addEventListener('click', () => {
const data = {};
fields.forEach(id => {
const el = document.getElementById(id);
if (el.type === 'checkbox') data[id] = el.checked;
else data[id] = el.value;
});
localStorage.setItem('patientData', JSON.stringify(data));
alert('Daten lokal gespeichert');
});


// Laden
loadBtn.addEventListener('click', () => {
const data = JSON.parse(localStorage.getItem('patientData'));
if (!data) return alert('Keine gespeicherten Daten gefunden');
fields.forEach(id => {
const el = document.getElementById(id);
if (el.type === 'checkbox') el.checked = data[id] || false;
else el.value = data[id] || '';
});
alert('Daten geladen');
});


// Zurücksetzen
clearBtn.addEventListener('click', () => {
if (confirm('Alle Felder wirklich leeren?')) {
fields.forEach(id => {
const el = document.getElementById(id);
if (el.type === 'checkbox') el.checked = false;
else el.value = '';
});
}
});


// Service Worker für Offlinefähigkeit
if ('serviceWorker' in navigator) {
window.addEventListener('load', () => {
navigator.serviceWorker.register('service-worker.js')
.then(() => console.log('Service Worker registriert'))
.catch(err => console.error('SW Fehler:', err));
});
}