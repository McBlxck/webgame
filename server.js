const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;
const DATA_DIR = path.join(__dirname, 'data');
const SCORES_FILE = path.join(DATA_DIR, 'scores.json');
const SAVES_FILE = path.join(DATA_DIR, 'saves.json');
const BUGS_FILE = path.join(DATA_DIR, 'bugs.txt');

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true });
if (!fs.existsSync(SCORES_FILE)) fs.writeFileSync(SCORES_FILE, JSON.stringify([]));
if (!fs.existsSync(SAVES_FILE)) fs.writeFileSync(SAVES_FILE, JSON.stringify({}));

function getScores() { try { return JSON.parse(fs.readFileSync(SCORES_FILE, 'utf8')); } catch { return []; } }
function saveScores(scores) { fs.writeFileSync(SCORES_FILE, JSON.stringify(scores, null, 2)); }

function getSaves() { try { return JSON.parse(fs.readFileSync(SAVES_FILE, 'utf8')); } catch { return {}; } }
function saveSaves(saves) { fs.writeFileSync(SAVES_FILE, JSON.stringify(saves, null, 2)); }

// LEADERBOARD ENDPOINTS
app.get('/api/leaderboard', (req, res) => {
    const scores = getScores();
    scores.sort((a, b) => b.score - a.score);
    res.json(scores);
});

app.post('/api/leaderboard', (req, res) => {
    const { name, score, wave, time, classId, withPrestige, version } = req.body;
    if (!name || typeof score !== 'number') return res.status(400).json({ error: 'Invalid' });

    const cleanName = name.trim().substring(0, 15) || 'Anonym';
    const scores = getScores();
    
    const existingIndex = scores.findIndex(s => 
        s.name.toLowerCase() === cleanName.toLowerCase() && 
        s.classId === (classId || 'circle') && 
        s.withPrestige === (withPrestige !== false)
    );
    
    if (existingIndex !== -1) {
        if (score > scores[existingIndex].score) {
            scores[existingIndex].score = Math.floor(score);
            scores[existingIndex].wave = wave || 1;
            scores[existingIndex].time = time || "00:00";
            scores[existingIndex].version = version || "";
        }
    } else {
        scores.push({
            name: cleanName,
            score: Math.floor(score),
            wave: wave || 1,
            time: time || "00:00",
            classId: classId || 'circle',
            withPrestige: withPrestige !== false,
            version: version || ""
        });
    }

    scores.sort((a, b) => b.score - a.score);
    saveScores(scores);
    res.json({ success: true, leaderboard: scores });
});

// SAVEGAME ENDPOINTS
app.get('/api/save/:name', (req, res) => {
    const saves = getSaves();
    const cleanName = req.params.name.trim().toLowerCase();
    if (saves[cleanName]) {
        res.json({ success: true, saveData: saves[cleanName] });
    } else {
        res.json({ success: false, message: 'Kein Spielstand gefunden' });
    }
});

app.post('/api/save', (req, res) => {
    const { name, saveData } = req.body;
    if (!name || !saveData) return res.status(400).json({ error: 'Invalid data' });

    const cleanName = name.trim().toLowerCase();
    const saves = getSaves();
    saves[cleanName] = saveData;
    saveSaves(saves);

    res.json({ success: true, message: 'Spielstand gespeichert!' });
});

app.delete('/api/save/:name', (req, res) => {
    const cleanName = req.params.name.trim().toLowerCase();
    const saves = getSaves();
    if (saves[cleanName]) {
        delete saves[cleanName];
        saveSaves(saves);
    }
    res.json({ success: true, message: 'Spielstand gelöscht' });
});

// BUG REPORT ENDPOINT
app.post('/api/bug-report', (req, res) => {
    const { name, report } = req.body;
    if (!report || !report.trim()) return res.status(400).json({ error: 'Empty report' });

    const cleanName = (name && name.trim()) ? name.trim().substring(0, 15) : 'Anonym';
    const cleanReport = report.trim().replace(/\n/g, ' ');
    const timestamp = new Date().toLocaleString('de-DE');

    const entry = `[${timestamp}] [Spieler: ${cleanName}] ${cleanReport}\n`;
    fs.appendFileSync(BUGS_FILE, entry, 'utf8');

    res.json({ success: true, message: 'Bug-Report erfolgreich gesendet!' });
});

app.listen(PORT, () => console.log(`[Geometry Shooter Server] Running on port ${PORT}`));