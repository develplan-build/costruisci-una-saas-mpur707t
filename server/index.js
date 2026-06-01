const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

const now = new Date();
const isoDaysAgo = (days) => new Date(now.getTime() - days * 24 * 60 * 60 * 1000).toISOString();

let kpis = {
  revenue: { value: 128400, trend: 12.4, label: 'MRR' },
  users: { value: 8421, trend: 8.1, label: 'Utenti attivi' },
  retention: { value: 93.2, trend: 1.8, label: 'Retention' },
  automation: { value: 1876, trend: 16.9, label: 'Task automatizzati' }
};

const revenueSeries = [
  { name: 'Gen', revenue: 64000, users: 4200 },
  { name: 'Feb', revenue: 70200, users: 4600 },
  { name: 'Mar', revenue: 76800, users: 5100 },
  { name: 'Apr', revenue: 83500, users: 5900 },
  { name: 'Mag', revenue: 91400, users: 6550 },
  { name: 'Giu', revenue: 101800, users: 7240 },
  { name: 'Lug', revenue: 112600, users: 7810 },
  { name: 'Ago', revenue: 128400, users: 8421 }
];

const pipeline = [
  { stage: 'Lead', value: 148 },
  { stage: 'Demo', value: 96 },
  { stage: 'Trial', value: 57 },
  { stage: 'Won', value: 34 }
];

let activities = [
  { id: 1, type: 'deploy', title: 'Deploy riuscito in production', user: 'Giulia R.', status: 'success', time: '4 min fa' },
  { id: 2, type: 'payment', title: 'Upgrade piano Growth completato', user: 'Marco L.', status: 'info', time: '18 min fa' },
  { id: 3, type: 'alert', title: 'Picco anomalo risolto automaticamente', user: 'Engine AI', status: 'warning', time: '32 min fa' },
  { id: 4, type: 'invite', title: 'Nuovo membro invitato al workspace', user: 'Sara T.', status: 'success', time: '52 min fa' }
];

let customers = [
  { id: 101, company: 'Northstar Labs', owner: 'Elena P.', plan: 'Enterprise', mrr: 4200, status: 'Attivo', health: 'Ottima', lastContact: isoDaysAgo(1) },
  { id: 102, company: 'PixelForge', owner: 'Luca D.', plan: 'Growth', mrr: 1290, status: 'Attivo', health: 'Buona', lastContact: isoDaysAgo(2) },
  { id: 103, company: 'Atlas AI', owner: 'Martina S.', plan: 'Scale', mrr: 2180, status: 'Trial', health: 'Buona', lastContact: isoDaysAgo(0) },
  { id: 104, company: 'BluePeak', owner: 'Davide N.', plan: 'Starter', mrr: 290, status: 'Attivo', health: 'Media', lastContact: isoDaysAgo(5) },
  { id: 105, company: 'Nova Retail', owner: 'Irene C.', plan: 'Growth', mrr: 980, status: 'Attivo', health: 'Ottima', lastContact: isoDaysAgo(3) },
  { id: 106, company: 'Quantum Ops', owner: 'Paolo G.', plan: 'Enterprise', mrr: 5100, status: 'Attivo', health: 'Ottima', lastContact: isoDaysAgo(1) },
  { id: 107, company: 'Vertex Studio', owner: 'Chiara B.', plan: 'Starter', mrr: 190, status: 'Rischio', health: 'Critica', lastContact: isoDaysAgo(9) },
  { id: 108, company: 'Orbit Systems', owner: 'Fabio M.', plan: 'Scale', mrr: 1760, status: 'Attivo', health: 'Buona', lastContact: isoDaysAgo(4) },
  { id: 109, company: 'Helio Works', owner: 'Sofia E.', plan: 'Growth', mrr: 1140, status: 'Trial', health: 'Media', lastContact: isoDaysAgo(2) },
  { id: 110, company: 'Prisma Cloud', owner: 'Andrea F.', plan: 'Enterprise', mrr: 6200, status: 'Attivo', health: 'Ottima', lastContact: isoDaysAgo(0) }
];

let tasks = [
  { id: 201, title: 'Rivedere onboarding enterprise', assignee: 'Giulia', priority: 'Alta', dueDate: '2026-06-03', status: 'In corso' },
  { id: 202, title: 'Inviare report settimanale board', assignee: 'Marco', priority: 'Media', dueDate: '2026-06-02', status: 'Da fare' },
  { id: 203, title: 'Ottimizzare funnel trial > paid', assignee: 'Sara', priority: 'Alta', dueDate: '2026-06-05', status: 'In corso' },
  { id: 204, title: 'Analisi churn cohort maggio', assignee: 'Luca', priority: 'Bassa', dueDate: '2026-06-07', status: 'Da fare' },
  { id: 205, title: 'Aggiornare pricing page', assignee: 'Elena', priority: 'Media', dueDate: '2026-06-04', status: 'Completata' },
  { id: 206, title: 'Setup campagna win-back', assignee: 'Paolo', priority: 'Alta', dueDate: '2026-06-06', status: 'Da fare' }
];

let automations = [
  { id: 301, name: 'Lead Qualification', runs: 482, successRate: 98.2, status: 'Attiva' },
  { id: 302, name: 'Invoice Reminder', runs: 188, successRate: 96.4, status: 'Attiva' },
  { id: 303, name: 'Churn Risk Alert', runs: 74, successRate: 94.1, status: 'Attiva' },
  { id: 304, name: 'Weekly Executive Digest', runs: 31, successRate: 100, status: 'Schedulata' },
  { id: 305, name: 'Trial Conversion Sequence', runs: 129, successRate: 92.8, status: 'In revisione' }
];

app.get('/health', (_req, res) => {
  res.json({ ok: true, service: 'La mia App API', timestamp: new Date().toISOString() });
});

app.get('/api/overview', (_req, res) => {
  res.json({ kpis, revenueSeries, pipeline, activities });
});

app.get('/api/customers', (_req, res) => {
  res.json(customers);
});

app.get('/api/tasks', (_req, res) => {
  res.json(tasks);
});

app.get('/api/automations', (_req, res) => {
  res.json(automations);
});

app.get('/api/inbox', (_req, res) => {
  res.json([
    { id: 401, from: 'Northstar Labs', subject: 'Richiesta espansione licenze', sentiment: 'Positivo', receivedAt: isoDaysAgo(0) },
    { id: 402, from: 'Vertex Studio', subject: 'Problemi con rinnovo carta', sentiment: 'Critico', receivedAt: isoDaysAgo(1) },
    { id: 403, from: 'Prisma Cloud', subject: 'Feedback onboarding team', sentiment: 'Positivo', receivedAt: isoDaysAgo(2) },
    { id: 404, from: 'Atlas AI', subject: 'Domande su integrazione API', sentiment: 'Neutro', receivedAt: isoDaysAgo(3) }
  ]);
});

app.post('/api/tasks', (req, res) => {
  const { title, assignee, priority, dueDate } = req.body;
  if (!title || !assignee || !priority || !dueDate) {
    return res.status(400).json({ message: 'Tutti i campi sono obbligatori.' });
  }
  const task = {
    id: Date.now(),
    title,
    assignee,
    priority,
    dueDate,
    status: 'Da fare'
  };
  tasks = [task, ...tasks];
  activities = [
    { id: Date.now() + 1, type: 'task', title: `Nuova task creata: ${title}`, user: assignee, status: 'info', time: 'adesso' },
    ...activities
  ].slice(0, 8);
  res.status(201).json(task);
});

app.post('/api/contact', (req, res) => {
  const { name, email, company, message } = req.body;
  if (!name || !email || !company || !message) {
    return res.status(400).json({ message: 'Compila tutti i campi del form.' });
  }
  res.status(201).json({
    success: true,
    message: `Grazie ${name}, il team di La mia App ti contatterà entro 24 ore lavorative.`
  });
});

app.post('/api/demo', (req, res) => {
  const { name, email, teamSize } = req.body;
  if (!name || !email || !teamSize) {
    return res.status(400).json({ message: 'Dati demo incompleti.' });
  }
  res.status(201).json({
    success: true,
    slot: 'Domani alle 11:30 CET',
    message: `Demo prenotata per ${name}. Riceverai conferma su ${email}.`
  });
});

app.post('/api/kpis/refresh', (_req, res) => {
  kpis = {
    revenue: { value: kpis.revenue.value + 3200, trend: 13.1, label: 'MRR' },
    users: { value: kpis.users.value + 118, trend: 8.7, label: 'Utenti attivi' },
    retention: { value: 93.6, trend: 2.0, label: 'Retention' },
    automation: { value: kpis.automation.value + 37, trend: 17.4, label: 'Task automatizzati' }
  };
  res.json({ success: true, kpis });
});

app.listen(4000, '0.0.0.0', () => {
  console.log('Backend La mia App in ascolto su 0.0.0.0:4000');
});
