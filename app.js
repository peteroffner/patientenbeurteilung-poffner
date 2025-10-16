// =========================
// app.js
// =========================

// Felder sammeln
const fields = [
  'x','a','b','c','d','e',
  's','allergien','med','pmh','lastmeal','ereignis','risiko',
  'onset','provocation','quality','region','severity','time'
];

// Buttons
const saveBtn = document.getElementById('save');
const loadBtn = document.getElementById('load');
const clearBtn = document.getElementById('clear');

// Daten speichern
saveBtn.addEventListener('click', () => {
  const data = {};
  fields.forEach(id => data[id] = document.getElementById(id).value);
  localStorage.setItem('patientData', JSON.stringify(data));
  alert('Gespeichert (lokal)');
});

// Daten laden
loadBtn.addEventListener('click', () => {
  const data = JSON.parse(localStorage.getItem('patientData'));
  if (!data) return alert('Keine gespeicherten Daten gefunden');
  fields.forEach(id => {
    if (data[id]) document.getElementById(id).value = data[id];
  });
  alert('Daten geladen');
});

// Daten löschen
clearBtn.addEventListener('click', () => {
  if (confirm('Alle Felder wirklich leeren?')) {
    fields.forEach(id => document.getElementById(id).value = '');
  }
});

// PWA installieren
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('service-worker.js')
      .then(() => console.log('Service Worker registriert'))
      .catch(err => console.error('SW Fehler:', err));
  });
}
