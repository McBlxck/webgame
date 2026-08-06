const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');

function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}
window.addEventListener('resize', resizeCanvas);
resizeCanvas();

const GAME_VERSION = 'version 8.9.6 beta';

const LS_NAME_KEY = 'geometryShooter_playerName';
const LS_LANG_KEY = 'geometryShooter_lang';
const LS_VOL_KEY = 'geometryShooter_vol';
const LS_MUSIC_KEY = 'geometryShooter_music';
const LS_COLOR_KEY = 'geometryShooter_playerColor';
const LS_UNLOCKED_RGB = 'geometryShooter_rgbUnlocked';
const LS_ACHIEVEMENTS_KEY = 'geometryShooter_achievements';
const LS_PRESTIGE_KEY = 'geometryShooter_prestige';

const COLOR_PALETTE = [
    { id: '#00ff88', name: 'Neongrün' },
    { id: '#00d2d3', name: 'Cyan' },
    { id: '#ff007f', name: 'Neonpink' },
    { id: '#ffd700', name: 'Gelb' },
    { id: '#ff7f50', name: 'Orange' },
    { id: '#a55eea', name: 'Violett' },
    { id: '#ff4757', name: 'Rot' },
    { id: '#1e90ff', name: 'Blau' },
    { id: '#7bed9f', name: 'Kalkgrün' },
    { id: '#e84393', name: 'Magenta' },
    { id: '#e67e22', name: 'Gold' },
    { id: '#ffffff', name: 'Weiß' }
];

let playerColor = localStorage.getItem(LS_COLOR_KEY) || '#00ff88';
let isRgbUnlocked = localStorage.getItem(LS_UNLOCKED_RGB) === 'true';

let unlockedAchievements = JSON.parse(localStorage.getItem(LS_ACHIEVEMENTS_KEY) || '{}');
let prestigeData = JSON.parse(localStorage.getItem(LS_PRESTIGE_KEY) || '{"points":0, "upgrades":{}}');
let usePrestigeUpgrades = false;

const ACHIEVEMENTS_DEF = {
    w1_survived: { title: { de: "Erster Schritt", en: "First Step" }, desc: { de: "Überlebe Welle 1", en: "Survive Wave 1" }, icon: "🛡️" },
    survive_wave_5_circle: { title: { de: "Kreis-Überlebender I", en: "Circle Survivor I" }, desc: { de: "Überlebe Welle 5 mit dem Kreis", en: "Survive Wave 5 with the Circle" }, icon: "🔴" },
    survive_wave_10_circle: { title: { de: "Kreis-Überlebender II", en: "Circle Survivor II" }, desc: { de: "Überlebe Welle 10 mit dem Kreis", en: "Survive Wave 10 with the Circle" }, icon: "🔴" },
    survive_wave_15_circle: { title: { de: "Kreis-Überlebender III", en: "Circle Survivor III" }, desc: { de: "Überlebe Welle 15 mit dem Kreis", en: "Survive Wave 15 with the Circle" }, icon: "🔴" },
    survive_wave_20_circle: { title: { de: "Kreis-Überlebender IV", en: "Circle Survivor IV" }, desc: { de: "Überlebe Welle 20 mit dem Kreis", en: "Survive Wave 20 with the Circle" }, icon: "🔴" },
    survive_wave_25_circle: { title: { de: "Kreis-Überlebender V", en: "Circle Survivor V" }, desc: { de: "Überlebe Welle 25 mit dem Kreis", en: "Survive Wave 25 with the Circle" }, icon: "🔴" },
    survive_wave_30_circle: { title: { de: "Kreis-Legende", en: "Circle Legend" }, desc: { de: "Überlebe Welle 30 mit dem Kreis", en: "Survive Wave 30 with the Circle" }, icon: "🔴" },
    survive_wave_5_triangle: { title: { de: "Dreieck-Überlebender I", en: "Triangle Survivor I" }, desc: { de: "Überlebe Welle 5 mit dem Dreieck", en: "Survive Wave 5 with the Triangle" }, icon: "🔺" },
    survive_wave_10_triangle: { title: { de: "Dreieck-Überlebender II", en: "Triangle Survivor II" }, desc: { de: "Überlebe Welle 10 mit dem Dreieck", en: "Survive Wave 10 with the Triangle" }, icon: "🔺" },
    survive_wave_15_triangle: { title: { de: "Dreieck-Überlebender III", en: "Triangle Survivor III" }, desc: { de: "Überlebe Welle 15 mit dem Dreieck", en: "Survive Wave 15 with the Triangle" }, icon: "🔺" },
    survive_wave_20_triangle: { title: { de: "Dreieck-Überlebender IV", en: "Triangle Survivor IV" }, desc: { de: "Überlebe Welle 20 mit dem Dreieck", en: "Survive Wave 20 with the Triangle" }, icon: "🔺" },
    survive_wave_25_triangle: { title: { de: "Dreieck-Überlebender V", en: "Triangle Survivor V" }, desc: { de: "Überlebe Welle 25 mit dem Dreieck", en: "Survive Wave 25 with the Triangle" }, icon: "🔺" },
    survive_wave_30_triangle: { title: { de: "Dreieck-Legende", en: "Triangle Legend" }, desc: { de: "Überlebe Welle 30 mit dem Dreieck", en: "Survive Wave 30 with the Triangle" }, icon: "🔺" },
    survive_wave_5_square: { title: { de: "Viereck-Überlebender I", en: "Square Survivor I" }, desc: { de: "Überlebe Welle 5 mit dem Viereck", en: "Survive Wave 5 with the Square" }, icon: "🟦" },
    survive_wave_10_square: { title: { de: "Viereck-Überlebender II", en: "Square Survivor II" }, desc: { de: "Überlebe Welle 10 mit dem Viereck", en: "Survive Wave 10 with the Square" }, icon: "🟦" },
    survive_wave_15_square: { title: { de: "Viereck-Überlebender III", en: "Square Survivor III" }, desc: { de: "Überlebe Welle 15 mit dem Viereck", en: "Survive Wave 15 with the Square" }, icon: "🟦" },
    survive_wave_20_square: { title: { de: "Viereck-Überlebender IV", en: "Square Survivor IV" }, desc: { de: "Überlebe Welle 20 mit dem Viereck", en: "Survive Wave 20 with the Square" }, icon: "🟦" },
    survive_wave_25_square: { title: { de: "Viereck-Überlebender V", en: "Square Survivor V" }, desc: { de: "Überlebe Welle 25 mit dem Viereck", en: "Survive Wave 25 with the Square" }, icon: "🟦" },
    survive_wave_30_square: { title: { de: "Viereck-Legende", en: "Square Legend" }, desc: { de: "Überlebe Welle 30 mit dem Viereck", en: "Survive Wave 30 with the Square" }, icon: "🟦" },
    survive_wave_5_hexagon: { title: { de: "Sechseck-Überlebender I", en: "Hexagon Survivor I" }, desc: { de: "Überlebe Welle 5 mit dem Sechseck", en: "Survive Wave 5 with the Hexagon" }, icon: "🛑" },
    survive_wave_10_hexagon: { title: { de: "Sechseck-Überlebender II", en: "Hexagon Survivor II" }, desc: { de: "Überlebe Welle 10 mit dem Sechseck", en: "Survive Wave 10 with the Hexagon" }, icon: "🛑" },
    survive_wave_15_hexagon: { title: { de: "Sechseck-Überlebender III", en: "Hexagon Survivor III" }, desc: { de: "Überlebe Welle 15 mit dem Sechseck", en: "Survive Wave 15 with the Hexagon" }, icon: "🛑" },
    survive_wave_20_hexagon: { title: { de: "Sechseck-Überlebender IV", en: "Hexagon Survivor IV" }, desc: { de: "Überlebe Welle 20 mit dem Sechseck", en: "Survive Wave 20 with the Hexagon" }, icon: "🛑" },
    survive_wave_25_hexagon: { title: { de: "Sechseck-Überlebender V", en: "Hexagon Survivor V" }, desc: { de: "Überlebe Welle 25 mit dem Sechseck", en: "Survive Wave 25 with the Hexagon" }, icon: "🛑" },
    survive_wave_30_hexagon: { title: { de: "Sechseck-Legende", en: "Hexagon Legend" }, desc: { de: "Überlebe Welle 30 mit dem Sechseck", en: "Survive Wave 30 with the Hexagon" }, icon: "🛑" },
    w5_no_damage: { title: { de: "Makellos I", en: "Flawless I" }, desc: { de: "Erreiche Welle 5 ohne Schaden zu nehmen", en: "Reach Wave 5 without taking damage" }, icon: "✨" },
    w5_no_purchase: { title: { de: "Askese I", en: "Ascetic I" }, desc: { de: "Erreiche Welle 5 ohne etwas zu kaufen", en: "Reach Wave 5 without buying anything" }, icon: "🛒" },
    score_10k: { title: { de: "Punktejäger I", en: "Score Hunter I" }, desc: { de: "Erreiche 10.000 Score", en: "Reach 10,000 Score" }, icon: "⭐" },
    score_25k: { title: { de: "Punktejäger II", en: "Score Hunter II" }, desc: { de: "Erreiche 25.000 Score", en: "Reach 25,000 Score" }, icon: "🌟" },
    score_50k: { title: { de: "Punktejäger III", en: "Score Hunter III" }, desc: { de: "Erreiche 50.000 Score", en: "Reach 50,000 Score" }, icon: "💫" },
    score_100k: { title: { de: "Legende", en: "Legend" }, desc: { de: "Erreiche 100.000 Score", en: "Reach 100,000 Score" }, icon: "👑" },
    score_200k: { title: { de: "Gottgleich", en: "Godlike" }, desc: { de: "Erreiche 200.000 Score", en: "Reach 200,000 Score" }, icon: "🌌" },
    top_1_any: { title: { de: "Die Spitze", en: "The Peak" }, desc: { de: "Sei #1 auf einem beliebigen Leaderboard", en: "Be the top 1 player on any leaderboard" }, icon: "🥇" },
    top_1_all: { title: { de: "Absoluter Herrscher", en: "Absolute Ruler" }, desc: { de: "Sei #1 auf allen Leaderboards", en: "Be the top 1 player on every leaderboard" }, icon: "🏆" }
};

const TRANSLATIONS = {
    de: {
        sub_title: "Geometry Shooter - Überlebe die Wellen!",
        btn_start: "Neues Spiel",
        btn_load: "Spielstand laden",
        btn_settings: "Einstellungen",
        btn_customize: "Anpassen",
        btn_achievements: "Achievements",
        btn_prestige: "Prestige Shop",
        btn_leaderboards: "Leaderboards",
        btn_credits: "Credits",
        pause_title: "Spiel Pausiert",
        btn_resume: "Weiter",
        btn_save: "Spiel Speichern",
        btn_quit: "Hauptmenü",
        confirm_title: "Achtung!",
        confirm_text: "Wollen Sie wirklich ins Hauptmenü? Ungespeicherte Spielstände gehen verloren.",
        btn_yes: "Ja, Spielstand löschen",
        btn_no: "Nein, Spielstand laden",
        settings_title: "Einstellungen",
        label_volume: "Lautstärke:",
        label_music: "Hintergrundmusik:",
        label_lang: "Sprache:",
        btn_back: "Zurück",
        levelup_title: "Level Up! Wähle ein Upgrade",
        shop_title: "Wellen-Shop",
        shop_offers_title: "Shop Angebote",
        shop_inventory_title: "Dein Inventar (Waffen)",
        shop_item_inventory_title: "Dein Inventar (Passiv-Items)",
        btn_next_wave: "Nächste Welle starten ➔",
        btn_restart: "Nochmal Spielen",
        stats_title: "Spieler-Stats",
        stat_hp: "Max HP",
        stat_dmg: "Schaden",
        stat_speed: "Tempo",
        stat_firerate: "Feuerrate",
        stat_regen: "Regen/s",
        stat_armor: "Rüstung",
        stat_crit: "Krit-Chance",
        stat_crit_dmg: "Krit-Schaden",
        stat_magnet: "Magnet",
        stat_money: "Geld-Bonus",
        stat_xp: "XP-Bonus",
        stat_sprint: "Sprint-Bonus",
        stat_range: "Reichweite",
        stat_lifesteal: "Lifesteal",
        stat_pen: "Durchschlag",
        shop_slots: "Waffenslots",
        label_money: "Geld",
        btn_reroll: "Reroll",
        label_type: "Typ",
        label_dmg: "Schaden",
        label_rate: "Feuerrate",
        label_range: "Reichweite",
        label_sell: "Verkaufspreis",
        btn_sell: "Verkaufen",
        type_melee: "Nahkampf",
        type_ranged: "Fernkampf",
        empty_slot: "- Leer -",
        slots_full: "Slots Voll!",
        req_one_weapon: "Mind. 1 Waffe nötig",
        bug_title: "Bug melden",
        btn_send_bug: "Senden",
        btn_close: "Schließen",
        sprint_hint: "Shift = Sprint (+30%)",
        remaining_upgrades: "Verbleibende Upgrades",
        btn_buy: "Kaufen",
        class_title: "Wähle deine Klasse",
        customize_title: "Spieler Anpassen",
        btn_start_game: "Spiel Starten ➔",
        items_full: "Item-Limit erreicht!",
        item_max_stack: "Max 2x kaufbar!",
        achievements_title: "Erfolge & Achievements",
        prestige_title: "Prestige Shop",
        boss_upgrade_title: "Boss-Belohnung gewählt!",
        overwrite_warn_title: "Achtung!",
        overwrite_warn_text: "Gespeicherte Spielstände werden verworfen, sind Sie sich sicher?"
    },
    en: {
        sub_title: "Geometry Shooter - Survive the waves!",
        btn_start: "New Game",
        btn_load: "Load Game",
        btn_settings: "Settings",
        btn_customize: "Customize",
        btn_achievements: "Achievements",
        btn_prestige: "Prestige Shop",
        btn_leaderboards: "Leaderboards",
        btn_credits: "Credits",
        pause_title: "Game Paused",
        btn_resume: "Resume",
        btn_save: "Save Game",
        btn_quit: "Main Menu",
        confirm_title: "Warning!",
        confirm_text: "Do you really want to return to the main menu? Unsaved progress will be lost.",
        btn_yes: "Yes, Delete Save",
        btn_no: "No, Load Save",
        settings_title: "Settings",
        label_volume: "Volume:",
        label_music: "Background Music:",
        label_lang: "Language:",
        btn_back: "Back",
        levelup_title: "Level Up! Choose an Upgrade",
        shop_title: "Wave Shop",
        shop_offers_title: "Shop Offers",
        shop_inventory_title: "Your Inventory (Weapons)",
        shop_item_inventory_title: "Your Inventory (Passive Items)",
        btn_next_wave: "Start Next Wave ➔",
        btn_restart: "Play Again",
        stats_title: "Player Stats",
        stat_hp: "Max HP",
        stat_dmg: "Damage",
        stat_speed: "Speed",
        stat_firerate: "Fire Rate",
        stat_regen: "Regen/s",
        stat_armor: "Armor",
        stat_crit: "Crit Chance",
        stat_crit_dmg: "Crit Damage",
        stat_magnet: "Magnet",
        stat_money: "Money Bonus",
        stat_xp: "XP Bonus",
        stat_sprint: "Sprint Bonus",
        stat_range: "Range",
        stat_lifesteal: "Lifesteal",
        stat_pen: "Penetration",
        shop_slots: "Weapon Slots",
        label_money: "Money",
        btn_reroll: "Reroll",
        label_type: "Type",
        label_dmg: "Damage",
        label_rate: "Fire Rate",
        label_range: "Range",
        label_sell: "Sell Price",
        btn_sell: "Sell",
        type_melee: "Melee",
        type_ranged: "Ranged",
        empty_slot: "- Empty -",
        slots_full: "Slots Full!",
        req_one_weapon: "Min. 1 weapon required",
        bug_title: "Report Bug",
        btn_send_bug: "Send",
        btn_close: "Close",
        sprint_hint: "Shift = Sprint (+30%)",
        remaining_upgrades: "Remaining Upgrades",
        btn_buy: "Buy",
        class_title: "Choose Your Class",
        customize_title: "Customize Player",
        btn_start_game: "Start Game ➔",
        items_full: "Item limit reached!",
        item_max_stack: "Max 2x purchasable!",
        achievements_title: "Achievements",
        prestige_title: "Prestige Shop",
        boss_upgrade_title: "Boss Reward Chosen!",
        overwrite_warn_title: "Warning!",
        overwrite_warn_text: "Saved game data will be discarded, are you sure?"
    }
};

let currentLang = localStorage.getItem(LS_LANG_KEY) || 'de';
let masterVolume = parseFloat(localStorage.getItem(LS_VOL_KEY) || '0.7');
let musicEnabled = localStorage.getItem(LS_MUSIC_KEY) !== 'false';

function getTrans(key) {
    return (TRANSLATIONS[currentLang] && TRANSLATIONS[currentLang][key]) || TRANSLATIONS.de[key] || key;
}

const styleEl = document.createElement('style');
styleEl.textContent = `
    .top-left-credits-btn {
        position: absolute; top: 20px; left: 20px; z-index: 20;
        background: #3d3d5c; color: #fff; border: none; padding: 8px 14px;
        border-radius: 6px; font-weight: bold; cursor: pointer; transition: 0.2s;
        font-size: 0.85rem; box-shadow: 0 4px 10px rgba(0,0,0,0.3);
    }
    .top-left-credits-btn:hover { background: #4e4e75; transform: translateY(-2px); }

    .modal-overlay {
        position: fixed;
        top: 0; left: 0; width: 100vw; height: 100vh;
        background: rgba(10, 10, 20, 0.85);
        backdrop-filter: blur(8px);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 1000;
    }
    .modal-content-box {
        background: rgba(20, 20, 35, 0.95);
        border: 2px solid #3d3d5c;
        border-radius: 12px;
        padding: 24px;
        max-width: 580px;
        width: 90%;
        text-align: center;
        box-shadow: 0 0 20px rgba(0, 0, 0, 0.6);
        z-index: 1001;
        max-height: 85vh;
        overflow-y: auto;
    }
    .color-grid {
        display: grid;
        grid-template-columns: repeat(4, 1fr);
        gap: 12px;
        margin: 20px 0;
    }
    .color-swatch {
        height: 44px;
        border-radius: 8px;
        cursor: pointer;
        border: 2px solid transparent;
        transition: transform 0.15s, border-color 0.15s;
        display: flex;
        align-items: center;
        justify-content: center;
        font-weight: bold;
        color: #fff;
        text-shadow: 0 1px 3px #000;
    }
    .color-swatch:hover { transform: scale(1.08); }
    .color-swatch.selected { border-color: #fff !important; box-shadow: 0 0 10px #fff; }
    .rgb-swatch {
        background: linear-gradient(135deg, red, orange, yellow, green, cyan, blue, violet);
        background-size: 200% 200%;
        animation: rainbowGradient 3s ease infinite;
    }
    .rgb-swatch.locked { opacity: 0.4; cursor: not-allowed; filter: grayscale(80%); }
    @keyframes rainbowGradient {
        0% { background-position: 0% 50%; }
        50% { background-position: 100% 50%; }
        100% { background-position: 0% 50%; }
    }
    .class-selection-box { margin: 15px 0; text-align: center; }
    .class-container { display: flex; justify-content: center; gap: 10px; flex-wrap: wrap; }
    .class-card {
        background: rgba(20, 20, 35, 0.85);
        border: 2px solid #3d3d5c;
        border-radius: 8px;
        padding: 8px;
        width: 110px;
        cursor: pointer;
        transition: transform 0.15s, border-color 0.15s;
        text-align: center;
    }
    .class-card:hover { transform: translateY(-2px); border-color: #00d2d3; }
    .class-card.selected { border-color: #00ff88 !important; background: rgba(0, 255, 136, 0.15); box-shadow: 0 0 10px rgba(0, 255, 136, 0.4); }
    .class-card-icon { font-size: 1.8rem; margin-bottom: 4px; }
    .class-card-title { font-weight: bold; font-size: 0.9rem; color: #fff; }
    .class-card-desc { font-size: 0.7rem; color: #aaa; margin-top: 4px; line-height: 1.1; }

    .lb-filters-container { display: flex; gap: 10px; justify-content: center; margin-bottom: 12px; flex-wrap: wrap; }
    .lb-select-input { padding: 6px 10px; background: #1a1a28; color: #fff; border: 1px solid #3d3d5c; border-radius: 6px; font-size: 0.85rem; }

    .shop-layout { display: flex; gap: 12px; width: 95%; max-width: 980px; max-height: 88vh; margin: 0 auto; box-sizing: border-box; }
    .shop-stats-panel { width: 210px; max-height: 88vh; overflow-y: visible; background: rgba(20, 20, 35, 0.95); border: 2px solid #3d3d5c; border-radius: 10px; padding: 10px; box-sizing: border-box; color: #fff; text-align: left; font-size: 0.8rem; }
    .shop-stats-panel h3 { margin-top: 0; margin-bottom: 8px; color: #00ff88; font-size: 1rem; border-bottom: 1px solid #444; padding-bottom: 4px; }
    .stat-row { display: flex; justify-content: space-between; margin: 4px 0; }
    .stat-label { color: #aaa; }
    .stat-val { color: #00d2d3; font-weight: bold; }
    .shop-main-panel { flex: 1; max-height: 88vh; overflow-y: visible; display: flex; flex-direction: column; gap: 10px; padding-right: 4px; }
    .shop-section-box { background: rgba(20, 20, 35, 0.95); border: 2px solid #3d3d5c; border-radius: 10px; padding: 10px; overflow: visible; }
    .shop-offers-container { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; }
    .shop-offer-card { padding: 8px 10px; margin: 0; }
    .shop-offer-card h4 { margin: 0 0 4px 0; font-size: 0.95rem; }
    .shop-offer-card p { margin: 0 0 6px 0; font-size: 0.78rem; }
    .shop-inv-slot { position: relative; cursor: pointer; overflow: visible; }
    .shop-inv-slot.pinned { border-color: #00ff88 !important; box-shadow: 0 0 10px rgba(0, 255, 136, 0.5); }
    .shop-item-grid { display: flex; flex-wrap: wrap; gap: 8px; min-height: 40px; align-items: center; overflow: visible; }
    .shop-item-slot { position: relative; width: 42px; height: 42px; background: rgba(10, 10, 25, 0.8); border: 2px solid #00d2d3; border-radius: 8px; display: flex; align-items: center; justify-content: center; font-size: 1.3rem; cursor: pointer; transition: transform 0.15s, border-color 0.15s; overflow: visible; }
    .shop-item-slot:hover { transform: scale(1.08); border-color: #00ff88; }
    .shop-item-slot:hover .weapon-tooltip { display: block !important; opacity: 1 !important; visibility: visible !important; }
    
    .weapon-tooltip {
        display: none;
        position: absolute;
        bottom: 110%;
        left: 50%;
        transform: translateX(-50%);
        background: rgba(15, 15, 25, 0.98);
        border: 2px solid #00d2d3;
        border-radius: 8px;
        padding: 10px;
        width: 190px;
        color: #fff;
        text-align: left;
        font-size: 0.75rem;
        box-shadow: 0 4px 20px rgba(0,0,0,0.9);
        z-index: 99999;
        pointer-events: none;
    }
    .weapon-tooltip.visible-tooltip { display: block !important; opacity: 1 !important; visibility: visible !important; pointer-events: auto !important; }
    
    .menu-tooltip-wrapper {
        position: relative;
        display: inline-block;
        overflow: visible !important;
    }
    .menu-tooltip-wrapper:hover .weapon-tooltip {
        display: block !important;
        z-index: 99999;
    }

    #achievement-popup-container {
        position: fixed;
        bottom: 20px;
        right: 20px;
        display: flex;
        flex-direction: column;
        gap: 10px;
        z-index: 999999;
        pointer-events: none;
    }
    .ach-toast {
        background: rgba(20, 20, 35, 0.95);
        border: 2px solid #ffd700;
        border-radius: 10px;
        padding: 12px 16px;
        display: flex;
        align-items: center;
        gap: 12px;
        box-shadow: 0 5px 25px rgba(0,0,0,0.8);
        animation: slideInRight 0.3s ease, fadeOut 0.5s ease 3.5s forwards;
        max-width: 320px;
        pointer-events: auto;
    }
    @keyframes slideInRight {
        from { transform: translateX(120%); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
    }
    @keyframes fadeOut {
        from { opacity: 1; transform: translateX(0); }
        to { opacity: 0; transform: translateX(50px); }
    }
    .ach-toast-icon { font-size: 2rem; }
    .ach-toast-title { font-weight: bold; color: #ffd700; font-size: 0.9rem; margin: 0 0 2px 0; }
    .ach-toast-desc { font-size: 0.75rem; color: #ccc; margin: 0; }

    .ach-grid {
        display: grid;
        grid-template-columns: 1fr;
        gap: 8px;
        margin-top: 15px;
        text-align: left;
    }
    .ach-item {
        background: rgba(15, 15, 25, 0.8);
        border: 1px solid #3d3d5c;
        border-radius: 8px;
        padding: 10px 12px;
        display: flex;
        align-items: center;
        gap: 12px;
    }
    .ach-item.unlocked { border-color: #ffd700; background: rgba(255, 215, 0, 0.08); }
    .ach-item-icon { font-size: 1.8rem; opacity: 0.4; }
    .ach-item.unlocked .ach-item-icon { opacity: 1; }
    .ach-item-info h5 { margin: 0 0 2px 0; font-size: 0.9rem; color: #aaa; }
    .ach-item.unlocked .ach-item-info h5 { color: #ffd700; }
    .ach-item-info p { margin: 0; font-size: 0.75rem; color: #777; }
    .ach-item.unlocked .ach-item-info p { color: #ddd; }
`;
document.head.appendChild(styleEl);

const achToastContainer = document.createElement('div');
achToastContainer.id = 'achievement-popup-container';
document.body.appendChild(achToastContainer);

const startScreen = document.getElementById('start-screen');
const pauseScreen = document.getElementById('pause-screen');
const confirmScreen = document.getElementById('confirm-screen');
const settingsScreen = document.getElementById('settings-screen');
const bugScreen = document.getElementById('bug-screen');
const gameOverScreen = document.getElementById('game-over-screen');
const levelUpScreen = document.getElementById('level-up-screen');
const shopScreen = document.getElementById('shop-screen');
const hud = document.getElementById('hud');

const nameInput = document.getElementById('player-name');
const startBtn = document.getElementById('start-btn');
const loadBtn = document.getElementById('load-btn');
const resumeBtn = document.getElementById('resume-btn');
const saveBtn = document.getElementById('save-btn');
const quitBtn = document.getElementById('quit-btn');
const confirmYesBtn = document.getElementById('confirm-yes-btn');
const confirmNoBtn = document.getElementById('confirm-no-btn');
const menuSettingsBtn = document.getElementById('menu-settings-btn');
const pauseSettingsBtn = document.getElementById('pause-settings-btn');
const closeSettingsBtn = document.getElementById('close-settings-btn');
const volumeSlider = document.getElementById('volume-slider');
const musicToggle = document.getElementById('music-toggle');
const langSelect = document.getElementById('lang-select');
const restartBtn = document.getElementById('restart-btn');

const bugText = document.getElementById('bug-text');
const sendBugBtn = document.getElementById('send-bug-btn');
const closeBugBtn = document.getElementById('close-bug-btn');

const hpText = document.getElementById('hp-text');
const hpBar = document.getElementById('hp-bar');
const xpBar = document.getElementById('xp-bar');
const levelDisplay = document.getElementById('level-display');
const moneyDisplay = document.getElementById('money-display');
const waveDisplay = document.getElementById('wave-display');
const enemiesLeftDisplay = document.getElementById('enemies-left-display');
const scoreDisplay = document.getElementById('score-display');
const scorePlus = document.getElementById('score-plus');
const weaponDisplay = document.getElementById('weapon-display');
const finalStats = document.getElementById('final-stats');
const upgradeContainer = document.getElementById('upgrade-container');
const levelupSubtitle = document.getElementById('levelup-subtitle');

let shopMoneyDisplay, shopSlotsText, shopOffersContainer, shopInventoryGrid, shopItemGrid, rerollBtn, nextWaveBtn;

let selectedClassId = 'circle';
let classModalEl = null;
let customizeModalEl = null;
let achievementsModalEl = null;
let prestigeModalEl = null;
let creditsModalEl = null;
let leaderboardModalEl = null;
let bossUpgradeModalEl = null;
let overwriteModalEl = null;

let cachedScores = [];
let waveTookDamageThisWave = false;
let wavePurchasedAnythingThisWave = false;

const CLASSES = {
    circle: {
        id: 'circle', icon: '🔴',
        name: { de: 'Kreis', en: 'Circle' },
        desc: { de: 'Standard-Klasse ohne Vor- oder Nachteile.', en: 'Standard class without pros or cons.' },
        apply: (p) => {}
    },
    triangle: {
        id: 'triangle', icon: '🔺',
        name: { de: 'Dreieck', en: 'Triangle' },
        desc: { de: '+1 Waffenslot, +4 Item-Slots, 0% Krit-Chance.', en: '+1 Weapon slot, +4 Item slots, 0% Crit chance.' },
        apply: (p) => { p.maxWeaponSlots += 1; p.critChance = 0; p.isCritLocked = true; p.itemLimitBonus = (p.itemLimitBonus || 0) + 4; }
    },
    square: {
        id: 'square', icon: '🟦',
        name: { de: 'Viereck', en: 'Square' },
        desc: { de: '+50% XP, -35% Geld-Drop, +5 HP/s Regen.', en: '+50% XP, -35% Money drop, +5 HP/s Regen.' },
        apply: (p) => { p.xpMult += 0.50; p.moneyMult -= 0.35; p.hpRegen += 5; }
    },
    hexagon: {
        id: 'hexagon', icon: '🛑',
        name: { de: 'Sechseck', en: 'Hexagon' },
        desc: { de: '+25% Krit-Chance, -50% Krit-Schaden, -15% Reichweite.', en: '+25% Crit chance, -50% Crit damage, -15% Range.' },
        apply: (p) => { p.critChance += 0.25; p.critDamageMult -= 0.50; p.rangeMult -= 0.15; }
    }
};

function unlockAchievement(achKey) {
    if (unlockedAchievements[achKey]) return;
    unlockedAchievements[achKey] = true;
    localStorage.setItem(LS_ACHIEVEMENTS_KEY, JSON.stringify(unlockedAchievements));

    const def = ACHIEVEMENTS_DEF[achKey];
    if (!def) return;
    const title = typeof def.title === 'object' ? (def.title[currentLang] || def.title.de) : def.title;
    const desc = typeof def.desc === 'object' ? (def.desc[currentLang] || def.desc.de) : def.desc;

    const toast = document.createElement('div');
    toast.className = 'ach-toast';
    toast.innerHTML = `
        <div class="ach-toast-icon">${def.icon}</div>
        <div>
            <p class="ach-toast-title">Achievement Freigeschaltet!</p>
            <p style="font-weight:bold; color:#fff; font-size:0.8rem; margin:0 0 2px 0;">${title}</p>
            <p class="ach-toast-desc">${desc}</p>
        </div>
    `;
    achToastContainer.appendChild(toast);
    setTimeout(() => toast.remove(), 4000);
}

function checkAchievementsOnWaveEnd() {
    if (currentWave === 1) unlockAchievement('w1_survived');
    if (currentWave === 5 && !waveTookDamageThisWave) unlockAchievement('w5_no_damage');
    if (currentWave === 5 && !wavePurchasedAnythingThisWave) unlockAchievement('w5_no_purchase');

    if (player && player.classId) {
        if (currentWave >= 5) unlockAchievement(`survive_wave_5_${player.classId}`);
        if (currentWave >= 10) unlockAchievement(`survive_wave_10_${player.classId}`);
        if (currentWave >= 15) unlockAchievement(`survive_wave_15_${player.classId}`);
        if (currentWave >= 20) unlockAchievement(`survive_wave_20_${player.classId}`);
        if (currentWave >= 25) unlockAchievement(`survive_wave_25_${player.classId}`);
        if (currentWave >= 30) unlockAchievement(`survive_wave_30_${player.classId}`);
    }
}

function checkAchievementsOnScore(score) {
    if (score >= 10000) unlockAchievement('score_10k');
    if (score >= 25000) unlockAchievement('score_25k');
    if (score >= 50000) unlockAchievement('score_50k');
    if (score >= 100000) unlockAchievement('score_100k');
    if (score >= 200000) unlockAchievement('score_200k');
}

function openAchievementsModal() {
    if (achievementsModalEl) achievementsModalEl.remove();

    const achHtml = Object.entries(ACHIEVEMENTS_DEF).map(([key, def]) => {
        const isUnlocked = !!unlockedAchievements[key];
        const title = typeof def.title === 'object' ? (def.title[currentLang] || def.title.de) : def.title;
        const desc = typeof def.desc === 'object' ? (def.desc[currentLang] || def.desc.de) : def.desc;
        return `
            <div class="ach-item ${isUnlocked ? 'unlocked' : ''}">
                <div class="ach-item-icon">${def.icon}</div>
                <div class="ach-item-info">
                    <h5>${title} ${isUnlocked ? '✓' : '🔒'}</h5>
                    <p>${desc}</p>
                </div>
            </div>
        `;
    }).join('');

    achievementsModalEl = document.createElement('div');
    achievementsModalEl.className = 'modal-overlay';
    achievementsModalEl.innerHTML = `
        <div class="modal-content-box">
            <h2 style="color:#ffd700; margin-top:0;">🏆 ${getTrans('achievements_title')}</h2>
            <div class="ach-grid">
                ${achHtml}
            </div>
            <button id="close-ach-btn" class="btn btn-primary" style="width:100%; margin-top:15px;">${getTrans('btn_back')}</button>
        </div>
    `;
    document.body.appendChild(achievementsModalEl);

    document.getElementById('close-ach-btn').onclick = () => {
        sounds.playClick();
        achievementsModalEl.remove();
    };
}

function openPrestigeModal() {
    if (prestigeModalEl) prestigeModalEl.remove();

    const hasDamageUpgrade = prestigeData.upgrades && prestigeData.upgrades.damage;

    prestigeModalEl = document.createElement('div');
    prestigeModalEl.className = 'modal-overlay';
    prestigeModalEl.innerHTML = `
        <div class="modal-content-box">
            <h2 style="color:#00ff88; margin-top:0;">⭐ ${getTrans('prestige_title')}</h2>
            <p style="color:#ccc; font-size:0.85rem;">Prestige-Punkte: <strong style="color:#ffd700;">${prestigeData.points || 0}</strong></p>
            <div style="text-align:left; margin:15px 0; font-size:0.85rem; color:#aaa;">
                <p>Überlebe Welle 20, um 5 Prestige-Punkte zu erhalten!</p>
                <div style="background:rgba(15,15,25,0.8); border:1px solid #3d3d5c; border-radius:8px; padding:10px; margin-top:10px;">
                    <div style="display:flex; justify-content:space-between; align-items:center;">
                        <div>
                            <strong style="color:#fff;">Permanenter Schaden (+5%)</strong>
                            <p style="font-size:0.75rem; color:#888; margin:2px 0 0 0;">Gibt einmalig +5% Schaden auf jeden Run (sofern Prestige-Upgrades im Klassenauswähler aktiviert sind).</p>
                        </div>
                        <button class="btn btn-primary" style="padding:6px 12px; font-size:0.75rem; width:auto;" id="buy-prest-dmg" ${hasDamageUpgrade ? 'disabled' : ''}>
                            ${hasDamageUpgrade ? 'Gekauft ✓' : 'Kaufen (5 Pkt)'}
                        </button>
                    </div>
                </div>
            </div>
            <button id="close-prestige-btn" class="btn btn-secondary" style="width:100%; margin-top:10px;">${getTrans('btn_back')}</button>
        </div>
    `;
    document.body.appendChild(prestigeModalEl);

    document.getElementById('close-prestige-btn').onclick = () => {
        sounds.playClick();
        prestigeModalEl.remove();
    };

    const buyBtn = document.getElementById('buy-prest-dmg');
    if (buyBtn && !hasDamageUpgrade) {
        buyBtn.onclick = () => {
            if ((prestigeData.points || 0) >= 5) {
                prestigeData.points -= 5;
                if (!prestigeData.upgrades) prestigeData.upgrades = {};
                prestigeData.upgrades.damage = true;
                localStorage.setItem(LS_PRESTIGE_KEY, JSON.stringify(prestigeData));
                sounds.playClick();
                openPrestigeModal();
            } else {
                alert('Nicht genug Prestige-Punkte! Du benötigst 5 Punkte (erreiche Welle 20).');
            }
        };
    }
}

function openCreditsModal() {
    if (creditsModalEl) creditsModalEl.remove();

    creditsModalEl = document.createElement('div');
    creditsModalEl.className = 'modal-overlay';
    creditsModalEl.innerHTML = `
        <div class="modal-content-box">
            <h2 style="color:#00d2d3; margin-top:0;">📜 Credits</h2>
            <div style="margin:20px 0; font-size:0.9rem; color:#ccc; line-height:1.6; text-align:center;">
                <p><strong style="color:#00ff88;">Geometry Shooter</strong></p>
                <p>Version: ${GAME_VERSION}</p>
                <hr style="border-color:#3d3d5c; margin:15px 0;">
                <p><strong>Beta Testers:</strong><br><span style="color:#ffd700;">EinsPepelino</span></p>
                <p style="margin-top:10px;"><strong>Developer & Assistant:</strong><br><span style="color:#00d2d3;">Google Gemini</span></p>
            </div>
            <button id="close-credits-btn" class="btn btn-primary" style="width:100%;">${getTrans('btn_back')}</button>
        </div>
    `;
    document.body.appendChild(creditsModalEl);

    document.getElementById('close-credits-btn').onclick = () => {
        sounds.playClick();
        creditsModalEl.remove();
    };
}

function openLeaderboardModal() {
    if (leaderboardModalEl) leaderboardModalEl.remove();

    leaderboardModalEl = document.createElement('div');
    leaderboardModalEl.className = 'modal-overlay';
    leaderboardModalEl.innerHTML = `
        <div class="modal-content-box" style="max-width:680px;">
            <h2 style="color:#ffd700; margin-top:0;">🏆 Leaderboards 🏆</h2>
            <div class="lb-filters-container">
                <select id="lb-filter-prestige" class="lb-select-input">
                    <option value="all">Alle Upgrades (Mit & Ohne Prestige)</option>
                    <option value="with">Mit Prestige Upgrades</option>
                    <option value="without">Ohne Prestige Upgrades</option>
                </select>
                <select id="lb-filter-class" class="lb-select-input">
                    <option value="all">Alle Klassen</option>
                    <option value="circle">🔴 Kreis</option>
                    <option value="triangle">🔺 Dreieck</option>
                    <option value="square">🟦 Viereck</option>
                    <option value="hexagon">🛑 Sechseck</option>
                </select>
            </div>
            <div id="lb-modal-content" class="leaderboard-box" style="margin-top:10px;">
                <ul id="modal-leaderboard-list" class="leaderboard-list" style="max-height:300px;"></ul>
            </div>
            <button id="close-lb-btn" class="btn btn-primary" style="width:100%; margin-top:15px;">${getTrans('btn_back')}</button>
        </div>
    `;
    document.body.appendChild(leaderboardModalEl);

    const updateView = () => renderOverhauledLeaderboard('modal-leaderboard-list', cachedScores);

    document.getElementById('lb-filter-prestige').onchange = updateView;
    document.getElementById('lb-filter-class').onchange = updateView;
    document.getElementById('close-lb-btn').onclick = () => { sounds.playClick(); leaderboardModalEl.remove(); };

    renderOverhauledLeaderboard('modal-leaderboard-list', cachedScores);
}

function renderOverhauledLeaderboard(elementId, scores) {
    const list = document.getElementById(elementId);
    if (!list) return;

    const prestFilter = document.getElementById('lb-filter-prestige')?.value || 'all';
    const classFilter = document.getElementById('lb-filter-class')?.value || 'all';

    let filtered = (Array.isArray(scores) ? scores : []).filter(entry => {
        if (prestFilter === 'with' && entry.withPrestige === false) return false;
        if (prestFilter === 'without' && entry.withPrestige === true) return false;
        if (classFilter !== 'all' && entry.classId !== classFilter) return false;
        return true;
    });

    list.innerHTML = '';
    if (filtered.length === 0) {
        list.innerHTML = '<li style="justify-content:center;"><span>Keine Einträge für diese Filter</span></li>';
        return;
    }

    filtered.forEach((entry, idx) => {
        const li = document.createElement('li');
        const waveInfo = entry.wave ? `Welle ${entry.wave}` : '';
        const classIcon = CLASSES[entry.classId]?.icon || '🔴';
        const prestTag = entry.withPrestige ? '<span style="color:#00ff88; font-size:0.7rem;">[Prestige]</span>' : '<span style="color:#aaa; font-size:0.7rem;">[No-Prestige]</span>';

        li.className = 'menu-tooltip-wrapper';
        li.innerHTML = `
            <span>#${idx + 1} ${classIcon} <strong>${entry.name || 'Anonym'}</strong> ${prestTag} <span class="leaderboard-details">(${waveInfo})</span></span>
            <span><strong style="color:#ffd700;">${entry.score || 0} pts</strong></span>
            <div class="weapon-tooltip">
                <h4 style="margin:0 0 4px 0; color:#ffd700;">Details</h4>
                <p style="margin:0;">Klasse: ${entry.classId || 'circle'}</p>
                <p style="margin:0;">Zeit: ${entry.time || '00:00'}</p>
                <p style="margin:0;">Prestige: ${entry.withPrestige ? 'Aktiviert' : 'Deaktiviert'}</p>
                <p style="margin:2px 0 0 0; color:#00d2d3; font-weight:bold;">${entry.version || GAME_VERSION}</p>
            </div>
        `;
        list.appendChild(li);
    });
}

function injectMainMenuButtons() {
    if (!startScreen) return;

    if (!document.getElementById('credits-top-btn')) {
        const credBtn = document.createElement('button');
        credBtn.id = 'credits-top-btn';
        credBtn.className = 'top-left-credits-btn';
        credBtn.textContent = '📜 Credits';
        credBtn.onclick = () => { sounds.playClick(); openCreditsModal(); };
        startScreen.appendChild(credBtn);
    }

    let menuBtnContainer = startScreen.querySelector('.menu-buttons') || startScreen.querySelector('.button-group');
    if (!menuBtnContainer) {
        menuBtnContainer = startBtn.parentNode;
    }

    if (!document.getElementById('customize-btn')) {
        const custBtn = document.createElement('button');
        custBtn.id = 'customize-btn';
        custBtn.className = 'btn';
        custBtn.style.background = '#a55eea';
        custBtn.style.color = '#fff';
        custBtn.textContent = getTrans('btn_customize');
        custBtn.onclick = () => { sounds.playClick(); openCustomizeModal(); };
        menuBtnContainer.insertBefore(custBtn, startBtn.nextSibling);
    }

    if (!document.getElementById('menu-lb-btn')) {
        const lbBtn = document.createElement('button');
        lbBtn.id = 'menu-lb-btn';
        lbBtn.className = 'btn btn-secondary';
        lbBtn.textContent = '🏆 Leaderboards 🏆';
        lbBtn.onclick = () => { sounds.playClick(); openLeaderboardModal(); };
        menuBtnContainer.appendChild(lbBtn);
    }

    if (!document.getElementById('menu-ach-btn')) {
        const achBtn = document.createElement('button');
        achBtn.id = 'menu-ach-btn';
        achBtn.className = 'btn';
        achBtn.style.background = '#1e90ff';
        achBtn.style.color = '#fff';
        achBtn.textContent = getTrans('btn_achievements');
        achBtn.onclick = () => { sounds.playClick(); openAchievementsModal(); };
        menuBtnContainer.appendChild(achBtn);
    }

    if (!document.getElementById('menu-prestige-btn')) {
        const prestBtn = document.createElement('button');
        prestBtn.id = 'menu-prestige-btn';
        prestBtn.className = 'btn';
        prestBtn.style.background = '#ff9f43';
        prestBtn.style.color = '#0f0f15';
        prestBtn.textContent = getTrans('btn_prestige');
        prestBtn.onclick = () => { sounds.playClick(); openPrestigeModal(); };
        menuBtnContainer.appendChild(prestBtn);
    }
}

function injectPauseMenuButton() {
    if (!pauseScreen) return;
    let pauseBtnContainer = pauseScreen.querySelector('.menu-buttons') || pauseScreen.querySelector('.button-group');
    if (!pauseBtnContainer && resumeBtn) {
        pauseBtnContainer = resumeBtn.parentNode;
    }
    if (pauseBtnContainer && !document.getElementById('pause-ach-btn')) {
        const achBtn = document.createElement('button');
        achBtn.id = 'pause-ach-btn';
        achBtn.className = 'btn';
        achBtn.style.background = '#1e90ff';
        achBtn.style.color = '#fff';
        achBtn.textContent = getTrans('btn_achievements');
        achBtn.onclick = () => { sounds.playClick(); openAchievementsModal(); };
        pauseBtnContainer.insertBefore(achBtn, saveBtn);
    }
}

function updatePauseStatsView() {
    const statsBox = document.getElementById('pause-stats-view');
    if (!statsBox || !player) return;

    const critDmg = Math.round(((player.critDamageMult || 2.0)) * 100);
    const sprintDmg = Math.round((player.sprintBonus || 0.30) * 100);
    const rangeVal = Math.round((player.rangeMult || 1.0) * 100);
    const lifestealVal = ((player.lifesteal || 0) * 100).toFixed(1);

    statsBox.innerHTML = `
        <h3 style="margin-top: 0; margin-bottom: 8px; color: #00ff88; font-size: 1rem; border-bottom: 1px solid #444; padding-bottom: 4px;">${getTrans('stats_title')}</h3>
        <div class="stat-row"><span class="stat-label">${getTrans('stat_hp')}:</span><span class="stat-val">${player.maxHp}</span></div>
        <div class="stat-row"><span class="stat-label">${getTrans('stat_dmg')}:</span><span class="stat-val">+${Math.round((player.damageMult - 1) * 100)}%</span></div>
        <div class="stat-row"><span class="stat-label">${getTrans('stat_speed')}:</span><span class="stat-val">+${Math.round((player.speedMult - 1) * 100)}%</span></div>
        <div class="stat-row"><span class="stat-label">${getTrans('stat_firerate')}:</span><span class="stat-val">+${Math.round((player.fireRateMult - 1) * 100)}%</span></div>
        <div class="stat-row"><span class="stat-label">${getTrans('stat_lifesteal')}:</span><span class="stat-val">${lifestealVal}%</span></div>
        <div class="stat-row"><span class="stat-label">${getTrans('stat_pen')}:</span><span class="stat-val">+${player.bulletPenetration || 0}</span></div>
        <div class="stat-row"><span class="stat-label">${getTrans('stat_regen')}:</span><span class="stat-val">${player.hpRegen}</span></div>
        <div class="stat-row"><span class="stat-label">${getTrans('stat_armor')}:</span><span class="stat-val">${Math.round(player.armor * 100)}%</span></div>
        <div class="stat-row"><span class="stat-label">${getTrans('stat_crit')}:</span><span class="stat-val">${Math.round(player.critChance * 100)}%</span></div>
        <div class="stat-row"><span class="stat-label">${getTrans('stat_crit_dmg')}:</span><span class="stat-val">${critDmg}%</span></div>
        <div class="stat-row"><span class="stat-label">${getTrans('stat_range')}:</span><span class="stat-val">${rangeVal}%</span></div>
        <div class="stat-row"><span class="stat-label">${getTrans('stat_sprint')}:</span><span class="stat-val">+${sprintDmg}%</span></div>
        <div class="stat-row"><span class="stat-label">${getTrans('stat_magnet')}:</span><span class="stat-val">+${Math.round((player.pickupRangeMult - 1) * 100)}%</span></div>
        <div class="stat-row"><span class="stat-label">${getTrans('stat_money')}:</span><span class="stat-val">${Math.round((player.moneyMult - 1) * 100)}%</span></div>
        <div class="stat-row"><span class="stat-label">${getTrans('stat_xp')}:</span><span class="stat-val">+${Math.round((player.xpMult - 1) * 100)}%</span></div>
    `;
}

function openOverwriteConfirmModal(onConfirm) {
    if (overwriteModalEl) overwriteModalEl.remove();

    overwriteModalEl = document.createElement('div');
    overwriteModalEl.className = 'modal-overlay';
    overwriteModalEl.innerHTML = `
        <div class="modal-content-box">
            <h2 style="color: #ff4757; margin-top:0;">${getTrans('overwrite_warn_title')}</h2>
            <p style="color:#ccc; margin: 15px 0;">${getTrans('overwrite_warn_text')}</p>
            <div style="display:flex; justify-content:space-between; gap:10px;">
                <button id="overwrite-no-btn" class="btn btn-neutral">${getTrans('btn_no')}</button>
                <button id="overwrite-yes-btn" class="btn btn-secondary">${getTrans('btn_yes')}</button>
            </div>
        </div>
    `;
    document.body.appendChild(overwriteModalEl);

    document.getElementById('overwrite-no-btn').onclick = () => {
        sounds.playClick();
        overwriteModalEl.remove();
    };

    document.getElementById('overwrite-yes-btn').onclick = () => {
        sounds.playClick();
        overwriteModalEl.remove();
        onConfirm();
    };
}

function openClassSelectModal() {
    if (classModalEl) classModalEl.remove();

    const hasPrestigeUpgrades = !!(prestigeData.upgrades && Object.keys(prestigeData.upgrades).length > 0);
    if (!hasPrestigeUpgrades) usePrestigeUpgrades = false;

    classModalEl = document.createElement('div');
    classModalEl.className = 'modal-overlay';
    classModalEl.innerHTML = `
        <div class="modal-content-box">
            <h2 style="color:#00ff88; margin-top:0;">${getTrans('class_title')}</h2>
            <div class="class-container" style="margin: 20px 0;">
                ${Object.values(CLASSES).map(c => `
                    <div class="class-card ${c.id === selectedClassId ? 'selected' : ''}" data-class="${c.id}">
                        <div class="class-card-icon">${c.icon}</div>
                        <div class="class-card-title">${typeof c.name === 'object' ? (c.name[currentLang] || c.name.de) : c.name}</div>
                        <div class="class-card-desc">${typeof c.desc === 'object' ? (c.desc[currentLang] || c.desc.de) : c.desc}</div>
                    </div>
                `).join('')}
            </div>
            
            <div style="background:rgba(15,15,25,0.7); padding:10px; border-radius:8px; margin:15px 0; border:1px solid #3d3d5c;">
                <label style="cursor:${hasPrestigeUpgrades ? 'pointer' : 'not-allowed'}; display:flex; align-items:center; justify-content:center; gap:8px; font-size:0.9rem; color:${hasPrestigeUpgrades ? '#ffd700' : '#888'};">
                    <input type="checkbox" id="prestige-toggle-checkbox" ${usePrestigeUpgrades ? 'checked' : ''} ${!hasPrestigeUpgrades ? 'disabled' : ''} style="width:18px; height:18px;">
                    Prestige Upgrades aktivieren
                </label>
                ${!hasPrestigeUpgrades ? '<p style="color:#ff4757; font-size:0.75rem; margin-top:4px;">(Kaufe zuerst Upgrades im Prestige Shop!)</p>' : ''}
            </div>

            <div style="display:flex; justify-content:space-between; gap:10px; margin-top:15px;">
                <button id="cancel-class-btn" class="btn btn-secondary">${getTrans('btn_back')}</button>
                <button id="confirm-start-btn" class="btn btn-primary">${getTrans('btn_start_game')}</button>
            </div>
        </div>
    `;
    document.body.appendChild(classModalEl);

    classModalEl.querySelectorAll('.class-card').forEach(card => {
        card.onclick = () => {
            sounds.playClick();
            selectedClassId = card.getAttribute('data-class');
            classModalEl.querySelectorAll('.class-card').forEach(c => c.classList.remove('selected'));
            card.classList.add('selected');
        };
    });

    document.getElementById('cancel-class-btn').onclick = () => { sounds.playClick(); classModalEl.remove(); };
    document.getElementById('confirm-start-btn').onclick = () => {
        sounds.playClick();
        const chk = document.getElementById('prestige-toggle-checkbox');
        usePrestigeUpgrades = chk ? chk.checked : false;
        classModalEl.remove();
        launchNewGame();
    };
}

function openCustomizeModal() {
    if (customizeModalEl) customizeModalEl.remove();

    customizeModalEl = document.createElement('div');
    customizeModalEl.className = 'modal-overlay';
    
    let colorHtml = COLOR_PALETTE.map(c => `
        <div class="color-swatch ${playerColor === c.id ? 'selected' : ''}" style="background-color:${c.id};" data-color="${c.id}"></div>
    `).join('');

    const rgbSelected = playerColor === 'rgb';
    if (isRgbUnlocked) {
        colorHtml += `<div class="color-swatch rgb-swatch ${rgbSelected ? 'selected' : ''}" data-color="rgb">DISCO</div>`;
    } else {
        colorHtml += `<div class="color-swatch rgb-swatch locked" title="Erreiche Welle 15 zum Freischalten">🔒 W15</div>`;
    }

    customizeModalEl.innerHTML = `
        <div class="modal-content-box">
            <h2 style="color:#00d2d3; margin-top:0;">${getTrans('customize_title')}</h2>
            <div class="color-grid">${colorHtml}</div>
            <button id="close-customize-btn" class="btn btn-primary" style="width:100%; margin-top:10px;">${getTrans('btn_back')}</button>
        </div>
    `;
    document.body.appendChild(customizeModalEl);

    customizeModalEl.querySelectorAll('.color-swatch').forEach(swatch => {
        if (swatch.classList.contains('locked')) return;
        swatch.onclick = () => {
            sounds.playClick();
            playerColor = swatch.getAttribute('data-color');
            localStorage.setItem(LS_COLOR_KEY, playerColor);
            customizeModalEl.querySelectorAll('.color-swatch').forEach(s => s.classList.remove('selected'));
            swatch.classList.add('selected');
        };
    });

    document.getElementById('close-customize-btn').onclick = () => { sounds.playClick(); customizeModalEl.remove(); };
}

function setupShopDOM() {
    if (!shopScreen) return;
    let layout = shopScreen.querySelector('.shop-layout');
    if (!layout) {
        shopScreen.innerHTML = `
            <div class="shop-layout">
                <div id="shop-stats-panel" class="shop-stats-panel"></div>
                <div class="shop-main-panel">
                    <div class="shop-section-box">
                        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:6px;">
                            <h3 id="shop-offers-heading" style="margin:0; color:#ffd700; font-size:1rem;">${getTrans('shop_offers_title')}</h3>
                            <button id="reroll-btn" class="btn btn-secondary" style="padding:4px 10px; font-size:0.8rem;"></button>
                        </div>
                        <div id="shop-offers" class="shop-offers-container"></div>
                    </div>
                    <div class="shop-section-box">
                        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:6px;">
                            <h3 id="shop-inv-heading" style="margin:0; color:#00ff88; font-size:1rem;">${getTrans('shop_inventory_title')}</h3>
                            <span id="shop-slots-text" style="color:#aaa; font-size:0.8rem;"></span>
                        </div>
                        <div id="shop-inventory-grid" class="shop-inventory-grid"></div>
                    </div>
                    <div class="shop-section-box">
                        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:6px;">
                            <h3 id="shop-items-heading" style="margin:0; color:#00d2d3; font-size:1rem;">${getTrans('shop_item_inventory_title')}</h3>
                            <span id="shop-items-limit-text" style="color:#aaa; font-size:0.8rem;"></span>
                        </div>
                        <div id="shop-item-grid" class="shop-item-grid"></div>
                    </div>
                    <div style="display:flex; justify-content:space-between; align-items:center; margin-top:2px;">
                        <div style="font-size:0.95rem;"><span id="shop-money-label">${getTrans('label_money')}:</span> $<span id="shop-money-display" style="color:#ffd700; font-weight:bold;">0</span></div>
                        <button id="next-wave-btn" class="btn btn-primary" style="padding:8px 16px;">${getTrans('btn_next_wave')}</button>
                    </div>
                </div>
            </div>
        `;
    }
    shopMoneyDisplay = document.getElementById('shop-money-display');
    shopSlotsText = document.getElementById('shop-slots-text');
    shopOffersContainer = document.getElementById('shop-offers');
    shopInventoryGrid = document.getElementById('shop-inventory-grid');
    shopItemGrid = document.getElementById('shop-item-grid');
    rerollBtn = document.getElementById('reroll-btn');
    nextWaveBtn = document.getElementById('next-wave-btn');

    if (rerollBtn) rerollBtn.onclick = handleReroll;
    if (nextWaveBtn) {
        nextWaveBtn.onclick = () => {
            sounds.playClick();
            initWave(currentWave + 1);
            shopScreen.classList.add('hidden');
            hud.classList.remove('hidden');
            gameState = 'PLAYING';
            lastTime = performance.now();
            requestAnimationFrame(gameLoop);
        };
    }
}

const WEAPON_ICONS = {
    pistol: '🔫', smg: '⚡', shotgun: '💥', assault_rifle: '🎯',
    plasma_rifle: '🔮', rocket_launcher: '🚀', sniper_rifle: '🔭', knife: '🗡️', machete: '🔪', katana: '⚔️',
    chainsaw: '🪚', totengraeber: '🔥', blitzficker: '⚡'
};

class SoundManager {
    constructor() { this.ctx = null; this.bgmTimer = null; this.bgmNoteIndex = 0; }
    init() {
        if (!this.ctx) this.ctx = new (window.AudioContext || window.webkitAudioContext)();
        if (this.ctx.state === 'suspended') this.ctx.resume();
    }
    playShoot() {
        if (!this.ctx || masterVolume <= 0) return;
        const osc = this.ctx.createOscillator(); const gain = this.ctx.createGain();
        osc.type = 'triangle'; osc.frequency.setValueAtTime(450, this.ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(80, this.ctx.currentTime + 0.08);
        gain.gain.setValueAtTime(0.15 * masterVolume, this.ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, this.ctx.currentTime + 0.08);
        osc.connect(gain); gain.connect(this.ctx.destination); osc.start(); osc.stop(this.ctx.currentTime + 0.08);
    }
    playLaserShoot() {
        if (!this.ctx || masterVolume <= 0) return;
        const osc = this.ctx.createOscillator(); const gain = this.ctx.createGain();
        osc.type = 'sine'; osc.frequency.setValueAtTime(900, this.ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(300, this.ctx.currentTime + 0.08);
        gain.gain.setValueAtTime(0.12 * masterVolume, this.ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, this.ctx.currentTime + 0.08);
        osc.connect(gain); gain.connect(this.ctx.destination); osc.start(); osc.stop(this.ctx.currentTime + 0.08);
    }
    playExplosion() {
        if (!this.ctx || masterVolume <= 0) return;
        const osc = this.ctx.createOscillator(); const gain = this.ctx.createGain();
        osc.type = 'sawtooth'; osc.frequency.setValueAtTime(120, this.ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(20, this.ctx.currentTime + 0.35);
        gain.gain.setValueAtTime(0.3 * masterVolume, this.ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.35);
        osc.connect(gain); gain.connect(this.ctx.destination); osc.start(); osc.stop(this.ctx.currentTime + 0.35);
    }
    playPickup() {
        if (!this.ctx || masterVolume <= 0) return;
        const osc = this.ctx.createOscillator(); const gain = this.ctx.createGain();
        osc.type = 'sine'; osc.frequency.setValueAtTime(523.25, this.ctx.currentTime);
        osc.frequency.setValueAtTime(659.25, this.ctx.currentTime + 0.04);
        gain.gain.setValueAtTime(0.12 * masterVolume, this.ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, this.ctx.currentTime + 0.1);
        osc.connect(gain); gain.connect(this.ctx.destination); osc.start(); osc.stop(this.ctx.currentTime + 0.1);
    }
    playHover() {
        if (!this.ctx || masterVolume <= 0) return;
        const osc = this.ctx.createOscillator(); const gain = this.ctx.createGain();
        osc.type = 'sine'; osc.frequency.setValueAtTime(800, this.ctx.currentTime);
        gain.gain.setValueAtTime(0.02 * masterVolume, this.ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.03);
        osc.connect(gain); gain.connect(this.ctx.destination); osc.start(); osc.stop(this.ctx.currentTime + 0.03);
    }
    playClick() {
        if (!this.ctx || masterVolume <= 0) return;
        const osc = this.ctx.createOscillator(); const gain = this.ctx.createGain();
        osc.type = 'square'; osc.frequency.setValueAtTime(400, this.ctx.currentTime);
        gain.gain.setValueAtTime(0.08 * masterVolume, this.ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.04);
        osc.connect(gain); gain.connect(this.ctx.destination); osc.start(); osc.stop(this.ctx.currentTime + 0.04);
    }
    startBGM() {
        this.init(); if (this.bgmTimer || !musicEnabled) return;
        const melody = [
            220.00, 246.94, 261.63, 293.66, 329.63, 349.23, 392.00, 440.00,
            392.00, 349.23, 329.63, 293.66, 261.63, 246.94, 220.00, 196.00,
            261.63, 329.63, 392.00, 523.25, 392.00, 329.63, 293.66, 349.23
        ];
        this.bgmTimer = setInterval(() => {
            if (!this.ctx || !musicEnabled || masterVolume <= 0) return;
            const osc = this.ctx.createOscillator(); const gain = this.ctx.createGain();
            osc.type = 'sine'; osc.frequency.setValueAtTime(melody[this.bgmNoteIndex], this.ctx.currentTime);
            gain.gain.setValueAtTime(0.025 * masterVolume, this.ctx.currentTime);
            gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.45);
            osc.connect(gain); gain.connect(this.ctx.destination); osc.start(); osc.stop(this.ctx.currentTime + 0.45);
            this.bgmNoteIndex = (this.bgmNoteIndex + 1) % melody.length;
        }, 350);
    }
    stopBGM() { if (this.bgmTimer) { clearInterval(this.bgmTimer); this.bgmTimer = null; } }
}
const sounds = new SoundManager();

let gameState = 'MENU';
let previousStateBeforeBug = 'MENU';
let previousStateBeforeSettings = 'MENU';
let playerName = localStorage.getItem(LS_NAME_KEY) || '';
let keys = {};
let lastTime = 0;
let currentWave = 1;
let totalSurvivalTime = 0;
let pendingLevelUps = 0;

let waveTotalEnemies = 10;
let waveEnemiesSpawned = 0;
let waveEnemiesKilled = 0;
let wavePercentages = {};
let eliteSpawnMilestones = [];

let rerollCost = 15;
let pinnedTooltipSlotIndex = -1;

let player;
let enemies = [];
let bullets = [];
let enemyBullets = [];
let moneyCoins = [];
let healthPacks = [];
let particles = [];
let dustParticles = [];
let floatingTexts = [];
let meleeSlashes = [];
let spawnTimer = 0;
let scorePlusTimeout = null;

const WEAPON_CATALOG = {
    pistol: { id: 'pistol', baseName: 'Pistole', type: 'ranged', damage: 25, fireRate: 3, range: 400, count: 1, spread: 0.05, cost: 35, penetration: 0, speciality: 'Standard' },
    smg: { id: 'smg', baseName: 'SMG', type: 'ranged', damage: 15, fireRate: 9, range: 350, count: 1, spread: 0.15, cost: 50, penetration: 0, speciality: 'High Fire Rate' },
    shotgun: { id: 'shotgun', baseName: 'Schrotflinte', type: 'ranged', damage: 35, fireRate: 2, range: 300, count: 6, spread: 0.35, cost: 75, penetration: 0, speciality: 'Multi-Pellet' },
    assault_rifle: { id: 'assault_rifle', baseName: 'Sturmgewehr', type: 'ranged', damage: 30, fireRate: 6, range: 450, count: 1, spread: 0.05, cost: 100, penetration: 0, speciality: 'Balanced' },
    plasma_rifle: { id: 'plasma_rifle', baseName: 'Plasma-Gewehr', type: 'ranged', damage: 45, fireRate: 4.5, range: 500, count: 1, spread: 0.02, cost: 120, penetration: 0, isPlasma: true, speciality: 'Slow Effect' },
    rocket_launcher: { id: 'rocket_launcher', baseName: 'Raketenwerfer', type: 'ranged', damage: 130, fireRate: 0.8, range: 450, count: 1, spread: 0, cost: 160, isExplosive: true, penetration: 0, speciality: 'AOE Explosion' },
    sniper_rifle: { id: 'sniper_rifle', baseName: 'Sniper Rifle', type: 'ranged', damage: 180, fireRate: 0.8, range: 650, count: 1, spread: 0.01, cost: 130, penetration: 1, speciality: 'Piercing' },
    knife: { id: 'knife', baseName: 'Messer', type: 'melee', damage: 35, fireRate: 3.2, range: 85, count: 1, spread: 0, cost: 40, speciality: 'Melee Cut' },
    machete: { id: 'machete', baseName: 'Machete', type: 'melee', damage: 55, fireRate: 2.2, range: 115, count: 1, spread: 0, cost: 70, speciality: 'Wide Melee' },
    katana: { id: 'katana', baseName: 'Katana', type: 'melee', damage: 72, fireRate: 2.6, range: 135, count: 1, spread: 0, cost: 110, speciality: 'Fast Melee Slash' },
    chainsaw: { id: 'chainsaw', baseName: 'Kettensäge', type: 'melee', damage: 18, fireRate: 6.5, range: 90, count: 1, spread: 0, cost: 85, speciality: 'Schnelle Kette' },
    totengraeber: { id: 'totengraeber', baseName: 'Totengräber', type: 'ranged', damage: 38, fireRate: 5.0, range: 450, count: 1, spread: 0.05, cost: 145, penetration: 0, burns: true, shopWeight: 0.5, speciality: 'Burn DOT' },
    blitzficker: { id: 'blitzficker', baseName: 'Blitzficker', type: 'ranged', damage: 40, fireRate: 3.5, range: 420, count: 1, spread: 0.08, cost: 155, penetration: 0, chains: 3, speciality: 'Chain-Attack' }
};

const PASSIVE_ITEMS_CATALOG = {
    fifty_cal: {
        id: 'fifty_cal', name: { de: '50 Cal.', en: '50 Cal.' }, icon: '💥', cost: 110,
        desc: { de: '+1 Kugel-Durchschlag', en: '+1 Bullet Penetration' },
        apply: p => { p.bulletPenetration = (p.bulletPenetration || 0) + 1; }
    },
    lucky_cat: {
        id: 'lucky_cat', name: { de: 'Glückskatze', en: 'Lucky Cat' }, icon: '🐱', cost: 60,
        desc: { de: '+10% Geld pro Gegner', en: '+10% money per enemy' },
        apply: p => { p.moneyMult += 0.10; }
    },
    cake: {
        id: 'cake', name: { de: 'Kuchen', en: 'Cake' }, icon: '🍰', cost: 50,
        desc: { de: '+50 Max HP', en: '+50 Max HP' },
        apply: p => { p.maxHp += 50; p.hp += 50; }
    },
    glasses: {
        id: 'glasses', name: { de: 'Brille', en: 'Glasses' }, icon: '👓', cost: 70,
        desc: { de: '+50% Reichweite', en: '+50% Range' },
        apply: p => { p.rangeMult = (p.rangeMult || 1.0) + 0.50; }
    },
    roller_skates: {
        id: 'roller_skates', name: { de: 'Rollschuhe', en: 'Roller Skates' }, icon: '🛼', cost: 65,
        desc: { de: '+20% Tempo', en: '+20% Speed' },
        apply: p => { p.speedMult += 0.20; }
    },
    demon_blood: {
        id: 'demon_blood', name: { de: 'Dämonenblut', en: 'Demon Blood' }, icon: '🩸', cost: 180,
        desc: { de: '+20% Schaden & +20% Krit-Schaden', en: '+20% Damage & +20% Crit Damage' },
        apply: p => { p.damageMult += 0.20; p.critDamageMult = (p.critDamageMult || 2.0) + 0.20; }
    },
    wheat: {
        id: 'wheat', name: { de: 'Weizen', en: 'Wheat' }, icon: '🌾', cost: 20,
        desc: { de: '+10 Max HP', en: '+10 Max HP' },
        apply: p => { p.maxHp += 10; p.hp += 10; }
    },
    kaffee: {
        id: 'kaffee', name: { de: 'Kaffee', en: 'Coffee' }, icon: '☕', cost: 55,
        desc: { de: '+15% Reichweite, +10 Bewegungstempo, -10 Max HP', en: '+15% Range, +10 Move Speed, -10 Max HP' },
        apply: p => { p.rangeMult = (p.rangeMult || 1.0) + 0.15; p.speedFlat = (p.speedFlat || 0) + 10; p.maxHp -= 10; p.hp = Math.min(p.hp, p.maxHp); }
    },
    pflaster: {
        id: 'pflaster', name: { de: 'Pflaster', en: 'Bandage' }, icon: '🩹', cost: 50,
        desc: { de: '+8 HP-Regeneration/s, -20 Bewegungstempo', en: '+8 HP Regen/s, -20 Move Speed' },
        apply: p => { p.hpRegen += 8; p.speedFlat = (p.speedFlat || 0) - 20; }
    },
    amboss: {
        id: 'amboss', name: { de: 'Amboss', en: 'Anvil' }, icon: '🔨', cost: 75,
        desc: { de: '+10 HP, +10% Schaden, -10% Tempo', en: '+10 HP, +10% Damage, -10% Speed' },
        apply: p => { p.maxHp += 10; p.hp += 10; p.damageMult += 0.10; p.speedMult -= 0.10; }
    },
    blutspende: {
        id: 'blutspende', name: { de: 'Blutspende', en: 'Blood Donation' }, icon: '💉', cost: 85,
        desc: { de: '-15 HP, +8 HP/s Regen', en: '-15 HP, +8 HP/s Regen' },
        apply: p => { p.maxHp = Math.max(1, p.maxHp - 15); p.hp = Math.min(p.hp, p.maxHp); p.hpRegen += 8; }
    },
    panzerung: {
        id: 'panzerung', name: { de: 'Panzerung', en: 'Armor Plating' }, icon: '🛡️', cost: 80,
        desc: { de: '+20% Rüstung, -5% Reichweite', en: '+20% Armor, -5% Range' },
        apply: p => { p.armor += 0.20; p.rangeMult = (p.rangeMult || 1.0) - 0.05; }
    },
    fast_mag: {
        id: 'fast_mag', name: { de: 'Fast-Mag', en: 'Fast Mag' }, icon: '⚡', cost: 60,
        desc: { de: '+8% Feuerrate', en: '+8% Fire Rate' },
        apply: p => { p.fireRateMult += 0.08; }
    }
};

const UPGRADES_POOL = [
    { id: 'lifesteal', title: { de: 'Lifesteal +0,2%', en: 'Lifesteal +0.2%' }, desc: { de: 'Heilt 0.2% des verursachten Schadens', en: 'Heals 0.2% of damage dealt' }, apply: p => { p.lifesteal = (p.lifesteal || 0) + 0.002; } },
    { id: 'hp', title: { de: 'Max HP +25', en: 'Max HP +25' }, desc: { de: 'Erhöht maximale Gesundheit um 25', en: 'Increases max health by 25' }, apply: p => { p.maxHp += 25; p.hp += 25; } },
    { id: 'damage', title: { de: 'Schaden +15%', en: 'Damage +15%' }, desc: { de: 'Erhöht den Waffenschaden um 15%', en: 'Increases weapon damage by 15%' }, apply: p => { p.damageMult += 0.15; } },
    { id: 'speed', title: { de: 'Bewegung +15%', en: 'Movement +15%' }, desc: { de: 'Erhöht dein Bewegungstempo um 15%', en: 'Increases movement speed by 15%' }, apply: p => { p.speedMult += 0.15; } },
    { id: 'firerate', title: { de: 'Feuerrate +15%', en: 'Fire Rate +15%' }, desc: { de: 'Erhöht Angriffsgeschwindigkeit um 15%', en: 'Increases attack speed by 15%' }, apply: p => { p.fireRateMult += 0.15; } },
    { id: 'regen', title: { de: 'Regeneration +2 HP/s', en: 'Regen +2 HP/s' }, desc: { de: 'Regeneriert kontinuierlich Leben', en: 'Continuously regenerates health' }, apply: p => { p.hpRegen += 2; } },
    { id: 'armor', title: { de: 'Rüstung +10%', en: 'Armor +10%' }, desc: { de: 'Reduziert erlittenen Schaden um 10%', en: 'Reduces damage taken by 10%' }, apply: p => { p.armor += 0.10; } },
    { id: 'crit', title: { de: 'Krit. Chance +15%', en: 'Crit Chance +15%' }, desc: { de: '15% Chance auf verdoppelten Schaden', en: '15% chance to deal double damage' }, apply: p => { p.critChance += 0.15; } },
    { id: 'pickup', title: { de: 'Magnet +50%', en: 'Magnet +50%' }, desc: { de: 'Zieht Geld aus größerer Distanz an', en: 'Attracts money from further away' }, apply: p => { p.pickupRangeMult += 0.50; } },
    { id: 'money', title: { de: 'Geld-Bonus +25%', en: 'Money Bonus +25%' }, desc: { de: 'Erhält 25% mehr Geld aus Münzen', en: 'Gain 25% more money from coins' }, apply: p => { p.moneyMult += 0.25; } },
    { id: 'xp', title: { de: 'XP-Bonus +25%', en: 'XP Bonus +25%' }, desc: { de: 'Erhält 25% mehr Erfahrungspunkte', en: 'Gain 25% more XP' }, apply: p => { p.xpMult += 0.25; } },
    { id: 'range', title: { de: 'Reichweite +25%', en: 'Range +25%' }, desc: { de: 'Erhöht die Angriffsreichweite aller Waffen', en: 'Increases attack range of all weapons' }, apply: p => { p.rangeMult = (p.rangeMult || 1.0) + 0.25; } }
];

window.addEventListener('keydown', e => {
    if (document.activeElement === nameInput || document.activeElement === bugText) return;
    keys[e.key.toLowerCase()] = true;
    if (e.key === 'Escape' || e.key.toLowerCase() === 'p') {
        if (gameState === 'PLAYING') pauseGame();
        else if (gameState === 'PAUSED') resumeGame();
    }
});
window.addEventListener('keyup', e => {
    if (document.activeElement === nameInput || document.activeElement === bugText) return;
    keys[e.key.toLowerCase()] = false;
});

window.addEventListener('click', (e) => {
    if (pinnedTooltipSlotIndex !== -1 && !e.target.closest('.shop-inv-slot')) {
        pinnedTooltipSlotIndex = -1;
        if (gameState === 'SHOP') renderShopInventory();
    }
});

function pauseGame() {
    if (gameState !== 'PLAYING') return;
    gameState = 'PAUSED';
    hud.classList.add('hidden');
    updatePauseStatsView();
    pauseScreen.classList.remove('hidden');
}

function resumeGame() {
    if (gameState !== 'PAUSED') return;
    pauseScreen.classList.add('hidden');
    hud.classList.remove('hidden');
    gameState = 'PLAYING';
    lastTime = performance.now();
    requestAnimationFrame(gameLoop);
}

function openSettings(fromState) {
    previousStateBeforeSettings = fromState;
    if (fromState === 'MENU') startScreen.classList.add('hidden');
    if (fromState === 'PAUSED') pauseScreen.classList.add('hidden');
    settingsScreen.classList.remove('hidden');
}

function closeSettings() {
    settingsScreen.classList.add('hidden');
    if (previousStateBeforeSettings === 'MENU') startScreen.classList.remove('hidden');
    if (previousStateBeforeSettings === 'PAUSED') pauseScreen.classList.remove('hidden');
}

function updateLanguageUI() {
    const lang = TRANSLATIONS[currentLang] || TRANSLATIONS.de;
    const subtitle = document.querySelector('.subtitle');
    if (subtitle) subtitle.textContent = lang.sub_title;
    if (startBtn) startBtn.textContent = lang.btn_start;
    if (loadBtn) loadBtn.textContent = lang.btn_load;
    if (menuSettingsBtn) menuSettingsBtn.textContent = lang.btn_settings;
    if (resumeBtn) resumeBtn.textContent = lang.btn_resume;
    if (saveBtn) saveBtn.textContent = lang.btn_save;
    if (quitBtn) quitBtn.textContent = lang.btn_quit;
    if (confirmYesBtn) confirmYesBtn.textContent = lang.btn_yes;
    if (confirmNoBtn) confirmNoBtn.textContent = lang.btn_no;
    if (closeSettingsBtn) closeSettingsBtn.textContent = lang.btn_back;
    if (nextWaveBtn) nextWaveBtn.textContent = lang.btn_next_wave;
    if (restartBtn) restartBtn.textContent = lang.btn_restart;
    if (sendBugBtn) sendBugBtn.textContent = lang.btn_send_bug;
    if (closeBugBtn) closeBugBtn.textContent = lang.btn_close;

    const custBtn = document.getElementById('customize-btn');
    if (custBtn) custBtn.textContent = lang.btn_customize;

    const menuAchBtn = document.getElementById('menu-ach-btn');
    if (menuAchBtn) menuAchBtn.textContent = lang.btn_achievements;
    const pauseAchBtn = document.getElementById('pause-ach-btn');
    if (pauseAchBtn) pauseAchBtn.textContent = lang.btn_achievements;
    const menuPrestigeBtn = document.getElementById('menu-prestige-btn');
    if (menuPrestigeBtn) menuPrestigeBtn.textContent = lang.btn_prestige;

    const shopOffersHeading = document.getElementById('shop-offers-heading');
    if (shopOffersHeading) shopOffersHeading.textContent = lang.shop_offers_title;
    const shopInvHeading = document.getElementById('shop-inv-heading');
    if (shopInvHeading) shopInvHeading.textContent = lang.shop_inventory_title;
    const shopItemsHeading = document.getElementById('shop-items-heading');
    if (shopItemsHeading) shopItemsHeading.textContent = lang.shop_item_inventory_title;
    const shopMoneyLabel = document.getElementById('shop-money-label');
    if (shopMoneyLabel) shopMoneyLabel.textContent = lang.label_money + ':';

    if (gameState === 'SHOP') {
        renderShopStats();
        renderShopInventory();
        renderPassiveItemInventory();
        updateRerollButton();
        generateShopOffers();
    }
}

function generateWaveProbabilities() {
    let g = 30 + Math.random() * 20;
    let b = 15 + Math.random() * 15;
    let p = 10 + Math.random() * 10;
    let y = 5 + Math.random() * 10;
    let r = 5 + Math.random() * 10;
    let sum = g + b + p + y + r;
    return {
        green: g / sum,
        blue: (g + b) / sum,
        purple: (g + b + p) / sum,
        yellow: (g + b + p + y) / sum,
        red: 1.0
    };
}

class Player {
    constructor(x, y, classId = 'circle') {
        this.x = x; this.y = y; this.radius = 16;
        this.classId = classId;
        this.baseSpeed = 240;
        this.speedMult = 1.0;
        this.speedFlat = 0;
        this.sprintBonus = 0.30;
        this.maxHp = 100; this.hp = 100; this.hpRegen = 0; this.armor = 0;
        this.level = 1; this.xp = 0; this.xpToNextLevel = 10; this.money = 0; this.score = 0;
        
        const prestigeBonus = (usePrestigeUpgrades && prestigeData.upgrades && prestigeData.upgrades.damage) ? 0.05 : 0.0;
        this.damageMult = 1.0 + prestigeBonus;

        this.fireRateMult = 1.0; this.critChance = 0.05;
        this.critDamageMult = 2.0; this.rangeMult = 1.0;
        this.pickupRangeMult = 1.0; this.moneyMult = 1.0; this.xpMult = 1.0;
        this.bulletPenetration = 0;
        this.lifesteal = 0;
        this.isCritLocked = false;
        this.itemLimitBonus = 0;
        
        this.maxWeaponSlots = 4;
        this.equippedWeapons = [this.createWeaponInstance('pistol')];
        this.weaponTimers = [0];
        this.ownedItems = [];

        if (CLASSES[this.classId]) {
            CLASSES[this.classId].apply(this);
        }
    }

    createWeaponInstance(typeId) {
        const base = WEAPON_CATALOG[typeId];
        return {
            id: base.id,
            name: `${base.baseName} MK1`,
            baseName: base.baseName,
            level: 1,
            type: base.type,
            damage: base.damage,
            fireRate: base.fireRate,
            range: base.range,
            count: base.count,
            spread: base.spread,
            cost: base.cost,
            penetration: base.penetration || 0,
            isExplosive: base.isExplosive || false,
            isPlasma: base.isPlasma || false,
            burns: base.burns || false,
            chains: base.chains || 0,
            speciality: base.speciality || 'Standard'
        };
    }

    addScore(amount) {
        this.score += amount;
        checkAchievementsOnScore(this.score);
        scoreDisplay.textContent = Math.floor(this.score);
        scorePlus.textContent = `+${amount}`;
        scorePlus.style.opacity = '1';
        scorePlus.style.transform = 'translateY(-5px)';
        if (scorePlusTimeout) clearTimeout(scorePlusTimeout);
        scorePlusTimeout = setTimeout(() => {
            scorePlus.style.opacity = '0';
            scorePlus.style.transform = 'translateY(0px)';
        }, 800);
    }

    update(dt) {
        if (this.hpRegen > 0 && this.hp < this.maxHp) this.hp = Math.min(this.maxHp, this.hp + this.hpRegen * dt);
        let dx = 0, dy = 0;
        if (keys['w'] || keys['arrowup']) dy -= 1;
        if (keys['s'] || keys['arrowdown']) dy += 1;
        if (keys['a'] || keys['arrowleft']) dx -= 1;
        if (keys['d'] || keys['arrowright']) dx += 1;
        if (dx !== 0 && dy !== 0) { dx *= 0.7071; dy *= 0.7071; }

        if (dx !== 0 || dy !== 0) {
            if (Math.random() < 0.6) {
                dustParticles.push(new DustParticle(this.x, this.y));
            }
        }

        const isSprinting = !!keys['shift'];
        const sprintFactor = isSprinting ? (1 + this.sprintBonus) : 1.0;
        const currentSpeed = (this.baseSpeed + (this.speedFlat || 0)) * this.speedMult * sprintFactor;

        this.x += dx * Math.max(20, currentSpeed) * dt;
        this.y += dy * Math.max(20, currentSpeed) * dt;
        this.x = Math.max(this.radius, Math.min(canvas.width - this.radius, this.x));
        this.y = Math.max(this.radius, Math.min(canvas.height - this.radius, this.y));

        this.equippedWeapons.forEach((w, index) => {
            if (this.weaponTimers[index] === undefined) this.weaponTimers[index] = 0;
            this.weaponTimers[index] += dt;
            const cooldown = 1.0 / (w.fireRate * this.fireRateMult);
            if (this.weaponTimers[index] >= cooldown) {
                if (this.attackWithWeapon(w)) this.weaponTimers[index] = 0;
            }
        });
    }

    attackWithWeapon(weapon) {
        if (enemies.length === 0) return false;
        const effectiveRange = weapon.range * (this.rangeMult || 1.0);
        let nearest = null, minDist = effectiveRange;
        for (let enemy of enemies) {
            if (!enemy.isSpawning) {
                const dist = Math.hypot(enemy.x - this.x, enemy.y - this.y);
                if (dist < minDist) { minDist = dist; nearest = enemy; }
            }
        }
        if (!nearest) return false;

        const baseAngle = Math.atan2(nearest.y - this.y, nearest.x - this.x);
        let dmg = weapon.damage * this.damageMult;
        let isCrit = (Math.random() < this.critChance);
        if (isCrit) dmg *= (this.critDamageMult || 2.0);

        if (weapon.isPlasma) sounds.playLaserShoot();
        else sounds.playShoot();

        if (weapon.type === 'ranged') {
            const totalPenetration = (weapon.penetration || 0) + (this.bulletPenetration || 0);
            for (let i = 0; i < weapon.count; i++) {
                const spreadAngle = baseAngle + (Math.random() - 0.5) * weapon.spread;
                bullets.push(new Bullet(this.x, this.y, spreadAngle, 800, dmg, isCrit, weapon.isExplosive, totalPenetration, weapon.isPlasma, weapon.burns, weapon.chains));
            }
        } else if (weapon.type === 'melee') {
            meleeSlashes.push({ x: this.x, y: this.y, angle: baseAngle, range: effectiveRange, life: 0.15 });
            for (let enemy of enemies) {
                if (!enemy.isSpawning && Math.hypot(enemy.x - this.x, enemy.y - this.y) <= effectiveRange + enemy.radius) {
                    damageEnemy(enemy, dmg, isCrit);
                }
            }
        }
        return true;
    }

    drawShapePath(ctx, scale = 1.0) {
        const r = this.radius * scale;
        ctx.beginPath();
        if (this.classId === 'triangle') {
            for (let i = 0; i < 3; i++) {
                const a = (i * 2 * Math.PI / 3) - Math.PI / 2;
                const px = this.x + Math.cos(a) * (r * 1.25);
                const py = this.y + Math.sin(a) * (r * 1.25);
                if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
            }
            ctx.closePath();
        } else if (this.classId === 'square') {
            ctx.rect(this.x - r, this.y - r, r * 2, r * 2);
        } else if (this.classId === 'hexagon') {
            for (let i = 0; i < 6; i++) {
                const a = (i * 2 * Math.PI / 6);
                const px = this.x + Math.cos(a) * r;
                const py = this.y + Math.sin(a) * r;
                if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
            }
            ctx.closePath();
        } else {
            ctx.arc(this.x, this.y, r, 0, Math.PI * 2);
        }
    }

    draw() {
        ctx.save();
        this.drawShapePath(ctx, 1.0);
        if (playerColor === 'rgb') {
            const hue = (performance.now() / 8) % 360;
            ctx.fillStyle = `hsl(${hue}, 100%, 50%)`;
        } else {
            ctx.fillStyle = playerColor;
        }
        ctx.fill();
        ctx.lineWidth = 3;
        ctx.strokeStyle = '#fff';
        ctx.stroke();

        if (keys['shift']) {
            this.drawShapePath(ctx, 1.3);
            ctx.strokeStyle = '#00d2d3';
            ctx.lineWidth = 2;
            ctx.stroke();
        }
        ctx.restore();
    }

    gainXp(amount) {
        const totalXp = Math.ceil(amount * this.xpMult);
        this.xp += totalXp;
        this.addScore(totalXp * 10);
        floatingTexts.push(new FloatingText(this.x, this.y - 15, `+${totalXp} XP`, '#00d2d3'));
        while (this.xp >= this.xpToNextLevel) {
            this.xp -= this.xpToNextLevel; this.level++;
            this.xpToNextLevel = Math.floor(this.xpToNextLevel * 1.4);
            pendingLevelUps++;
        }
    }
}

class Enemy {
    constructor(x, y, type, wave, isElite = false) {
        this.x = x; this.y = y; this.type = type; this.isElite = isElite;
        const hpScale = Math.pow(1.15, wave - 1) * (isElite ? 2.5 : 1.0);
        const dmgScale = Math.pow(1.08, wave - 1) * (isElite ? 1.5 : 1.0);

        this.attackCooldown = 0.8;
        this.attackTimer = 0;
        this.isBoss = false;
        this.slowTimer = 0;
        this.slowFactor = 1.0;
        this.burnTimer = 0;
        this.burnDamagePerSec = 0;

        this.isSpawning = true;
        this.spawnTimer = 0;
        this.spawnDuration = 1.2;

        if (type === 'green') {
            this.radius = isElite ? 18 : 15; this.speed = 140; this.hp = 90 * hpScale; this.contactDamage = 15 * dmgScale;
            this.color = isElite ? '#00ff66' : '#2ed573'; this.xpValue = isElite ? 10 : 3; this.moneyValue = isElite ? 5 : 1;
        } else if (type === 'blue') {
            this.radius = isElite ? 16 : 13; this.speed = 170; this.hp = 45 * hpScale; this.contactDamage = 10 * dmgScale;
            this.color = isElite ? '#0055ff' : '#1e90ff'; this.xpValue = isElite ? 12 : 4; this.moneyValue = isElite ? 6 : 2; this.shootTimer = 0;
        } else if (type === 'purple') {
            this.radius = isElite ? 17 : 14; this.speed = 0; this.hp = 65 * hpScale; this.contactDamage = 20 * dmgScale;
            this.color = isElite ? '#8800ff' : '#a55eea'; this.xpValue = isElite ? 14 : 5; this.moneyValue = isElite ? 7 : 3; this.dashTimer = 0; this.isDashing = false;
        } else if (type === 'yellow') {
            this.radius = isElite ? 19 : 16; this.speed = 140; this.hp = 50 * hpScale; this.contactDamage = 50;
            this.color = isElite ? '#ffcc00' : '#ffa502'; this.xpValue = isElite ? 14 : 5; this.moneyValue = isElite ? 7 : 3; this.isFusing = false; this.fuseTimer = 0;
        } else if (type === 'red') {
            this.radius = isElite ? 26 : 22; this.speed = 135; this.hp = 180 * hpScale; this.contactDamage = 25 * dmgScale;
            this.color = isElite ? '#ff0000' : '#ff4757'; this.xpValue = isElite ? 20 : 8; this.moneyValue = isElite ? 10 : 5;
        } else if (type === 'elite') {
            this.isBoss = true; this.radius = 30; this.speed = 110; this.hp = 1000 * hpScale; this.contactDamage = 35 * dmgScale;
            this.color = '#e67e22'; this.xpValue = 25; this.moneyValue = 15; this.shootTimer = 0;
        } else if (type === 'boss_w10') {
            this.isBoss = true; this.radius = 38 * 1.35; this.speed = 70; this.hp = 750 * 3.5 * 2; this.contactDamage = 50;
            this.color = '#ff3333'; this.xpValue = 60; this.moneyValue = 35; this.shootTimer = 0;
        } else if (type === 'boss_w20') {
            this.isBoss = true; this.radius = 45 * 1.35; this.speed = 65; this.hp = 1400 * 3.5 * 2; this.contactDamage = 60;
            this.color = '#8e44ad'; this.xpValue = 120; this.moneyValue = 70; this.shootTimer = 0; this.dashTimer = 0; this.isDashing = false;
        }

        this.maxHp = this.hp;
    }

    update(dt) {
        if (this.isSpawning) {
            this.spawnTimer += dt;
            if (this.spawnTimer >= this.spawnDuration) {
                this.isSpawning = false;
            }
            return;
        }

        if (this.attackTimer > 0) this.attackTimer -= dt;
        if (this.slowTimer > 0) this.slowTimer -= dt;

        if (this.burnTimer > 0) {
            this.burnTimer -= dt;
            const dmgThisFrame = this.burnDamagePerSec * dt;
            this.hp -= dmgThisFrame;
            floatingTexts.push(new FloatingText(this.x + (Math.random() * 20 - 10), this.y + (Math.random() * 20 - 10), Math.ceil(dmgThisFrame).toString(), '#ff7f50'));
            if (Math.random() < 0.4) particles.push(new Particle(this.x, this.y, '#ff7f50'));
        }

        const distToPlayer = Math.hypot(player.x - this.x, player.y - this.y);
        const angleToPlayer = Math.atan2(player.y - this.y, player.x - this.x);
        const currentSpeed = this.speed * (this.slowTimer > 0 ? this.slowFactor : 1.0);

        if (this.type === 'blue') {
            if (distToPlayer < 180) {
                this.x -= Math.cos(angleToPlayer) * currentSpeed * dt;
                this.y -= Math.sin(angleToPlayer) * currentSpeed * dt;
            } else {
                if (distToPlayer > 320) {
                    this.x += Math.cos(angleToPlayer) * currentSpeed * dt;
                    this.y += Math.sin(angleToPlayer) * currentSpeed * dt;
                }
                this.shootTimer += dt;
                const shootInterval = this.isElite ? 1.5 : 2.25;
                if (this.shootTimer >= shootInterval) {
                    if (this.isElite) {
                        for (let offset of [-0.3, 0, 0.3]) {
                            enemyBullets.push(new EnemyBullet(this.x, this.y, angleToPlayer + offset, 280, 15, '#0055ff'));
                        }
                    } else {
                        enemyBullets.push(new EnemyBullet(this.x, this.y, angleToPlayer, 280, 12));
                    }
                    this.shootTimer = 0;
                }
            }
            return;
        }

        if (this.isElite && this.type === 'red') {
            this.shootTimer = (this.shootTimer || 0) + dt;
            if (this.shootTimer >= 3.0) {
                for (let i = 0; i < 8; i++) {
                    let a = (Math.PI / 4) * i;
                    enemyBullets.push(new EnemyBullet(this.x, this.y, a, 200, 18, '#ff0000'));
                }
                this.shootTimer = 0;
            }
        }

        if (this.type === 'elite') {
            this.shootTimer += dt;
            if (this.shootTimer >= 2.5) {
                const spreadAngle = 0.25;
                for (let offset of [-spreadAngle, 0, spreadAngle]) {
                    enemyBullets.push(new EnemyBullet(this.x, this.y, angleToPlayer + offset, 260, 18, '#e67e22', 6));
                }
                this.shootTimer = 0;
            }
        }

        if (this.type === 'purple') {
            this.dashTimer += dt;
            const dInterval = this.isElite ? 0.5 : 0.72;
            if (!this.isDashing && this.dashTimer >= dInterval) {
                this.isDashing = true; this.dashTimer = 0; this.dashAngle = angleToPlayer;
            } else if (this.isDashing && this.dashTimer >= 0.28) {
                this.isDashing = false; this.dashTimer = 0;
            }
            if (this.isDashing) {
                this.x += Math.cos(this.dashAngle) * (this.isElite ? 450 : 350) * dt;
                this.y += Math.sin(this.dashAngle) * (this.isElite ? 450 : 350) * dt;
            }
            return;
        }

        if (this.type === 'boss_w10') {
            this.shootTimer += dt;
            if (this.shootTimer >= 1.25) {
                for (let i = 0; i < 6; i++) {
                    const angle = (Math.PI / 3) * i;
                    enemyBullets.push(new EnemyBullet(this.x, this.y, angle, 240, 50, '#ff3333', 7));
                }
                this.shootTimer = 0;
            }
        }

        if (this.type === 'boss_w20') {
            this.shootTimer += dt;
            this.dashTimer += dt;
            if (this.shootTimer >= 1.4) {
                for (let i = 0; i < 10; i++) {
                    const angle = ((Math.PI * 2) / 10) * i;
                    enemyBullets.push(new EnemyBullet(this.x, this.y, angle, 230, 25, '#9b59b6', 8));
                }
                this.shootTimer = 0;
            }
            if (!this.isDashing && this.dashTimer >= 3.5) {
                this.isDashing = true; this.dashTimer = 0; this.dashAngle = angleToPlayer;
            } else if (this.isDashing && this.dashTimer >= 0.4) {
                this.isDashing = false; this.dashTimer = 0;
            }
            if (this.isDashing) {
                this.x += Math.cos(this.dashAngle) * 450 * dt;
                this.y += Math.sin(this.dashAngle) * 450 * dt;
                return;
            }
        }

        if (this.type === 'yellow') {
            if (distToPlayer < 40 || this.isFusing) {
                this.isFusing = true; this.fuseTimer += dt;
                this.color = Math.floor(this.fuseTimer * 12) % 2 === 0 ? '#ffa502' : '#ffffff';
                if (this.fuseTimer >= 0.9) {
                    if (distToPlayer < 100) applyDamageToPlayer(this.contactDamage);
                    for (let i = 0; i < 25; i++) particles.push(new Particle(this.x, this.y, '#ffa502'));
                    for (let i = 0; i < 6; i++) {
                        let angle = (Math.PI / 3) * i;
                        enemyBullets.push(new EnemyBullet(this.x, this.y, angle, 220, 15, '#ffa502'));
                    }
                    this.hp = 0;
                }
                return;
            }
        }

        this.x += Math.cos(angleToPlayer) * currentSpeed * dt;
        this.y += Math.sin(angleToPlayer) * currentSpeed * dt;
    }

    draw() {
        ctx.save();
        if (this.isSpawning) {
            const progress = this.spawnTimer / this.spawnDuration;
            const alpha = Math.abs(Math.sin(progress * Math.PI * 4));
            ctx.globalAlpha = alpha;
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
            ctx.fillStyle = this.color;
            ctx.fill();
            ctx.lineWidth = 2;
            ctx.strokeStyle = '#fff';
            ctx.stroke();
            ctx.restore();
            return;
        }

        const hpRatio = Math.max(0, this.hp / this.maxHp);
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        ctx.fillStyle = this.color;
        ctx.fill();

        ctx.fillStyle = 'rgba(255, 255, 255, 0.65)';
        ctx.fill();

        if (hpRatio > 0) {
            const startAngle = -Math.PI / 2;
            const endAngle = startAngle + (hpRatio * Math.PI * 2);
            ctx.beginPath();
            ctx.moveTo(this.x, this.y);
            ctx.arc(this.x, this.y, this.radius, startAngle, endAngle, false);
            ctx.closePath();
            ctx.fillStyle = this.color;
            ctx.fill();
        }

        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        ctx.lineWidth = this.isBoss || this.isElite ? 4 : 2;
        ctx.strokeStyle = this.isBoss || this.isElite ? '#ffd700' : '#000';
        ctx.stroke();
        ctx.restore();
    }
}

class HealthPack {
    constructor(x, y, healAmount = 20) { this.x = x; this.y = y; this.healAmount = healAmount; this.radius = 8; }
    update(dt) {
        if (Math.hypot(player.x - this.x, player.y - this.y) < 130 * player.pickupRangeMult) {
            const angle = Math.atan2(player.y - this.y, player.x - this.x);
            this.x += Math.cos(angle) * 380 * dt; this.y += Math.sin(angle) * 380 * dt;
        }
    }
    draw() {
        ctx.beginPath(); ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        ctx.fillStyle = '#2ed573'; ctx.fill(); ctx.lineWidth = 1.5; ctx.strokeStyle = '#fff'; ctx.stroke();
        ctx.fillStyle = '#fff'; ctx.fillRect(this.x - 4, this.y - 1, 8, 2); ctx.fillRect(this.x - 1, this.y - 4, 2, 8);
    }
}

class Bullet {
    constructor(x, y, angle, speed, damage, isCrit, isExplosive = false, penetration = 0, isPlasma = false, burns = false, chains = 0) {
        this.x = x; this.y = y; this.vx = Math.cos(angle) * speed; this.vy = Math.sin(angle) * speed;
        this.radius = isExplosive ? 6 : 4; this.damage = damage; this.isCrit = isCrit;
        this.isExplosive = isExplosive; this.markedForDeletion = false;
        this.penetration = penetration; this.isPlasma = isPlasma; this.burns = burns; this.chains = chains;
        this.hitEnemies = new Set();
    }
    update(dt) {
        this.x += this.vx * dt; this.y += this.vy * dt;
        if (this.x < 0 || this.x > canvas.width || this.y < 0 || this.y > canvas.height) this.markedForDeletion = true;
    }
    draw() {
        ctx.beginPath(); ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        ctx.fillStyle = this.isExplosive ? '#ff7f50' : (this.isPlasma ? '#00d2d3' : (this.isCrit ? '#ff4757' : '#fffa65')); 
        ctx.fill();
    }
    explode() {
        sounds.playExplosion();
        for (let i = 0; i < 25; i++) particles.push(new Particle(this.x, this.y, '#ff7f50'));
        for (let enemy of enemies) {
            if (!enemy.isSpawning && Math.hypot(enemy.x - this.x, enemy.y - this.y) <= 150) {
                damageEnemy(enemy, this.damage * 0.7, this.isCrit);
            }
        }
    }
}

class EnemyBullet {
    constructor(x, y, angle, speed, damage, color = '#1e90ff', radius = 5) {
        this.x = x; this.y = y; this.vx = Math.cos(angle) * speed; this.vy = Math.sin(angle) * speed;
        this.radius = radius; this.damage = damage; this.color = color; this.markedForDeletion = false;
    }
    update(dt) {
        this.x += this.vx * dt; this.y += this.vy * dt;
        if (this.x < 0 || this.x > canvas.width || this.y < 0 || this.y > canvas.height) this.markedForDeletion = true;
    }
    draw() { ctx.beginPath(); ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2); ctx.fillStyle = this.color; ctx.fill(); }
}

class MoneyCoin {
    constructor(x, y, value, wave) { 
        this.x = x; this.y = y; this.value = value; this.radius = 6; 
        this.spawnWave = wave;
    }
    update(dt) {
        if (Math.hypot(player.x - this.x, player.y - this.y) < 120 * player.pickupRangeMult) {
            const angle = Math.atan2(player.y - this.y, player.x - this.x);
            this.x += Math.cos(angle) * 400 * dt; this.y += Math.sin(angle) * 400 * dt;
        }
    }
    draw() { ctx.beginPath(); ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2); ctx.fillStyle = '#ffd700'; ctx.fill(); }
}

class Particle {
    constructor(x, y, color) {
        this.x = x; this.y = y; this.color = color; this.radius = Math.random() * 3 + 1;
        this.vx = (Math.random() - 0.5) * 200; this.vy = (Math.random() - 0.5) * 200; this.alpha = 1;
    }
    update(dt) { this.x += this.vx * dt; this.y += this.vy * dt; this.alpha -= 2.0 * dt; }
    draw() { ctx.save(); ctx.globalAlpha = Math.max(0, this.alpha); ctx.beginPath(); ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2); ctx.fillStyle = this.color; ctx.fill(); ctx.restore(); }
}

class DustParticle {
    constructor(x, y) {
        this.x = x + (Math.random() - 0.5) * 10;
        this.y = y + (Math.random() - 0.5) * 10;
        this.radius = Math.random() * 2.5 + 1;
        this.vx = (Math.random() - 0.5) * 20;
        this.vy = (Math.random() - 0.5) * 20;
        this.alpha = 0.45;
        this.color = '#8a8a9e';
    }
    update(dt) { this.x += this.vx * dt; this.y += this.vy * dt; this.alpha -= 1.1 * dt; }
    draw() { ctx.save(); ctx.globalAlpha = Math.max(0, this.alpha); ctx.beginPath(); ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2); ctx.fillStyle = this.color; ctx.fill(); ctx.restore(); }
}

class FloatingText {
    constructor(x, y, text, color) { this.x = x; this.y = y; this.text = text; this.color = color; this.alpha = 1.0; }
    update(dt) { this.y -= 30 * dt; this.alpha -= 1.2 * dt; }
    draw() { ctx.save(); ctx.globalAlpha = Math.max(0, this.alpha); ctx.font = 'bold 14px Segoe UI'; ctx.fillStyle = this.color; ctx.fillText(this.text, this.x, this.y); ctx.restore(); }
}

function damageEnemy(enemy, damage, isCrit, bullet = null) {
    if (enemy.isSpawning) return;

    enemy.hp -= damage; 
    floatingTexts.push(new FloatingText(enemy.x, enemy.y, Math.round(damage).toString(), isCrit ? '#ff4757' : '#ffffff'));

    if (bullet) {
        if (bullet.isPlasma) { enemy.slowTimer = 2.0; enemy.slowFactor = 0.8; }
        if (bullet.burns) { enemy.burnTimer = 3.0; enemy.burnDamagePerSec = 25; }
        if (bullet.chains && bullet.chains > 0) {
            let hitSet = new Set([enemy]);
            let currentTarget = enemy;
            for (let c = 0; c < bullet.chains; c++) {
                let nearestChain = null;
                let minDist = 180;
                for (let other of enemies) {
                    if (!other.isSpawning && !hitSet.has(other)) {
                        let d = Math.hypot(other.x - currentTarget.x, other.y - currentTarget.y);
                        if (d < minDist) { minDist = d; nearestChain = other; }
                    }
                }
                if (nearestChain) {
                    hitSet.add(nearestChain);
                    let chainDmg = damage * 0.35;
                    nearestChain.hp -= chainDmg;
                    floatingTexts.push(new FloatingText(nearestChain.x, nearestChain.y, Math.round(chainDmg).toString(), '#00d2d3'));
                    currentTarget = nearestChain;
                } else { break; }
            }
        }
    }

    if (player && player.lifesteal > 0 && player.hp < player.maxHp) {
        const heal = damage * player.lifesteal;
        if (heal > 0) player.hp = Math.min(player.maxHp, player.hp + heal);
    }

    if (enemy.hp <= 0) {
        if (enemy.type === 'yellow') {
            for (let i = 0; i < 6; i++) {
                let angle = (Math.PI / 3) * i;
                enemyBullets.push(new EnemyBullet(enemy.x, enemy.y, angle, 220, 15, '#ffa502'));
            }
        }
        player.gainXp(enemy.xpValue);
        moneyCoins.push(new MoneyCoin(enemy.x, enemy.y, enemy.moneyValue, currentWave));
        if (enemy.type === 'red') healthPacks.push(new HealthPack(enemy.x, enemy.y, 20));
        for (let i = 0; i < (enemy.isBoss ? 20 : 6); i++) particles.push(new Particle(enemy.x, enemy.y, enemy.color));
    }
}

function applyDamageToPlayer(damage) {
    waveTookDamageThisWave = true;
    const reducedDamage = damage * (1 - player.armor);
    player.hp -= reducedDamage; 
    floatingTexts.push(new FloatingText(player.x, player.y, `-${Math.round(reducedDamage)}`, '#ff4757'));
    if (player.hp <= 0) endGame();
}

function initWave(waveNum) {
    currentWave = waveNum;
    waveTotalEnemies = 10 + (currentWave - 1) * 6;
    waveEnemiesSpawned = 0;
    waveEnemiesKilled = 0;
    wavePercentages = generateWaveProbabilities();
    rerollCost = 15;
    waveTookDamageThisWave = false;
    wavePurchasedAnythingThisWave = false;

    eliteSpawnMilestones = [];
    if (currentWave % 5 === 0 && currentWave !== 10 && currentWave !== 20) {
        eliteSpawnMilestones = [0.1, 0.5];
    }

    if (currentWave >= 15 && !isRgbUnlocked) {
        isRgbUnlocked = true;
        localStorage.setItem(LS_UNLOCKED_RGB, 'true');
        floatingTexts.push(new FloatingText(player.x, player.y - 40, '🌈 RGB DISCO FARBE FREIGESCHALTET!', '#ffd700'));
    }

    if (currentWave === 10) {
        enemies.push(new Enemy(canvas.width / 2, 80, 'boss_w10', currentWave));
        waveEnemiesSpawned++;
    } else if (currentWave === 20) {
        enemies.push(new Enemy(canvas.width / 2, 80, 'boss_w20', currentWave));
        waveEnemiesSpawned++;
    } else if (currentWave % 5 === 0 && currentWave !== 10 && currentWave !== 20) {
        enemies.push(new Enemy(canvas.width / 2, 80, 'elite', currentWave));
        waveEnemiesSpawned++;
    }
}

function spawnNextEnemy() {
    if (waveEnemiesSpawned >= waveTotalEnemies) return;

    if (eliteSpawnMilestones.length > 0) {
        let spawnRatio = waveEnemiesSpawned / waveTotalEnemies;
        if (spawnRatio >= eliteSpawnMilestones[0]) {
            eliteSpawnMilestones.shift();
            enemies.push(new Enemy(canvas.width / 2 + (Math.random() * 100 - 50), 80, 'elite', currentWave));
            waveEnemiesSpawned++;
            return;
        }
    }

    let x = Math.random() < 0.5 ? (Math.random() < 0.5 ? -30 : canvas.width + 30) : Math.random() * canvas.width;
    let y = Math.random() < 0.5 ? Math.random() * canvas.height : (Math.random() < 0.5 ? -30 : canvas.height + 30);
    
    const rand = Math.random();
    let type = 'green';
    if (rand < wavePercentages.green) type = 'green';
    else if (rand < wavePercentages.blue) type = 'blue';
    else if (rand < wavePercentages.purple) type = 'purple';
    else if (rand < wavePercentages.yellow) type = 'yellow';
    else type = 'red';

    let isEliteVar = (currentWave % 2 === 0 && Math.random() < 0.20);

    enemies.push(new Enemy(x, y, type, currentWave, isEliteVar));
    waveEnemiesSpawned++;
}

function showBossUpgradeModal() {
    gameState = 'BOSS_UPGRADE';
    hud.classList.add('hidden');
    
    if (bossUpgradeModalEl) bossUpgradeModalEl.remove();

    bossUpgradeModalEl = document.createElement('div');
    bossUpgradeModalEl.className = 'modal-overlay';
    bossUpgradeModalEl.innerHTML = `
        <div class="modal-content-box">
            <h2 style="color:#ffd700; margin-top:0;">👑 Boss Belohnung!</h2>
            <p style="color:#ccc; font-size:0.85rem;">Wähle ein mächtiges Boss-Upgrade oder verkaufe es für $100.</p>
            <div style="display:flex; gap:10px; justify-content:center; margin:20px 0;">
                <div class="upgrade-card" id="boss-opt-1" style="cursor:pointer; flex:1; padding:12px; background:rgba(30,30,50,0.9); border:2px solid #ffd700; border-radius:8px;">
                    <h4 style="color:#ffd700; margin:0 0 5px 0;">Titanen-Panzerung</h4>
                    <p style="font-size:0.75rem; color:#aaa; margin:0;">+100 Max HP & +20% Rüstung</p>
                </div>
                <div class="upgrade-card" id="boss-opt-2" style="cursor:pointer; flex:1; padding:12px; background:rgba(30,30,50,0.9); border:2px solid #00d2d3; border-radius:8px;">
                    <h4 style="color:#00d2d3; margin:0 0 5px 0;">Zorn der Götter</h4>
                    <p style="font-size:0.75rem; color:#aaa; margin:0;">+30% Schaden & +20% Krit-Chance</p>
                </div>
            </div>
            <button id="boss-sell-btn" class="btn btn-secondary" style="width:100%;">Für $100 Verkaufen</button>
        </div>
    `;
    document.body.appendChild(bossUpgradeModalEl);

    document.getElementById('boss-opt-1').onclick = () => {
        sounds.playClick();
        player.maxHp += 100; player.hp += 100; player.armor += 0.20;
        bossUpgradeModalEl.remove();
        openShop();
    };

    document.getElementById('boss-opt-2').onclick = () => {
        sounds.playClick();
        player.damageMult += 0.30; player.critChance += 0.20;
        bossUpgradeModalEl.remove();
        openShop();
    };

    document.getElementById('boss-sell-btn').onclick = () => {
        sounds.playClick();
        player.money += 100;
        bossUpgradeModalEl.remove();
        openShop();
    };
}

function gameLoop(timestamp) {
    if (gameState !== 'PLAYING') return;

    if (!lastTime) lastTime = timestamp;
    let dt = (timestamp - lastTime) / 1000;
    lastTime = timestamp;
    if (isNaN(dt) || dt > 0.1 || dt <= 0) dt = 0.016;

    totalSurvivalTime += dt;

    ctx.clearRect(0, 0, canvas.width, canvas.height);
    drawGrid();

    for (let i = dustParticles.length - 1; i >= 0; i--) {
        dustParticles[i].update(dt); dustParticles[i].draw();
        if (dustParticles[i].alpha <= 0) dustParticles.splice(i, 1);
    }

    spawnTimer += dt;
    const spawnInterval = Math.max(0.18, 1.1 * Math.pow(0.88, currentWave - 1));
    if (spawnTimer >= spawnInterval) {
        spawnNextEnemy();
        spawnTimer = 0;
    }

    player.update(dt); player.draw();

    for (let i = bullets.length - 1; i >= 0; i--) {
        const b = bullets[i]; b.update(dt); b.draw();
        if (b.markedForDeletion) { bullets.splice(i, 1); continue; }
        for (let enemy of enemies) {
            if (!enemy.isSpawning && !b.hitEnemies.has(enemy) && Math.hypot(b.x - enemy.x, b.y - enemy.y) < b.radius + enemy.radius) {
                b.hitEnemies.add(enemy);
                damageEnemy(enemy, b.damage, b.isCrit, b);
                if (b.isExplosive) b.explode();
                if (b.penetration > 0) b.penetration--;
                else { bullets.splice(i, 1); break; }
            }
        }
    }

    for (let i = enemyBullets.length - 1; i >= 0; i--) {
        const eb = enemyBullets[i]; eb.update(dt); eb.draw();
        if (eb.markedForDeletion) { enemyBullets.splice(i, 1); continue; }
        if (Math.hypot(eb.x - player.x, eb.y - player.y) < eb.radius + player.radius) {
            applyDamageToPlayer(eb.damage); enemyBullets.splice(i, 1);
        }
    }

    for (let i = meleeSlashes.length - 1; i >= 0; i--) {
        const slash = meleeSlashes[i]; slash.life -= dt;
        ctx.save(); ctx.beginPath(); ctx.arc(slash.x, slash.y, slash.range, slash.angle - 0.5, slash.angle + 0.5);
        ctx.strokeStyle = '#00ff88'; ctx.lineWidth = 4; ctx.stroke(); ctx.restore();
        if (slash.life <= 0) meleeSlashes.splice(i, 1);
    }

    for (let i = 0; i < enemies.length; i++) {
        for (let j = i + 1; j < enemies.length; j++) {
            let e1 = enemies[i], e2 = enemies[j];
            if (e1.isSpawning || e2.isSpawning) continue;
            let dx = e2.x - e1.x, dy = e2.y - e1.y;
            let dist = Math.hypot(dx, dy);
            let minDist = e1.radius + e2.radius;
            if (dist < minDist && dist > 0) {
                let overlap = minDist - dist;
                let nx = dx / dist, ny = dy / dist;
                let push = overlap * 0.15;
                e1.x -= nx * push; e1.y -= ny * push;
                e2.x += nx * push; e2.y += ny * push;
            }
        }
    }

    for (let i = enemies.length - 1; i >= 0; i--) {
        const enemy = enemies[i]; enemy.update(dt); enemy.draw();
        if (enemy.hp <= 0) { enemies.splice(i, 1); waveEnemiesKilled++; continue; }

        if (!enemy.isSpawning) {
            const dist = Math.hypot(player.x - enemy.x, player.y - enemy.y);
            const minDist = player.radius + enemy.radius;
            if (dist < minDist && dist > 0) {
                const overlap = minDist - dist;
                const nx = (player.x - enemy.x) / dist, ny = (player.y - enemy.y) / dist;
                player.x += nx * overlap * 0.5; player.y += ny * overlap * 0.5;
                enemy.x -= nx * overlap * 0.5; enemy.y -= ny * overlap * 0.5;
                player.x = Math.max(player.radius, Math.min(canvas.width - player.radius, player.x));
                player.y = Math.max(player.radius, Math.min(canvas.height - player.radius, player.y));
                if (enemy.attackTimer <= 0) {
                    applyDamageToPlayer(enemy.contactDamage);
                    enemy.attackTimer = enemy.attackCooldown;
                }
            }
        }
    }

    for (let i = moneyCoins.length - 1; i >= 0; i--) {
        const coin = moneyCoins[i]; coin.update(dt); coin.draw();
        if (Math.hypot(player.x - coin.x, player.y - coin.y) < player.radius + coin.radius) {
            sounds.playPickup();
            const gainedMoney = Math.ceil(coin.value * player.moneyMult);
            player.money += gainedMoney;
            floatingTexts.push(new FloatingText(coin.x, coin.y, `+$${gainedMoney}`, '#ffd700'));
            moneyCoins.splice(i, 1);
        }
    }

    for (let i = healthPacks.length - 1; i >= 0; i--) {
        const hpPack = healthPacks[i]; hpPack.update(dt); hpPack.draw();
        if (Math.hypot(player.x - hpPack.x, player.y - hpPack.y) < player.radius + hpPack.radius) {
            sounds.playPickup();
            player.hp = Math.min(player.maxHp, player.hp + hpPack.healAmount);
            floatingTexts.push(new FloatingText(hpPack.x, hpPack.y, `+${hpPack.healAmount} HP`, '#2ed573'));
            healthPacks.splice(i, 1);
        }
    }

    for (let i = particles.length - 1; i >= 0; i--) { particles[i].update(dt); particles[i].draw(); if (particles[i].alpha <= 0) particles.splice(i, 1); }
    for (let i = floatingTexts.length - 1; i >= 0; i--) { floatingTexts[i].update(dt); floatingTexts[i].draw(); if (floatingTexts[i].alpha <= 0) floatingTexts.splice(i, 1); }

    updateHUD();

    if (waveEnemiesSpawned >= waveTotalEnemies && enemies.length === 0) {
        checkAchievementsOnWaveEnd();
        endWave();
        return;
    }

    requestAnimationFrame(gameLoop);
}

function drawGrid() {
    ctx.strokeStyle = '#1a1a28'; ctx.lineWidth = 1; const size = 40;
    for (let x = 0; x < canvas.width; x += size) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, canvas.height); ctx.stroke(); }
    for (let y = 0; y < canvas.height; y += size) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(canvas.width, y); ctx.stroke(); }
}

function updateHUD() {
    hpText.textContent = `${Math.ceil(player.hp)}/${player.maxHp}`;
    hpBar.style.width = `${Math.max(0, (player.hp / player.maxHp) * 100)}%`;
    xpBar.style.width = `${(player.xp / player.xpToNextLevel) * 100}%`;
    levelDisplay.textContent = player.level; moneyDisplay.textContent = player.money;
    scoreDisplay.textContent = Math.floor(player.score);
    waveDisplay.textContent = `Welle ${currentWave}`;
    enemiesLeftDisplay.textContent = `Gegner: ${waveEnemiesKilled} / ${waveTotalEnemies}`;
    weaponDisplay.textContent = `Waffen: ${player.equippedWeapons.map(w => w.name).join(', ')}`;
}

function formatTime(seconds) {
    const mins = Math.floor(seconds / 60).toString().padStart(2, '0');
    const secs = Math.floor(seconds % 60).toString().padStart(2, '0');
    return `${mins}:${secs}`;
}

async function sendBugReport() {
    const report = bugText.value.trim();
    if (!report) return alert('Bitte gib eine Beschreibung ein!');
    try {
        const res = await fetch('/api/bug-report', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ name: playerName || 'Anonym', report })
        });
        const data = await res.json();
        alert(data.message || 'Bug gemeldet!');
        bugText.value = ''; closeBugReport();
    } catch (e) { alert('Fehler beim Senden des Bug-Reports!'); }
}

function openBugReport(fromState) {
    previousStateBeforeBug = fromState;
    if (fromState === 'MENU') startScreen.classList.add('hidden');
    if (fromState === 'PAUSED') pauseScreen.classList.add('hidden');
    bugScreen.classList.remove('hidden');
}

function closeBugReport() {
    bugScreen.classList.add('hidden');
    if (previousStateBeforeBug === 'MENU') startScreen.classList.remove('hidden');
    if (previousStateBeforeBug === 'PAUSED') pauseScreen.classList.remove('hidden');
}

async function submitLeaderboard() {
    if (!player) return;
    const score = Math.floor(player.score);
    const timeStr = formatTime(totalSurvivalTime);
    try {
        const res = await fetch('/api/leaderboard', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                name: playerName,
                score,
                wave: currentWave,
                classId: player.classId,
                withPrestige: usePrestigeUpgrades,
                time: timeStr,
                version: GAME_VERSION
            })
        });
        const data = await res.json();
        cachedScores = Array.isArray(data) ? data : (data.leaderboard || data.scores || []);
        renderLeaderboard('gameover-leaderboard', cachedScores);
    } catch (e) { console.error('Fehler beim Leaderboard-Update:', e); }
}

async function deleteSaveGame() {
    if (!playerName) return;
    try {
        await fetch(`/api/save/${encodeURIComponent(playerName)}`, { method: 'DELETE' });
        loadBtn.classList.add('hidden');
    } catch (e) { console.error('Fehler beim Löschen des Spielstands:', e); }
}

async function checkSaveGame(name) {
    if (!name.trim()) { loadBtn.classList.add('hidden'); return false; }
    try {
        const res = await fetch(`/api/save/${encodeURIComponent(name.trim())}`);
        const data = await res.json();
        if (data.success) {
            loadBtn.classList.remove('hidden');
            return true;
        } else {
            loadBtn.classList.add('hidden');
            return false;
        }
    } catch {
        loadBtn.classList.add('hidden');
        return false;
    }
}

async function saveGameProgress() {
    if (!player) return;
    const saveData = {
        playerName, currentWave, totalSurvivalTime, usePrestigeUpgrades,
        waveTotalEnemies, waveEnemiesSpawned, waveEnemiesKilled,
        playerStats: {
            classId: player.classId,
            hp: player.hp, maxHp: player.maxHp, speedMult: player.speedMult, speedFlat: player.speedFlat,
            level: player.level, xp: player.xp, xpToNextLevel: player.xpToNextLevel,
            money: player.money, score: player.score, damageMult: player.damageMult,
            fireRateMult: player.fireRateMult, hpRegen: player.hpRegen,
            armor: player.armor, critChance: player.critChance, critDamageMult: player.critDamageMult,
            rangeMult: player.rangeMult, sprintBonus: player.sprintBonus,
            pickupRangeMult: player.pickupRangeMult, moneyMult: player.moneyMult, xpMult: player.xpMult,
            bulletPenetration: player.bulletPenetration, lifesteal: player.lifesteal,
            isCritLocked: player.isCritLocked, maxWeaponSlots: player.maxWeaponSlots,
            itemLimitBonus: player.itemLimitBonus,
            equippedWeapons: player.equippedWeapons, ownedItems: player.ownedItems
        }
    };

    try {
        const res = await fetch('/api/save', {
            method: 'POST', headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ name: playerName, saveData })
        });
        const data = await res.json();
        alert(data.message || 'Spielstand gespeichert!');
        checkSaveGame(playerName);
        await submitLeaderboard();
    } catch (e) { alert('Fehler beim Speichern!'); }
}

async function loadGameProgress() {
    if (!playerName) return;
    try {
        const res = await fetch(`/api/save/${encodeURIComponent(playerName)}`);
        const data = await res.json();
        if (!data.success) return;

        const s = data.saveData;
        currentWave = s.currentWave;
        totalSurvivalTime = s.totalSurvivalTime;
        usePrestigeUpgrades = s.usePrestigeUpgrades !== undefined ? s.usePrestigeUpgrades : true;
        waveTotalEnemies = s.waveTotalEnemies || (10 + (currentWave - 1) * 6);
        waveEnemiesSpawned = s.waveEnemiesSpawned || 0;
        waveEnemiesKilled = s.waveEnemiesKilled || 0;
        wavePercentages = generateWaveProbabilities();

        player = new Player(canvas.width / 2, canvas.height / 2, s.playerStats.classId || 'circle');
        Object.assign(player, s.playerStats);
        player.ownedItems = s.playerStats.ownedItems || [];

        enemies = []; bullets = []; enemyBullets = []; moneyCoins = []; healthPacks = []; particles = []; dustParticles = []; floatingTexts = [];
        pendingLevelUps = 0;

        startScreen.classList.add('hidden'); pauseScreen.classList.add('hidden'); hud.classList.remove('hidden');
        gameState = 'PLAYING'; lastTime = performance.now(); requestAnimationFrame(gameLoop);
    } catch (e) { alert('Fehler beim Laden!'); }
}

function endWave() {
    moneyCoins.forEach((coin) => {
        if (coin.spawnWave < currentWave) {
            const gainedMoney = Math.ceil(coin.value * player.moneyMult);
            player.money += gainedMoney;
        }
    });
    moneyCoins = moneyCoins.filter(coin => coin.spawnWave === currentWave);

    healthPacks = []; enemies = []; bullets = []; enemyBullets = []; dustParticles = [];
    player.hp = player.maxHp;

    if (currentWave % 5 === 0) {
        showBossUpgradeModal();
    } else if (pendingLevelUps > 0) {
        showLevelUpModal();
    } else {
        openShop();
    }
}

function showLevelUpModal() {
    gameState = 'LEVEL_UP';
    hud.classList.add('hidden'); shopScreen.classList.add('hidden'); levelUpScreen.classList.remove('hidden');
    levelupSubtitle.textContent = `${getTrans('remaining_upgrades')}: ${pendingLevelUps}`;
    upgradeContainer.innerHTML = '';

    const shuffled = [...UPGRADES_POOL].sort(() => 0.5 - Math.random());
    shuffled.slice(0, 4).forEach(up => {
        const card = document.createElement('div');
        card.className = 'upgrade-card';
        const titleStr = typeof up.title === 'object' ? (up.title[currentLang] || up.title.de) : up.title;
        const descStr = typeof up.desc === 'object' ? (up.desc[currentLang] || up.desc.de) : up.desc;
        card.innerHTML = `<h4>${titleStr}</h4><p>${descStr}</p>`;
        card.addEventListener('mouseenter', () => sounds.playHover());
        card.onclick = () => {
            sounds.playClick(); up.apply(player); pendingLevelUps--;
            if (pendingLevelUps > 0) showLevelUpModal();
            else { levelUpScreen.classList.add('hidden'); openShop(); }
        };
        upgradeContainer.appendChild(card);
    });
}

function openShop() {
    gameState = 'SHOP';
    setupShopDOM();
    pinnedTooltipSlotIndex = -1;
    hud.classList.add('hidden'); levelUpScreen.classList.add('hidden'); shopScreen.classList.remove('hidden');
    if (shopMoneyDisplay) shopMoneyDisplay.textContent = player.money;
    if (shopSlotsText) shopSlotsText.textContent = `${getTrans('shop_slots')}: ${player.equippedWeapons.length} / ${player.maxWeaponSlots}`;
    
    renderShopStats();
    renderShopInventory();
    renderPassiveItemInventory();
    updateRerollButton();
    generateShopOffers();
}

function renderShopStats() {
    const statsPanel = document.getElementById('shop-stats-panel');
    if (!statsPanel || !player) return;

    const critDmg = Math.round(((player.critDamageMult || 2.0)) * 100);
    const sprintDmg = Math.round((player.sprintBonus || 0.30) * 100);
    const rangeVal = Math.round((player.rangeMult || 1.0) * 100);
    const lifestealVal = ((player.lifesteal || 0) * 100).toFixed(1);

    statsPanel.innerHTML = `
        <h3>${getTrans('stats_title')}</h3>
        <div class="stat-row"><span class="stat-label">${getTrans('stat_hp')}:</span><span class="stat-val">${player.maxHp}</span></div>
        <div class="stat-row"><span class="stat-label">${getTrans('stat_dmg')}:</span><span class="stat-val">+${Math.round((player.damageMult - 1) * 100)}%</span></div>
        <div class="stat-row"><span class="stat-label">${getTrans('stat_speed')}:</span><span class="stat-val">+${Math.round((player.speedMult - 1) * 100)}%</span></div>
        <div class="stat-row"><span class="stat-label">${getTrans('stat_firerate')}:</span><span class="stat-val">+${Math.round((player.fireRateMult - 1) * 100)}%</span></div>
        <div class="stat-row"><span class="stat-label">${getTrans('stat_lifesteal')}:</span><span class="stat-val">${lifestealVal}%</span></div>
        <div class="stat-row"><span class="stat-label">${getTrans('stat_pen')}:</span><span class="stat-val">+${player.bulletPenetration || 0}</span></div>
        <div class="stat-row"><span class="stat-label">${getTrans('stat_regen')}:</span><span class="stat-val">${player.hpRegen}</span></div>
        <div class="stat-row"><span class="stat-label">${getTrans('stat_armor')}:</span><span class="stat-val">${Math.round(player.armor * 100)}%</span></div>
        <div class="stat-row"><span class="stat-label">${getTrans('stat_crit')}:</span><span class="stat-val">${Math.round(player.critChance * 100)}%</span></div>
        <div class="stat-row"><span class="stat-label">${getTrans('stat_crit_dmg')}:</span><span class="stat-val">${critDmg}%</span></div>
        <div class="stat-row"><span class="stat-label">${getTrans('stat_range')}:</span><span class="stat-val">${rangeVal}%</span></div>
        <div class="stat-row"><span class="stat-label">${getTrans('stat_sprint')}:</span><span class="stat-val">+${sprintDmg}%</span></div>
        <div class="stat-row"><span class="stat-label">${getTrans('stat_magnet')}:</span><span class="stat-val">+${Math.round((player.pickupRangeMult - 1) * 100)}%</span></div>
        <div class="stat-row"><span class="stat-label">${getTrans('stat_money')}:</span><span class="stat-val">${Math.round((player.moneyMult - 1) * 100)}%</span></div>
        <div class="stat-row"><span class="stat-label">${getTrans('stat_xp')}:</span><span class="stat-val">+${Math.round((player.xpMult - 1) * 100)}%</span></div>
    `;
}

function renderShopInventory() {
    if (!shopInventoryGrid) return;
    shopInventoryGrid.innerHTML = '';

    for (let i = 0; i < player.maxWeaponSlots; i++) {
        const slotDiv = document.createElement('div');
        const isPinned = (pinnedTooltipSlotIndex === i);
        slotDiv.className = 'shop-inv-slot' + (isPinned ? ' pinned' : '');

        if (i < player.equippedWeapons.length) {
            const wp = player.equippedWeapons[i];
            const baseCat = WEAPON_CATALOG[wp.id];
            const icon = WEAPON_ICONS[wp.id] || '🔫';
            const sellPrice = Math.floor(baseCat.cost * wp.level * 0.6);
            const canSell = player.equippedWeapons.length > 1;

            slotDiv.innerHTML = `
                <div class="inv-slot-content">
                    <span class="inv-icon">${icon}</span>
                    <span class="inv-name">${wp.name}</span>
                </div>
                <div class="weapon-tooltip ${isPinned ? 'visible-tooltip' : ''}">
                    <h4>${wp.name}</h4>
                    <p><strong>${getTrans('label_type')}:</strong> ${wp.type === 'melee' ? getTrans('type_melee') : getTrans('type_ranged')}</p>
                    <p><strong>Spezialität:</strong> ${wp.speciality || 'Standard'}</p>
                    <p><strong>${getTrans('label_dmg')}:</strong> ${Math.round(wp.damage * player.damageMult)}</p>
                    <p><strong>${getTrans('label_rate')}:</strong> ${(wp.fireRate * player.fireRateMult).toFixed(1)}/s</p>
                    <p><strong>${getTrans('label_range')}:</strong> ${Math.round(wp.range * (player.rangeMult || 1.0))}</p>
                    <p style="color: #ffd700; margin-top: 5px;"><strong>${getTrans('label_sell')}:</strong> $${sellPrice}</p>
                    <button class="btn btn-secondary sell-btn" ${canSell ? '' : 'disabled'}>
                        ${canSell ? `${getTrans('btn_sell')} ($${sellPrice})` : getTrans('req_one_weapon')}
                    </button>
                </div>
            `;

            slotDiv.onclick = (e) => {
                e.stopPropagation(); sounds.playClick();
                pinnedTooltipSlotIndex = (pinnedTooltipSlotIndex === i) ? -1 : i;
                renderShopInventory();
            };

            const sellBtn = slotDiv.querySelector('.sell-btn');
            if (canSell) {
                sellBtn.onclick = (e) => {
                    e.stopPropagation(); sounds.playClick();
                    player.money += sellPrice; player.equippedWeapons.splice(i, 1);
                    pinnedTooltipSlotIndex = -1;
                    if (shopMoneyDisplay) shopMoneyDisplay.textContent = player.money;
                    if (shopSlotsText) shopSlotsText.textContent = `${getTrans('shop_slots')}: ${player.equippedWeapons.length} / ${player.maxWeaponSlots}`;
                    renderShopInventory(); renderShopStats(); updateRerollButton(); generateShopOffers();
                };
            }
        } else {
            slotDiv.innerHTML = `<span style="color: #555; font-size: 0.8rem;">${getTrans('empty_slot')}</span>`;
        }
        shopInventoryGrid.appendChild(slotDiv);
    }
}

function renderPassiveItemInventory() {
    if (!shopItemGrid || !player) return;
    shopItemGrid.innerHTML = '';
    
    const totalItemsCount = player.ownedItems ? player.ownedItems.length : 0;
    const maxItemsAllowed = 20 + (player.itemLimitBonus || 0);
    const limitTextEl = document.getElementById('shop-items-limit-text');
    if (limitTextEl) limitTextEl.textContent = `Max Items: ${totalItemsCount} / ${maxItemsAllowed}`;

    if (!player.ownedItems || player.ownedItems.length === 0) {
        shopItemGrid.innerHTML = `<span style="color:#777; font-size:0.85rem;">Keine passiven Items gekauft</span>`;
        return;
    }

    const counts = {};
    player.ownedItems.forEach((id, index) => {
        if (!counts[id]) counts[id] = { count: 0, indices: [] };
        counts[id].count++;
        counts[id].indices.push(index);
    });

    Object.entries(counts).forEach(([itemId, data]) => {
        const item = PASSIVE_ITEMS_CATALOG[itemId]; if (!item) return;
        const nameStr = typeof item.name === 'object' ? (item.name[currentLang] || item.name.de) : item.name;
        const descStr = typeof item.desc === 'object' ? (item.desc[currentLang] || item.desc.de) : item.desc;
        const slotDiv = document.createElement('div');
        slotDiv.className = 'shop-item-slot';
        slotDiv.innerHTML = `
            <span>${item.icon}</span>
            ${data.count > 1 ? `<span style="position:absolute; bottom:0; right:2px; font-size:0.6rem; background:#00d2d3; color:#000; padding:0 3px; border-radius:4px; font-weight:bold;">x${data.count}</span>` : ''}
            <div class="weapon-tooltip">
                <h4 style="margin:0 0 5px 0; color:#ffd700;">${item.icon} ${nameStr} ${data.count > 1 ? `(x${data.count})` : ''}</h4>
                <p style="margin:0 0 6px 0; font-size:0.8rem;">${descStr}</p>
                <button class="btn btn-secondary sell-item-btn" style="padding:2px 6px; font-size:0.7rem; width:100%;">Item Verkaufen</button>
            </div>
        `;
        
        const sellItemBtn = slotDiv.querySelector('.sell-item-btn');
        sellItemBtn.onclick = (e) => {
            e.stopPropagation();
            sounds.playClick();
            let idxToRemove = player.ownedItems.indexOf(itemId);
            if (idxToRemove > -1) {
                player.ownedItems.splice(idxToRemove, 1);
                let refund = Math.floor(item.cost * 0.5);
                player.money += refund;
                if (shopMoneyDisplay) shopMoneyDisplay.textContent = player.money;
                renderPassiveItemInventory();
                renderShopStats();
                generateShopOffers();
            }
        };

        shopItemGrid.appendChild(slotDiv);
    });
}

function updateRerollButton() {
    if (!rerollBtn) return;
    rerollBtn.textContent = `🎲 ${getTrans('btn_reroll')} ($${rerollCost})`;
    rerollBtn.disabled = !player || player.money < rerollCost;
}

function handleReroll() {
    if (!player || player.money < rerollCost) return;
    sounds.playClick();
    player.money -= rerollCost; rerollCost += 15;
    if (shopMoneyDisplay) shopMoneyDisplay.textContent = player.money;
    updateRerollButton(); generateShopOffers(); renderShopStats();
}

function generateShopOffers() {
    if (!shopOffersContainer) return;
    shopOffersContainer.innerHTML = '';
    const possibleOffers = [];

    const totalItemsCount = player.ownedItems ? player.ownedItems.length : 0;
    const maxItemsAllowed = 20 + (player.itemLimitBonus || 0);
    const itemsFull = totalItemsCount >= maxItemsAllowed;
    const weaponsFull = player.equippedWeapons.length >= player.maxWeaponSlots;

    if (!itemsFull) {
        Object.values(PASSIVE_ITEMS_CATALOG).forEach(item => {
            const currentCount = player.ownedItems ? player.ownedItems.filter(id => id === item.id).length : 0;
            if (currentCount < 2) {
                const nameStr = typeof item.name === 'object' ? (item.name[currentLang] || item.name.de) : item.name;
                const descStr = typeof item.desc === 'object' ? (item.desc[currentLang] || item.desc.de) : item.desc;
                possibleOffers.push({ type: 'item', itemId: item.id, item: item, title: `${item.icon} ${nameStr} ${currentCount > 1 ? '' : (currentCount === 1 ? '(2. Kauf)' : '')}`, desc: descStr, cost: item.cost * (currentCount === 1 ? 1.5 : 1) });
            }
        });
    }

    player.equippedWeapons.forEach((w, idx) => {
        if (w.level < 5) {
            const nextLevel = w.level + 1;
            const upgradeCost = Math.floor(w.cost * 0.8 * nextLevel);
            possibleOffers.push({
                type: 'upgrade', weaponIndex: idx,
                title: `${WEAPON_ICONS[w.id] || ''} ${w.baseName} MK${nextLevel}`,
                desc: currentLang === 'en' ? `Upgrade! Damage +35%, Fire Rate +15%` : `Upgrade! Schaden +35%, Feuerrate +15%`,
                cost: upgradeCost
            });
        }
    });

    Object.values(WEAPON_CATALOG).forEach(baseWp => {
        if (baseWp.shopWeight && Math.random() > baseWp.shopWeight) return;
        const currentRange = Math.round(baseWp.range * (player ? player.rangeMult || 1.0 : 1.0));
        possibleOffers.push({
            type: 'weapon', typeId: baseWp.id,
            title: `${WEAPON_ICONS[baseWp.id] || ''} ${baseWp.baseName} MK1`,
            desc: `${getTrans('label_dmg')}: ${baseWp.damage} | ${getTrans('label_range')}: ${currentRange} | Spezialität: ${baseWp.speciality}`,
            cost: baseWp.cost
        });
    });

    const selected = [];
    const shuffled = [...possibleOffers].sort(() => 0.5 - Math.random());
    let weaponCountInSelected = 0;

    for (let offer of shuffled) {
        if (selected.length >= 4) break;
        const isDuplicate = selected.some(s => {
            if (s.type === 'item' && offer.type === 'item') return s.itemId === offer.itemId;
            if (s.type === 'weapon' && offer.type === 'weapon') return s.typeId === offer.typeId;
            if (s.type === 'upgrade' && offer.type === 'upgrade') return s.weaponIndex === offer.weaponIndex;
            return false;
        });
        if (isDuplicate) continue;

        if (weaponsFull && offer.type === 'weapon') {
            if (weaponCountInSelected >= 2) continue;
            weaponCountInSelected++;
        }
        selected.push(offer);
    }

    selected.forEach(offer => {
        const card = document.createElement('div');
        card.className = 'shop-offer-card';
        let slotsFull = offer.type === 'weapon' && weaponsFull;
        let itemLimitReached = offer.type === 'item' && itemsFull;
        let currentCount = offer.type === 'item' ? player.ownedItems.filter(id => id === offer.itemId).length : 0;
        let maxStackReached = currentCount >= 2;

        const canAfford = player.money >= offer.cost && !slotsFull && !itemLimitReached && !maxStackReached;

        let warningText = '';
        if (slotsFull) warningText = `<p style="color:#ff4757; font-weight:bold;">${getTrans('slots_full')}</p>`;
        else if (itemLimitReached) warningText = `<p style="color:#ff4757; font-weight:bold;">${getTrans('items_full')}</p>`;
        else if (maxStackReached) warningText = `<p style="color:#ff4757; font-weight:bold;">${getTrans('item_max_stack')}</p>`;

        card.innerHTML = `
            <div>
                <h4>${offer.title}</h4>
                <p>${offer.desc}</p>
                ${warningText}
            </div>
            <button class="btn" style="padding:4px 8px; font-size:0.8rem;" ${canAfford ? '' : 'disabled'}>
                $ ${Math.round(offer.cost)} ${getTrans('btn_buy')}
            </button>
        `;

        const btn = card.querySelector('button');
        btn.addEventListener('mouseenter', () => sounds.playHover());
        if (canAfford) {
            btn.onclick = () => {
                if (player.money < offer.cost) return;
                sounds.playClick();
                wavePurchasedAnythingThisWave = true;
                player.money -= Math.round(offer.cost);
                if (offer.type === 'item') {
                    if (!player.ownedItems) player.ownedItems = [];
                    player.ownedItems.push(offer.itemId);
                    offer.item.apply(player);
                } else if (offer.type === 'upgrade') {
                    const wp = player.equippedWeapons[offer.weaponIndex];
                    wp.level++; wp.name = `${wp.baseName} MK${wp.level}`;
                    wp.damage = Math.floor(wp.damage * 1.35);
                    wp.fireRate = parseFloat((wp.fireRate * 1.15).toFixed(2));
                } else if (offer.type === 'weapon') {
                    player.equippedWeapons.push(player.createWeaponInstance(offer.typeId));
                }
                if (shopMoneyDisplay) shopMoneyDisplay.textContent = player.money;
                if (shopSlotsText) shopSlotsText.textContent = `${getTrans('shop_slots')}: ${player.equippedWeapons.length} / ${player.maxWeaponSlots}`;
                renderShopInventory(); renderPassiveItemInventory(); renderShopStats(); updateRerollButton(); generateShopOffers();
            };
        }
        shopOffersContainer.appendChild(card);
    });
}

function launchNewGame() {
    playerName = nameInput.value.trim() || 'Spieler';
    localStorage.setItem(LS_NAME_KEY, playerName);

    player = new Player(canvas.width / 2, canvas.height / 2, selectedClassId);
    enemies = []; bullets = []; enemyBullets = []; moneyCoins = []; healthPacks = []; particles = []; dustParticles = []; floatingTexts = [];
    totalSurvivalTime = 0; pendingLevelUps = 0;

    initWave(1);
    startScreen.classList.add('hidden'); hud.classList.remove('hidden');
    gameState = 'PLAYING'; lastTime = performance.now(); requestAnimationFrame(gameLoop);
}

document.querySelectorAll('.open-bug-btn').forEach(btn => {
    btn.onclick = () => { sounds.playClick(); openBugReport(gameState === 'MENU' ? 'MENU' : 'PAUSED'); };
});

sendBugBtn.onclick = sendBugReport;
closeBugBtn.onclick = () => { sounds.playClick(); closeBugReport(); };

if (playerName) { nameInput.value = playerName; checkSaveGame(playerName); }
nameInput.addEventListener('input', () => {
    playerName = nameInput.value.trim();
    localStorage.setItem(LS_NAME_KEY, playerName);
    checkSaveGame(playerName);
});

volumeSlider.value = Math.round(masterVolume * 100);
volumeSlider.addEventListener('input', () => {
    masterVolume = parseFloat(volumeSlider.value) / 100;
    localStorage.setItem(LS_VOL_KEY, masterVolume);
});

if (musicToggle) {
    musicToggle.checked = musicEnabled;
    musicToggle.addEventListener('change', () => {
        musicEnabled = musicToggle.checked;
        localStorage.setItem(LS_MUSIC_KEY, musicEnabled);
        if (musicEnabled) sounds.startBGM();
        else sounds.stopBGM();
    });
}

langSelect.value = currentLang;
langSelect.addEventListener('change', () => {
    currentLang = langSelect.value;
    localStorage.setItem(LS_LANG_KEY, currentLang);
    updateLanguageUI();
});

menuSettingsBtn.onclick = () => { sounds.playClick(); openSettings('MENU'); };
pauseSettingsBtn.onclick = () => { sounds.playClick(); openSettings('PAUSED'); };
closeSettingsBtn.onclick = () => { sounds.playClick(); closeSettings(); };

resumeBtn.onclick = () => { sounds.playClick(); resumeGame(); };
saveBtn.onclick = () => { sounds.playClick(); saveGameProgress(); };

quitBtn.onclick = () => { sounds.playClick(); pauseScreen.classList.add('hidden'); confirmScreen.classList.remove('hidden'); };

confirmYesBtn.onclick = async () => {
    sounds.playClick();
    await deleteSaveGame();
    await submitLeaderboard();
    confirmScreen.classList.add('hidden'); startScreen.classList.remove('hidden');
    gameState = 'MENU'; sounds.startBGM();
};

confirmNoBtn.onclick = async () => {
    sounds.playClick();
    confirmScreen.classList.add('hidden');
    const hasSave = await checkSaveGame(playerName);
    if (hasSave) {
        await loadGameProgress();
    } else {
        pauseScreen.classList.remove('hidden');
    }
};

startBtn.onclick = async () => {
    sounds.init(); sounds.playClick();
    const hasSave = await checkSaveGame(playerName);
    if (hasSave) {
        openOverwriteConfirmModal(() => {
            openClassSelectModal();
        });
    } else {
        openClassSelectModal();
    }
};

loadBtn.onclick = () => { sounds.init(); sounds.playClick(); loadGameProgress(); };

restartBtn.onclick = () => {
    sounds.init(); sounds.playClick();
    player = new Player(canvas.width / 2, canvas.height / 2, selectedClassId);
    enemies = []; bullets = []; enemyBullets = []; moneyCoins = []; healthPacks = []; particles = []; dustParticles = []; floatingTexts = [];
    totalSurvivalTime = 0; pendingLevelUps = 0;

    initWave(1);
    gameOverScreen.classList.add('hidden'); hud.classList.remove('hidden');
    gameState = 'PLAYING'; lastTime = performance.now(); requestAnimationFrame(gameLoop);
};

async function endGame() {
    gameState = 'GAMEOVER'; hud.classList.add('hidden'); gameOverScreen.classList.remove('hidden');
    sounds.startBGM();
    const score = Math.floor(player.score);
    const timeStr = formatTime(totalSurvivalTime);
    finalStats.textContent = `Spieler: ${playerName} | Welle: ${currentWave} | Zeit: ${timeStr} | Punkte: ${score}`;

    if (currentWave >= 20) {
        prestigeData.points = (prestigeData.points || 0) + 5;
        localStorage.setItem(LS_PRESTIGE_KEY, JSON.stringify(prestigeData));
    }

    await submitLeaderboard();
    await deleteSaveGame();
}

async function loadLeaderboard() {
    try {
        const res = await fetch('/api/leaderboard');
        const data = await res.json();
        cachedScores = Array.isArray(data) ? data : (data.leaderboard || data.scores || []);
        renderLeaderboard('gameover-leaderboard', cachedScores);
    } catch (e) { console.error('Fehler beim Laden des Leaderboards:', e); }
}

function renderLeaderboard(elementId, scores) {
    const list = document.getElementById(elementId);
    if (!list) return;

    list.innerHTML = '';
    const listData = Array.isArray(scores) ? scores : [];
    if (listData.length === 0) { list.innerHTML = '<li><span>Noch keine Einträge</span></li>'; return; }
    
    if (listData.length > 0 && listData[0].name === playerName) {
        unlockAchievement('top_1_any');
        unlockAchievement('top_1_all');
    }

    listData.slice(0, 5).forEach((entry, idx) => {
        const li = document.createElement('li');
        const waveInfo = entry.wave ? `Welle ${entry.wave}` : '';
        const classIcon = CLASSES[entry.classId]?.icon || '🔴';
        
        li.className = 'menu-tooltip-wrapper';
        li.innerHTML = `
            <span>#${idx + 1} ${classIcon} ${entry.name || 'Anonym'} <span class="leaderboard-details">(${waveInfo})</span></span>
            <span><strong>${entry.score || 0} pts</strong></span>
        `;
        list.appendChild(li);
    });
}

document.querySelectorAll('button, input, textarea').forEach(elem => {
    elem.addEventListener('mouseenter', () => sounds.playHover());
});

window.addEventListener('click', () => { if (gameState === 'MENU') sounds.startBGM(); }, { once: true });

injectMainMenuButtons();
injectPauseMenuButton();
setupShopDOM();
updateLanguageUI();
sounds.startBGM();
setInterval(loadLeaderboard, 5000);
loadLeaderboard();