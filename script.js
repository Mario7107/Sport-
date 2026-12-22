const THEME_STORAGE_KEY = "sportm_dark_mode";
const FAVORITE_TEAM_STORAGE_KEY = "sportm_favorite_team";
const LANG_STORAGE_KEY = "sportm_lang";
const FAVORITES_STORAGE_KEY = "sportm_favorites";

// Sostituisci con il tuo NUOVO token personale generato su football-data.org (non condividerlo in pubblico)
const API_KEY = "LA_TUA_API_KEY";

const translations = {
  it: {
    leaguesTitle: "Campionati",
    backBtn: "← Indietro",
    navAll: "Tutte",
    navLive: "Live",
    navFavorites: "Preferiti",
    navProfile: "Profilo",
    openStandingsBtn: "Classifica e altro",
    showAllDates: "Mostra tutte le date",
    showTodayOnly: "Solo oggi",
    searchTeamPlaceholder: "Cerca squadra (es. Inter, Milan)...",
    filterAll: "Tutte",
    filterScheduled: "In programma",
    filterFinished: "Terminate",
    emptyFiltered: "Nessuna partita corrisponde ai filtri selezionati.",
    liveTitle: "Partite Live",
    liveSeason: "In corso ora",
    favoritesTitle: "Partite Preferite",
    favoritesSeason: "Salvate",
    emptyLive: "Nessuna partita in diretta al momento.",
    emptyFavorites: "Non hai ancora salvato partite nei preferiti.",
    emptyToday: "Nessuna partita in programma oggi per questo campionato.",
    emptyUpcoming: "Nessuna partita in programma.",
    emptyPast: "Nessun risultato precedente.",
    clearFavorites: "Svuota preferiti",
    tabStandings: "Classifica",
    tabScorers: "Marcatori",
    tabCalendar: "Calendario",
    tabResults: "Risultati precedenti",
    colPos: "#",
    colTeam: "Squadra",
    colPlayed: "PG",
    colWon: "V",
    colDrawn: "P",
    colLost: "S",
    colPoints: "Pt",
    colPlayer: "Giocatore",
    colGoals: "Gol",
    profileTitle: "Profilo",
    darkModeLabel: "Modalità scura",
    darkModeActiveDesc: "Attiva su tutta l'app",
    darkModeInactiveDesc: "Disattivata (tema chiaro)",
    enableDarkBtn: "Attiva",
    disableDarkBtn: "Disattiva",
    favoriteTeamLabel: "Squadra del cuore",
    noFavoriteTeam: "Nessuna",
    noneOption: "-- Nessuna --",
    languageLabel: "Lingua",
    savedFavoritesCount: "Partite nei preferiti:",
    close: "Chiudi",
    eventsTitle: "Marcatori, ammonizioni ed eventi chiave",
    noEventsScheduled: "Nessun evento disponibile: la partita non è ancora iniziata.",
    noEventsRecorded: "Nessun dettaglio su gol o cartellini registrato per questa partita.",
    goalLabel: "Gol",
    yellowCardLabel: "Ammonizione",
    statusLive: "In diretta",
    statusFinished: "Terminata",
    statusScheduled: "In programma",
    apiDemoData: "Dati di esempio (chiave non impostata)",
    apiUpdatedAt: "API aggiornata alle",
    apiRateLimited: "Limite richieste API raggiunto",
    apiError: "API non disponibile (dati locali)",
    refreshApiBtn: "Aggiorna",
    refreshingApiBtn: "Aggiorno..."
  },
  en: {
    leaguesTitle: "Leagues",
    backBtn: "← Back",
    navAll: "All",
    navLive: "Live",
    navFavorites: "Favorites",
    navProfile: "Profile",
    openStandingsBtn: "Standings & more",
    showAllDates: "Show all dates",
    showTodayOnly: "Today only",
    searchTeamPlaceholder: "Search team (e.g. Inter, Milan)...",
    filterAll: "All",
    filterScheduled: "Scheduled",
    filterFinished: "Finished",
    emptyFiltered: "No matches match the selected filters.",
    liveTitle: "Live Matches",
    liveSeason: "In progress now",
    favoritesTitle: "Favorite Matches",
    favoritesSeason: "Saved",
    emptyLive: "No live matches right now.",
    emptyFavorites: "You have not saved any favorite matches yet.",
    emptyToday: "No matches scheduled today for this league.",
    emptyUpcoming: "No upcoming matches.",
    emptyPast: "No past results.",
    clearFavorites: "Clear favorites",
    tabStandings: "Standings",
    tabScorers: "Top Scorers",
    tabCalendar: "Fixtures",
    tabResults: "Results",
    colPos: "#",
    colTeam: "Team",
    colPlayed: "MP",
    colWon: "W",
    colDrawn: "D",
    colLost: "L",
    colPoints: "Pts",
    colPlayer: "Player",
    colGoals: "Goals",
    profileTitle: "Profile",
    darkModeLabel: "Dark mode",
    darkModeActiveDesc: "Enabled across the app",
    darkModeInactiveDesc: "Disabled (light theme)",
    enableDarkBtn: "Enable",
    disableDarkBtn: "Disable",
    favoriteTeamLabel: "Favorite team",
    noFavoriteTeam: "None",
    noneOption: "-- None --",
    languageLabel: "Language",
    savedFavoritesCount: "Saved favorites:",
    close: "Close",
    eventsTitle: "Goals, cards & key events",
    noEventsScheduled: "No match events yet: kickoff is scheduled.",
    noEventsRecorded: "No detailed goal or card events recorded for this match.",
    goalLabel: "Goal",
    yellowCardLabel: "Yellow card",
    statusLive: "Live",
    statusFinished: "Full-Time",
    statusScheduled: "Scheduled",
    apiDemoData: "Sample data (no API key)",
    apiUpdatedAt: "API updated at",
    apiRateLimited: "API rate limit reached",
    apiError: "API unavailable (local data)",
    refreshApiBtn: "Refresh",
    refreshingApiBtn: "Updating..."
  },
  ru: {
    leaguesTitle: "Чемпионаты",
    backBtn: "← Назад",
    navAll: "Все",
    navLive: "Live",
    navFavorites: "Избранное",
    navProfile: "Профиль",
    openStandingsBtn: "Таблица и ещё",
    showAllDates: "Показать все даты",
    showTodayOnly: "Только сегодня",
    searchTeamPlaceholder: "Поиск команды (напр. Интер, Милан)...",
    filterAll: "Все",
    filterScheduled: "Запланированные",
    filterFinished: "Завершённые",
    emptyFiltered: "Нет матчей, подходящих под выбранные фильтры.",
    liveTitle: "Матчи Live",
    liveSeason: "Идут сейчас",
    favoritesTitle: "Избранные матчи",
    favoritesSeason: "Сохранённые",
    emptyLive: "Сейчас нет матчей в прямом эфире.",
    emptyFavorites: "Вы ещё не добавили матчи в избранное.",
    emptyToday: "На сегодня нет матчей в этом чемпионате.",
    emptyUpcoming: "Нет запланированных матчей.",
    emptyPast: "Нет прошлых результатов.",
    clearFavorites: "Очистить избранное",
    tabStandings: "Таблица",
    tabScorers: "Бомбардиры",
    tabCalendar: "Календарь",
    tabResults: "Результаты",
    colPos: "#",
    colTeam: "Команда",
    colPlayed: "И",
    colWon: "В",
    colDrawn: "Н",
    colLost: "П",
    colPoints: "О",
    colPlayer: "Игрок",
    colGoals: "Голы",
    profileTitle: "Профиль",
    darkModeLabel: "Тёмная тема",
    darkModeActiveDesc: "Включена во всём приложении",
    darkModeInactiveDesc: "Выключена (светлая тема)",
    enableDarkBtn: "Включить",
    disableDarkBtn: "Выключить",
    favoriteTeamLabel: "Любимая команда",
    noFavoriteTeam: "Нет",
    noneOption: "-- Нет --",
    languageLabel: "Язык",
    savedFavoritesCount: "Матчей в избранном:",
    close: "Закрыть",
    eventsTitle: "Голы, карточки и события",
    noEventsScheduled: "Событий пока нет: матч ещё не начался.",
    noEventsRecorded: "Подробные события голов или карточек для этого матча не указаны.",
    goalLabel: "Гол",
    yellowCardLabel: "Жёлтая карточка",
    statusLive: "В эфире",
    statusFinished: "Завершён",
    statusScheduled: "Запланирован",
    apiDemoData: "Тестовые данные (нет ключа API)",
    apiUpdatedAt: "API обновлено в",
    apiRateLimited: "Достигнут лимит запросов API",
    apiError: "API недоступно (локальные данные)",
    refreshApiBtn: "Обновить",
    refreshingApiBtn: "Обновление..."
  }
};

function escapeHTML(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function getTodayISO() {
  const d = new Date();
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function getRelativeDateISO(offsetDays) {
  const d = new Date();
  d.setDate(d.getDate() + offsetDays);
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

const leaguesData = [
  {
    id: "serie-a",
    name: "Serie A",
    season: "2026/2027",
    standings: [
      { pos: 1, team: "Inter", played: 16, won: 12, drawn: 2, lost: 2, points: 38 },
      { pos: 2, team: "Napoli", played: 16, won: 11, drawn: 3, lost: 2, points: 36 },
      { pos: 3, team: "Atalanta", played: 16, won: 10, drawn: 3, lost: 3, points: 33 },
      { pos: 4, team: "Juventus", played: 16, won: 9, drawn: 5, lost: 2, points: 32 },
      { pos: 5, team: "Lazio", played: 16, won: 9, drawn: 2, lost: 5, points: 29 },
      { pos: 6, team: "Milan", played: 16, won: 8, drawn: 4, lost: 4, points: 28 },
      { pos: 7, team: "Fiorentina", played: 16, won: 8, drawn: 3, lost: 5, points: 27 },
      { pos: 8, team: "Bologna", played: 16, won: 7, drawn: 5, lost: 4, points: 26 }
    ],
    scorers: [
      { pos: 1, player: "Marcus Thuram", team: "Inter", goals: 11 },
      { pos: 2, player: "Mateo Retegui", team: "Atalanta", goals: 10 },
      { pos: 3, player: "Moise Kean", team: "Fiorentina", goals: 9 }
    ],
    fixtures: [
      {
        id: 101,
        date: getTodayISO(),
        time: "18:30",
        durationMinutes: 105,
        home: "Inter",
        away: "Milan",
        homeScore: 2,
        awayScore: 1,
        status: "scheduled",
        label: "18:30",
        events: [
          { minute: "23'", type: "goal", team: "Inter", player: "M. Thuram" },
          { minute: "58'", type: "yellow_card", team: "Milan", player: "T. Hernandez" },
          { minute: "71'", type: "goal", team: "Milan", player: "R. Leao" },
          { minute: "84'", type: "goal", team: "Inter", player: "L. Martinez" }
        ]
      },
      { id: 102, date: getTodayISO(), time: "20:45", durationMinutes: 105, home: "Juventus", away: "Napoli", homeScore: 1, awayScore: 1, status: "scheduled", label: "20:45", events: [] },
      { id: 103, date: getRelativeDateISO(-2), time: "15:00", durationMinutes: 105, home: "Atalanta", away: "Napoli", homeScore: 2, awayScore: 2, status: "finished", label: "FIN", events: [] },
      { id: 104, date: getRelativeDateISO(-2), time: "18:00", durationMinutes: 105, home: "Fiorentina", away: "Bologna", homeScore: 1, awayScore: 3, status: "finished", label: "FIN", events: [] },
      { id: 105, date: getRelativeDateISO(4), time: "18:00", durationMinutes: 105, home: "Lazio", away: "Juventus", homeScore: 0, awayScore: 0, status: "scheduled", label: "18:00", events: [] },
      { id: 106, date: getRelativeDateISO(5), time: "20:45", durationMinutes: 105, home: "Milan", away: "Atalanta", homeScore: 0, awayScore: 0, status: "scheduled", label: "20:45", events: [] }
    ]
  },
  {
    id: "serie-b",
    name: "Serie B",
    season: "2026/2027",
    standings: [
      { pos: 1, team: "Sassuolo", played: 18, won: 12, drawn: 4, lost: 2, points: 40 },
      { pos: 2, team: "Palermo", played: 18, won: 11, drawn: 4, lost: 3, points: 37 },
      { pos: 3, team: "Pisa", played: 18, won: 9, drawn: 6, lost: 3, points: 33 },
      { pos: 4, team: "Bari", played: 18, won: 8, drawn: 5, lost: 5, points: 29 },
      { pos: 5, team: "Catanzaro", played: 18, won: 7, drawn: 6, lost: 5, points: 27 },
      { pos: 6, team: "Arezzo", played: 18, won: 7, drawn: 5, lost: 6, points: 26 }
    ],
    scorers: [
      { pos: 1, player: "Armand Lauriente", team: "Sassuolo", goals: 10 },
      { pos: 2, player: "Matteo Brunori", team: "Palermo", goals: 8 },
      { pos: 3, player: "Nicholas Bonfanti", team: "Pisa", goals: 7 }
    ],
    fixtures: [
      { id: 701, date: getTodayISO(), time: "20:30", durationMinutes: 105, home: "Sassuolo", away: "Pisa", homeScore: 2, awayScore: 1, status: "scheduled", label: "20:30", events: [] },
      { id: 702, date: getRelativeDateISO(-2), time: "15:00", durationMinutes: 105, home: "Palermo", away: "Virtus Entella", homeScore: 5, awayScore: 0, status: "finished", label: "FIN", events: [] },
      { id: 703, date: getRelativeDateISO(-2), time: "17:15", durationMinutes: 105, home: "Catanzaro", away: "Arezzo", homeScore: 1, awayScore: 1, status: "finished", label: "FIN", events: [] },
      { id: 704, date: getRelativeDateISO(4), time: "17:15", durationMinutes: 105, home: "Avellino", away: "Juve Stabia", homeScore: 0, awayScore: 0, status: "scheduled", label: "17:15", events: [] },
      { id: 705, date: getRelativeDateISO(5), time: "12:30", durationMinutes: 105, home: "Modena", away: "Palermo", homeScore: 0, awayScore: 0, status: "scheduled", label: "12:30", events: [] }
    ]
  },
  {
    id: "serie-c",
    name: "Serie C (Girone A)",
    season: "2026/2027",
    standings: [
      { pos: 1, team: "Padova", played: 18, won: 13, drawn: 3, lost: 2, points: 42 },
      { pos: 2, team: "Vicenza", played: 18, won: 12, drawn: 4, lost: 2, points: 40 },
      { pos: 3, team: "Feralpisalo", played: 18, won: 10, drawn: 4, lost: 4, points: 34 },
      { pos: 4, team: "Trento", played: 18, won: 9, drawn: 4, lost: 5, points: 31 }
    ],
    scorers: [
      { pos: 1, player: "Mattia Bortolussi", team: "Padova", goals: 11 },
      { pos: 2, player: "Claudio Morra", team: "Vicenza", goals: 9 },
      { pos: 3, player: "Daniele Di Molfetta", team: "Trento", goals: 7 }
    ],
    fixtures: [
      { id: 1001, date: getTodayISO(), time: "17:30", durationMinutes: 105, home: "Padova", away: "Vicenza", homeScore: 1, awayScore: 1, status: "scheduled", label: "17:30", events: [] },
      { id: 1002, date: getRelativeDateISO(-3), time: "20:30", durationMinutes: 105, home: "Feralpisalo", away: "Trento", homeScore: 2, awayScore: 0, status: "finished", label: "FIN", events: [] },
      { id: 1003, date: getRelativeDateISO(3), time: "15:00", durationMinutes: 105, home: "Trento", away: "Padova", homeScore: 0, awayScore: 0, status: "scheduled", label: "15:00", events: [] }
    ]
  },
  {
    id: "premier-league",
    name: "Premier League",
    season: "2026/2027",
    standings: [
      { pos: 1, team: "Liverpool", played: 16, won: 12, drawn: 3, lost: 1, points: 39 },
      { pos: 2, team: "Arsenal", played: 16, won: 11, drawn: 3, lost: 2, points: 36 },
      { pos: 3, team: "Chelsea", played: 16, won: 10, drawn: 3, lost: 3, points: 33 },
      { pos: 4, team: "Manchester City", played: 16, won: 9, drawn: 3, lost: 4, points: 30 }
    ],
    scorers: [
      { pos: 1, player: "Mohamed Salah", team: "Liverpool", goals: 13 },
      { pos: 2, player: "Erling Haaland", team: "Manchester City", goals: 12 },
      { pos: 3, player: "Bukayo Saka", team: "Arsenal", goals: 9 }
    ],
    fixtures: [
      { id: 201, date: getTodayISO(), time: "21:00", durationMinutes: 105, home: "Liverpool", away: "Arsenal", homeScore: 2, awayScore: 2, status: "scheduled", label: "21:00", events: [] },
      { id: 202, date: getRelativeDateISO(-1), time: "21:00", durationMinutes: 105, home: "Chelsea", away: "Aston Villa", homeScore: 0, awayScore: 2, status: "finished", label: "FIN", events: [] },
      { id: 203, date: getRelativeDateISO(4), time: "13:30", durationMinutes: 105, home: "Aston Villa", away: "Leeds", homeScore: 0, awayScore: 0, status: "scheduled", label: "13:30", events: [] },
      { id: 204, date: getRelativeDateISO(4), time: "21:00", durationMinutes: 105, home: "Newcastle", away: "Manchester City", homeScore: 0, awayScore: 0, status: "scheduled", label: "21:00", events: [] }
    ]
  },
  {
    id: "laliga",
    name: "LaLiga",
    season: "2026/2027",
    standings: [
      { pos: 1, team: "Barcellona", played: 17, won: 13, drawn: 2, lost: 2, points: 41 },
      { pos: 2, team: "Real Madrid", played: 17, won: 12, drawn: 3, lost: 2, points: 39 },
      { pos: 3, team: "Atletico Madrid", played: 17, won: 10, drawn: 4, lost: 3, points: 34 }
    ],
    scorers: [
      { pos: 1, player: "Robert Lewandowski", team: "Barcellona", goals: 14 },
      { pos: 2, player: "Kylian Mbappe", team: "Real Madrid", goals: 11 },
      { pos: 3, player: "Julian Alvarez", team: "Atletico Madrid", goals: 8 }
    ],
    fixtures: [
      { id: 301, date: getRelativeDateISO(-1), time: "21:00", durationMinutes: 105, home: "Real Madrid", away: "Barcellona", homeScore: 1, awayScore: 2, status: "finished", label: "FIN", events: [] },
      { id: 302, date: getRelativeDateISO(5), time: "21:00", durationMinutes: 105, home: "Atletico Madrid", away: "Barcellona", homeScore: 0, awayScore: 0, status: "scheduled", label: "21:00", events: [] }
    ]
  },
  {
    id: "bundesliga",
    name: "Bundesliga",
    season: "2026/2027",
    standings: [
      { pos: 1, team: "Bayern Monaco", played: 15, won: 12, drawn: 2, lost: 1, points: 38 },
      { pos: 2, team: "Bayer Leverkusen", played: 15, won: 10, drawn: 3, lost: 2, points: 33 },
      { pos: 3, team: "Borussia Dortmund", played: 15, won: 9, drawn: 2, lost: 4, points: 29 },
      { pos: 4, team: "RB Lipsia", played: 15, won: 8, drawn: 3, lost: 4, points: 27 }
    ],
    scorers: [
      { pos: 1, player: "Harry Kane", team: "Bayern Monaco", goals: 14 },
      { pos: 2, player: "Florian Wirtz", team: "Bayer Leverkusen", goals: 9 },
      { pos: 3, player: "Serhou Guirassy", team: "Borussia Dortmund", goals: 8 }
    ],
    fixtures: [
      { id: 401, date: getRelativeDateISO(-2), time: "15:30", durationMinutes: 105, home: "Bayern Monaco", away: "RB Lipsia", homeScore: 3, awayScore: 1, status: "finished", label: "FIN", events: [] },
      { id: 402, date: getRelativeDateISO(5), time: "17:30", durationMinutes: 105, home: "Bayer Leverkusen", away: "Bayern Monaco", homeScore: 0, awayScore: 0, status: "scheduled", label: "17:30", events: [] }
    ]
  },
  {
    id: "ligue-1",
    name: "Ligue 1",
    season: "2026/2027",
    standings: [
      { pos: 1, team: "PSG", played: 16, won: 13, drawn: 2, lost: 1, points: 41 },
      { pos: 2, team: "Marsiglia", played: 16, won: 10, drawn: 3, lost: 3, points: 33 },
      { pos: 3, team: "Monaco", played: 16, won: 9, drawn: 3, lost: 4, points: 30 }
    ],
    scorers: [
      { pos: 1, player: "Bradley Barcola", team: "PSG", goals: 10 },
      { pos: 2, player: "Mason Greenwood", team: "Marsiglia", goals: 9 },
      { pos: 3, player: "Takumi Minamino", team: "Monaco", goals: 7 }
    ],
    fixtures: [
      { id: 501, date: getRelativeDateISO(-2), time: "20:45", durationMinutes: 105, home: "PSG", away: "Monaco", homeScore: 2, awayScore: 0, status: "finished", label: "FIN", events: [] },
      { id: 502, date: getRelativeDateISO(5), time: "20:45", durationMinutes: 105, home: "Marsiglia", away: "PSG", homeScore: 0, awayScore: 0, status: "scheduled", label: "20:45", events: [] }
    ]
  },
  {
    id: "eredivisie",
    name: "Eredivisie",
    season: "2026/2027",
    standings: [
      { pos: 1, team: "PSV", played: 16, won: 14, drawn: 1, lost: 1, points: 43 },
      { pos: 2, team: "Ajax", played: 16, won: 12, drawn: 2, lost: 2, points: 38 },
      { pos: 3, team: "Feyenoord", played: 16, won: 10, drawn: 3, lost: 3, points: 33 }
    ],
    scorers: [
      { pos: 1, player: "Ricardo Pepi", team: "PSV", goals: 11 },
      { pos: 2, player: "Brian Brobbey", team: "Ajax", goals: 9 },
      { pos: 3, player: "Igor Paixao", team: "Feyenoord", goals: 8 }
    ],
    fixtures: [
      { id: 1101, date: getRelativeDateISO(-1), time: "16:45", durationMinutes: 105, home: "PSV", away: "Feyenoord", homeScore: 3, awayScore: 0, status: "finished", label: "FIN", events: [] },
      { id: 1102, date: getRelativeDateISO(6), time: "14:30", durationMinutes: 105, home: "Ajax", away: "PSV", homeScore: 0, awayScore: 0, status: "scheduled", label: "14:30", events: [] }
    ]
  },
  {
    id: "liga-portugal",
    name: "Liga Portugal",
    season: "2026/2027",
    standings: [
      { pos: 1, team: "Sporting CP", played: 15, won: 13, drawn: 1, lost: 1, points: 40 },
      { pos: 2, team: "Porto", played: 15, won: 12, drawn: 1, lost: 2, points: 37 },
      { pos: 3, team: "Benfica", played: 15, won: 11, drawn: 2, lost: 2, points: 35 }
    ],
    scorers: [
      { pos: 1, player: "Viktor Gyokeres", team: "Sporting CP", goals: 16 },
      { pos: 2, player: "Samu Aghehowa", team: "Porto", goals: 12 },
      { pos: 3, player: "Vangelis Pavlidis", team: "Benfica", goals: 8 }
    ],
    fixtures: [
      { id: 1201, date: getRelativeDateISO(-2), time: "21:15", durationMinutes: 105, home: "Sporting CP", away: "Porto", homeScore: 2, awayScore: 1, status: "finished", label: "FIN", events: [] },
      { id: 1202, date: getRelativeDateISO(6), time: "21:15", durationMinutes: 105, home: "Benfica", away: "Sporting CP", homeScore: 0, awayScore: 0, status: "scheduled", label: "21:15", events: [] }
    ]
  },
  {
    id: "champions-league",
    name: "UEFA Champions League",
    season: "2026/2027",
    standings: [
      { pos: 1, team: "Liverpool", played: 6, won: 5, drawn: 1, lost: 0, points: 16 },
      { pos: 2, team: "Inter", played: 6, won: 4, drawn: 1, lost: 1, points: 13 },
      { pos: 3, team: "Barcellona", played: 6, won: 4, drawn: 0, lost: 2, points: 12 },
      { pos: 4, team: "Atalanta", played: 6, won: 3, drawn: 2, lost: 1, points: 11 }
    ],
    scorers: [
      { pos: 1, player: "Mohamed Salah", team: "Liverpool", goals: 6 },
      { pos: 2, player: "Lautaro Martinez", team: "Inter", goals: 5 },
      { pos: 3, player: "Raphinha", team: "Barcellona", goals: 5 }
    ],
    fixtures: [
      { id: 601, date: getRelativeDateISO(-13), time: "21:00", durationMinutes: 105, home: "Inter", away: "Barcellona", homeScore: 2, awayScore: 1, status: "finished", label: "FIN", events: [] },
      { id: 602, date: getRelativeDateISO(-14), time: "21:00", durationMinutes: 105, home: "Liverpool", away: "Atalanta", homeScore: 3, awayScore: 1, status: "finished", label: "FIN", events: [] },
      { id: 603, date: getRelativeDateISO(29), time: "21:00", durationMinutes: 105, home: "Barcellona", away: "Inter", homeScore: 0, awayScore: 0, status: "scheduled", label: "21:00", events: [] }
    ]
  },
  {
    id: "europa-league",
    name: "UEFA Europa League",
    season: "2026/2027",
    standings: [
      { pos: 1, team: "Lazio", played: 6, won: 5, drawn: 1, lost: 0, points: 16 },
      { pos: 2, team: "Roma", played: 6, won: 4, drawn: 1, lost: 1, points: 13 },
      { pos: 3, team: "Ajax", played: 6, won: 4, drawn: 0, lost: 2, points: 12 },
      { pos: 4, team: "Porto", played: 6, won: 3, drawn: 2, lost: 1, points: 11 }
    ],
    scorers: [
      { pos: 1, player: "Taty Castellanos", team: "Lazio", goals: 5 },
      { pos: 2, player: "Artem Dovbyk", team: "Roma", goals: 5 },
      { pos: 3, player: "Brian Brobbey", team: "Ajax", goals: 4 }
    ],
    fixtures: [
      { id: 801, date: getRelativeDateISO(-10), time: "21:00", durationMinutes: 105, home: "Lazio", away: "Ajax", homeScore: 2, awayScore: 0, status: "finished", label: "FIN", events: [] },
      { id: 802, date: getRelativeDateISO(-10), time: "18:45", durationMinutes: 105, home: "Roma", away: "Porto", homeScore: 1, awayScore: 1, status: "finished", label: "FIN", events: [] },
      { id: 803, date: getRelativeDateISO(30), time: "21:00", durationMinutes: 105, home: "Porto", away: "Lazio", homeScore: 0, awayScore: 0, status: "scheduled", label: "21:00", events: [] }
    ]
  },
  {
    id: "conference-league",
    name: "UEFA Conference League",
    season: "2026/2027",
    standings: [
      { pos: 1, team: "Fiorentina", played: 6, won: 5, drawn: 0, lost: 1, points: 15 },
      { pos: 2, team: "Chelsea", played: 6, won: 4, drawn: 1, lost: 1, points: 13 },
      { pos: 3, team: "Betis", played: 6, won: 4, drawn: 0, lost: 2, points: 12 },
      { pos: 4, team: "Gent", played: 6, won: 3, drawn: 1, lost: 2, points: 10 }
    ],
    scorers: [
      { pos: 1, player: "Albert Gudmundsson", team: "Fiorentina", goals: 5 },
      { pos: 2, player: "Christopher Nkunku", team: "Chelsea", goals: 5 },
      { pos: 3, player: "Giovani Lo Celso", team: "Betis", goals: 4 }
    ],
    fixtures: [
      { id: 901, date: getRelativeDateISO(-3), time: "21:00", durationMinutes: 105, home: "Fiorentina", away: "Betis", homeScore: 2, awayScore: 1, status: "finished", label: "FIN", events: [] },
      { id: 902, date: getRelativeDateISO(-3), time: "18:45", durationMinutes: 105, home: "Gent", away: "Chelsea", homeScore: 0, awayScore: 2, status: "finished", label: "FIN", events: [] },
      { id: 903, date: getRelativeDateISO(51), time: "21:00", durationMinutes: 105, home: "Chelsea", away: "Fiorentina", homeScore: 0, awayScore: 0, status: "scheduled", label: "21:00", events: [] }
    ]
  }
];

let currentLang = localStorage.getItem(LANG_STORAGE_KEY) || "it";
let isDarkMode = localStorage.getItem(THEME_STORAGE_KEY) === "true";
let favoriteTeam = localStorage.getItem(FAVORITE_TEAM_STORAGE_KEY) || "";
let favorites = loadFavorites();
let activeBottomTab = "all";
let selectedLeagueId = null;
let showAllLeagueDates = false;
let activeStandingsSubtab = "standings";
let teamSearchQuery = "";
let matchStatusFilter = "all";

if (isDarkMode) {
  document.body.classList.add("dark-mode");
}

function t(key) {
  return (translations[currentLang] && translations[currentLang][key]) || translations.it[key] || key;
}

function loadFavorites() {
  try {
    const raw = localStorage.getItem(FAVORITES_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.map(id => Number(id)).filter(id => Number.isFinite(id));
  } catch {
    return [];
  }
}

function saveFavorites() {
  try {
    localStorage.setItem(FAVORITES_STORAGE_KEY, JSON.stringify(favorites));
  } catch {
    // ignore storage errors
  }
}

function clearFavorites(rerenderFn = null) {
  favorites = [];
  saveFavorites();
  if (typeof rerenderFn === "function") {
    rerenderFn();
  } else if (activeBottomTab === "favorites") {
    renderFilteredOverview();
  } else if (activeBottomTab === "profile") {
    showProfileView();
  }
}

// Elementi DOM
const leaguesView = document.getElementById("leagues-view");
const leaguesGrid = document.getElementById("leagues-grid");
const leagueDetailView = document.getElementById("league-detail-view");
const standingsView = document.getElementById("standings-view");
const leagueNameEl = document.getElementById("league-name");
const leagueSeasonEl = document.getElementById("league-season");
const fixturesList = document.getElementById("fixtures-list");
const backBtn = document.getElementById("back-btn");
const openStandingsBtn = document.getElementById("open-standings-btn");
const leagueControls = document.getElementById("league-controls");
const toggleAllDatesBtn = document.getElementById("toggle-all-dates-btn");
const teamSearchInput = document.getElementById("team-search-input");
const filterStatusAllBtn = document.getElementById("filter-status-all");
const filterStatusScheduledBtn = document.getElementById("filter-status-scheduled");
const filterStatusFinishedBtn = document.getElementById("filter-status-finished");
const standingsTitleEl = document.getElementById("standings-title");
const standingsTabsEl = document.getElementById("standings-tabs");
const standingsScreenContent = document.getElementById("standings-screen-content");
const liveDateTimeEl = document.getElementById("live-datetime");
const apiStatusPillEl = document.getElementById("api-status-pill");
const refreshApiBtn = document.getElementById("refresh-api-btn");
const matchDetailModal = document.getElementById("match-detail-modal");
const matchDetailContent = document.getElementById("match-detail-content");

let apiStatusState = "demo";
let lastApiUpdateDate = null;

function formatTimeForLocale(dateObj) {
  if (!dateObj) return "";
  const locale = currentLang === "en" ? "en-GB" : currentLang === "ru" ? "ru-RU" : "it-IT";
  return dateObj.toLocaleTimeString(locale, {
    hour: "2-digit",
    minute: "2-digit"
  });
}

function updateApiStatusIndicator() {
  if (!apiStatusPillEl) return;

  apiStatusPillEl.classList.remove("is-warning", "is-error");

  if (!API_KEY || API_KEY === "LA_TUA_API_KEY") {
    apiStatusPillEl.textContent = t("apiDemoData");
  } else if (apiStatusState === "updated" && lastApiUpdateDate) {
    apiStatusPillEl.textContent = `${t("apiUpdatedAt")} ${formatTimeForLocale(lastApiUpdateDate)}`;
  } else if (apiStatusState === "rate_limit") {
    apiStatusPillEl.textContent = t("apiRateLimited");
    apiStatusPillEl.classList.add("is-warning");
  } else if (apiStatusState === "error") {
    apiStatusPillEl.textContent = t("apiError");
    apiStatusPillEl.classList.add("is-error");
  } else {
    apiStatusPillEl.textContent = t("apiDemoData");
  }

  updateRefreshApiButtonState();
}

function hideAllMainViews() {
  leaguesView.classList.add("hidden");
  leagueDetailView.classList.add("hidden");
  standingsView.classList.add("hidden");
  openStandingsBtn.classList.add("hidden");
  leagueControls.classList.add("hidden");
}

function updateBottomNav() {
  document.querySelectorAll(".nav-btn").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.tab === activeBottomTab);
  });
}

function updateFilterControlsUI() {
  if (teamSearchInput) {
    teamSearchInput.placeholder = t("searchTeamPlaceholder");
    teamSearchInput.value = teamSearchQuery;
  }
  if (filterStatusAllBtn) filterStatusAllBtn.textContent = t("filterAll");
  if (filterStatusScheduledBtn) filterStatusScheduledBtn.textContent = t("filterScheduled");
  if (filterStatusFinishedBtn) filterStatusFinishedBtn.textContent = t("filterFinished");

  document.querySelectorAll("#status-filter-group .subtab-btn").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.statusFilter === matchStatusFilter);
  });
}

function applyStaticTranslations() {
  document.getElementById("leagues-title").textContent = t("leaguesTitle");
  backBtn.textContent = t("backBtn");
  document.getElementById("nav-all").textContent = t("navAll");
  document.getElementById("nav-live").textContent = t("navLive");
  document.getElementById("nav-favorites").textContent = t("navFavorites");
  document.getElementById("nav-profile").textContent = t("navProfile");
  openStandingsBtn.textContent = t("openStandingsBtn");
  toggleAllDatesBtn.textContent = showAllLeagueDates ? t("showTodayOnly") : t("showAllDates");
  updateFilterControlsUI();
  updateApiStatusIndicator();
}

function updateDateTimeDisplay() {
  const now = new Date();
  const locale = currentLang === "en" ? "en-GB" : currentLang === "ru" ? "ru-RU" : "it-IT";
  liveDateTimeEl.textContent = now.toLocaleString(locale, {
    day: "2-digit",
    month: "2-digit",
    hour: "2-digit",
    minute: "2-digit"
  });
}

function parseMatchStart(dateStr, timeStr) {
  if (!dateStr) return null;
  const [y, m, d] = dateStr.split("-").map(Number);
  const [hh, mm] = (timeStr || "00:00").split(":").map(Number);
  return new Date(y, m - 1, d, hh, mm, 0, 0);
}

function getMatchTimestamp(match) {
  const start = parseMatchStart(match.date, match.time);
  return start ? start.getTime() : 0;
}

function sortMatchesChronologicalAsc(matchesList) {
  return [...matchesList].sort((a, b) => getMatchTimestamp(a) - getMatchTimestamp(b));
}

function sortMatchesChronologicalDesc(matchesList) {
  return [...matchesList].sort((a, b) => getMatchTimestamp(b) - getMatchTimestamp(a));
}

function getLiveMatchState(match) {
  if (match.status === "finished") {
    return { status: "finished", hasScore: true, label: match.label || "FIN" };
  }

  if (match.status === "live") {
    return { status: "live", hasScore: true, label: match.label || "LIVE" };
  }

  const startDate = parseMatchStart(match.date, match.time);
  if (startDate && !Number.isNaN(startDate.getTime())) {
    const duration = Number(match.durationMinutes) > 0 ? Number(match.durationMinutes) : 105;
    const endDate = new Date(startDate.getTime() + duration * 60000);
    const now = new Date();

    if (now >= startDate && now <= endDate) {
      const elapsedMinutes = Math.max(1, Math.floor((now.getTime() - startDate.getTime()) / 60000));
      const liveLabel = match.label && match.label !== match.time ? match.label : `${elapsedMinutes}'`;
      return { status: "live", hasScore: true, label: liveLabel };
    }

    if (now > endDate) {
      return { status: "finished", hasScore: true, label: "FIN" };
    }
  }

  return { status: "scheduled", hasScore: false, label: match.time || match.label || "-" };
}

function filterMatchesList(matchesList) {
  const query = teamSearchQuery.trim().toLowerCase();

  return (matchesList || []).filter(match => {
    const state = getLiveMatchState(match);
    if (matchStatusFilter !== "all" && state.status !== matchStatusFilter) {
      return false;
    }

    if (!query) return true;
    const homeMatch = (match.home || "").toLowerCase().includes(query);
    const awayMatch = (match.away || "").toLowerCase().includes(query);
    return homeMatch || awayMatch;
  });
}

function getAllAvailableTeams() {
  const set = new Set();
  leaguesData.forEach(league => {
    (league.standings || []).forEach(r => set.add(r.team));
    (league.fixtures || []).forEach(f => {
      set.add(f.home);
      set.add(f.away);
    });
  });
  return Array.from(set).sort((a, b) => a.localeCompare(b));
}

function isFavoriteTeam(teamName) {
  if (!favoriteTeam || !teamName) return false;
  return teamName.trim().toLowerCase() === favoriteTeam.trim().toLowerCase();
}

function formatTeamNameHTML(teamName) {
  if (!teamName) return "";
  const safeTeam = escapeHTML(teamName);
  if (!isFavoriteTeam(teamName)) {
    return `<span>${safeTeam}</span>`;
  }
  return `<span class="fav-team-highlight">${safeTeam}<span class="fav-team-tag">♥</span></span>`;
}

function renderStandingsTableHTML(league) {
  const rows = (league.standings || [])
    .map(row => {
      const highlight = isFavoriteTeam(row.team);
      const safeTeam = escapeHTML(row.team);
      return `
        <tr class="${highlight ? "fav-team-row" : ""}">
          <td>${escapeHTML(row.pos)}</td>
          <td>${safeTeam}${highlight ? `<span class="fav-team-tag">♥</span>` : ""}</td>
          <td>${escapeHTML(row.played)}</td>
          <td>${escapeHTML(row.won)}</td>
          <td>${escapeHTML(row.drawn)}</td>
          <td>${escapeHTML(row.lost)}</td>
          <td class="pts-cell">${escapeHTML(row.points)}</td>
        </tr>
      `;
    })
    .join("");

  return `
    <div class="table-wrap">
      <table class="standings-table">
        <thead>
          <tr>
            <th>${t("colPos")}</th>
            <th>${t("colTeam")}</th>
            <th>${t("colPlayed")}</th>
            <th>${t("colWon")}</th>
            <th>${t("colDrawn")}</th>
            <th>${t("colLost")}</th>
            <th>${t("colPoints")}</th>
          </tr>
        </thead>
        <tbody>${rows}</tbody>
      </table>
    </div>
  `;
}

function renderScorersHTML(league) {
  const rows = (league.scorers || [])
    .map(s => {
      const highlight = isFavoriteTeam(s.team);
      return `
        <tr class="${highlight ? "fav-team-row" : ""}">
          <td>${escapeHTML(s.pos)}</td>
          <td>${escapeHTML(s.player)}</td>
          <td>${escapeHTML(s.team)}${highlight ? `<span class="fav-team-tag">♥</span>` : ""}</td>
          <td class="pts-cell">${escapeHTML(s.goals)}</td>
        </tr>
      `;
    })
    .join("");

  return `
    <div class="table-wrap">
      <table class="standings-table">
        <thead>
          <tr>
            <th>${t("colPos")}</th>
            <th>${t("colPlayer")}</th>
            <th>${t("colTeam")}</th>
            <th>${t("colGoals")}</th>
          </tr>
        </thead>
        <tbody>${rows}</tbody>
      </table>
    </div>
  `;
}

function createMatchCardHTML(match, showLeagueName = false) {
  const state = getLiveMatchState(match);
  const isLive = state.status === "live";
  const isFav = favorites.includes(match.id);
  const subLabel = escapeHTML(showLeagueName ? match.leagueName || "" : match.date || "");

  return `
    <div class="fixture-card" data-match-id="${escapeHTML(match.id)}">
      <div class="fixture-meta ${isLive ? "live" : ""}">
        <div>${escapeHTML(state.label)}</div>
        <div style="font-weight:normal;opacity:0.8;">${subLabel}</div>
      </div>
      <div class="fixture-teams">
        ${formatTeamNameHTML(match.home)}
        ${formatTeamNameHTML(match.away)}
      </div>
      <div class="fixture-score">
        <span>${state.hasScore ? escapeHTML(match.homeScore) : "-"}</span>
        <span>${state.hasScore ? escapeHTML(match.awayScore) : "-"}</span>
      </div>
      <button type="button" class="fav-btn ${isFav ? "active" : ""}" data-id="${escapeHTML(match.id)}">
        ${isFav ? "★" : "☆"}
      </button>
    </div>
  `;
}

function renderMatchCardsHTML(matchesList, emptyMsg) {
  if (!matchesList || matchesList.length === 0) {
    return `<p class="empty-msg">${escapeHTML(emptyMsg)}</p>`;
  }
  return `<div class="fixtures-list">${matchesList.map(m => createMatchCardHTML(m, false)).join("")}</div>`;
}

function attachFavoriteListeners(container, rerenderFn) {
  container.querySelectorAll(".fav-btn").forEach(btn => {
    btn.addEventListener("click", e => {
      e.stopPropagation();
      const id = Number(btn.dataset.id);
      if (favorites.includes(id)) {
        favorites = favorites.filter(item => item !== id);
      } else {
        favorites.push(id);
      }
      saveFavorites();
      rerenderFn();
    });
  });
}

function findMatchById(matchId) {
  for (const league of leaguesData) {
    const found = (league.fixtures || []).find(m => m.id === matchId);
    if (found) {
      return { ...found, leagueName: league.name };
    }
  }
  return null;
}

function getStatusTextLocalized(status) {
  if (status === "live") return t("statusLive");
  if (status === "finished") return t("statusFinished");
  return t("statusScheduled");
}

function renderMatchEventsHTML(match, state) {
  const events = Array.isArray(match.events) ? match.events : [];
  if (events.length === 0) {
    const msg = state.status === "scheduled" ? t("noEventsScheduled") : t("noEventsRecorded");
    return `<p class="empty-msg">${escapeHTML(msg)}</p>`;
  }

  return `
    <div class="match-events-list">
      ${events
        .map(ev => {
          const icon = ev.type === "goal" ? "⚽" : ev.type === "yellow_card" ? "🟨" : "📌";
          const labelType =
            ev.type === "goal" ? t("goalLabel") : ev.type === "yellow_card" ? t("yellowCardLabel") : ev.label || "";
          return `
            <div class="match-event-item">
              <span><strong>${escapeHTML(ev.minute || "")}</strong> ${icon} ${escapeHTML(ev.player || "")} (${escapeHTML(ev.team || "")})</span>
              <span class="season-badge">${escapeHTML(labelType)}</span>
            </div>
          `;
        })
        .join("")}
    </div>
  `;
}

function openMatchDetail(matchId) {
  const match = findMatchById(matchId);
  if (!match || !matchDetailModal || !matchDetailContent) return;

  const state = getLiveMatchState(match);
  const statusLabel = getStatusTextLocalized(state.status);
  const scoreDisplay = state.hasScore ? `${escapeHTML(match.homeScore)} - ${escapeHTML(match.awayScore)}` : "vs";

  matchDetailContent.innerHTML = `
    <div class="match-detail-top">
      <div>
        <div id="detail-modal-title" style="font-weight:bold;font-size:15px;">${escapeHTML(match.leagueName)}</div>
        <div class="empty-msg" style="padding:2px 0 0 0;">${escapeHTML(match.date || "")} ${match.time ? `· ${escapeHTML(match.time)}` : ""}</div>
      </div>
      <button type="button" id="close-match-detail-btn" class="match-detail-close">${t("close")}</button>
    </div>

    <div class="match-scoreboard">
      <div><strong>${escapeHTML(match.home)}</strong></div>
      <div>
        <div class="match-scoreboard-score">${scoreDisplay}</div>
        <div class="fixture-meta ${state.status === "live" ? "live" : ""}" style="margin-top:4px;">
          ${escapeHTML(statusLabel)} · ${escapeHTML(state.label)}
        </div>
      </div>
      <div><strong>${escapeHTML(match.away)}</strong></div>
    </div>

    <h3 class="block-title" style="margin-top:0;">${t("eventsTitle")}</h3>
    ${renderMatchEventsHTML(match, state)}
  `;

  matchDetailModal.classList.remove("hidden");

  const closeBtn = document.getElementById("close-match-detail-btn");
  if (closeBtn) {
    closeBtn.addEventListener("click", closeMatchDetail);
  }
}

function closeMatchDetail() {
  if (matchDetailModal) {
    matchDetailModal.classList.add("hidden");
  }
}

if (matchDetailModal) {
  matchDetailModal.addEventListener("click", e => {
    if (e.target === matchDetailModal) {
      closeMatchDetail();
    }
  });
}

document.addEventListener("keydown", e => {
  if (
    e.key === "Escape" &&
    matchDetailModal &&
    !matchDetailModal.classList.contains("hidden")
  ) {
    e.preventDefault();
    closeMatchDetail();
  }
});

function attachMatchCardClickListeners(container) {
  container.querySelectorAll(".fixture-card[data-match-id]").forEach(card => {
    card.addEventListener("click", e => {
      if (e.target.closest(".fav-btn")) return;
      openMatchDetail(Number(card.dataset.matchId));
    });
  });
}

function showAllView() {
  activeBottomTab = "all";
  selectedLeagueId = null;
  updateBottomNav();
  hideAllMainViews();
  leaguesView.classList.remove("hidden");
  backBtn.classList.add("hidden");

  leaguesGrid.innerHTML = leaguesData
    .map(
      league => `
        <div class="league-card" data-league-id="${escapeHTML(league.id)}">
          <strong>${escapeHTML(league.name)}</strong>
          <span class="season-badge">${escapeHTML(league.season)}</span>
        </div>
      `
    )
    .join("");

  leaguesGrid.querySelectorAll(".league-card").forEach(card => {
    card.addEventListener("click", () => {
      selectedLeagueId = card.dataset.leagueId;
      showAllLeagueDates = false;
      renderLeagueDetail();
    });
  });
}

function renderLeagueDetail() {
  const league = leaguesData.find(l => l.id === selectedLeagueId);
  if (!league) return showAllView();

  hideAllMainViews();
  leagueDetailView.classList.remove("hidden");
  backBtn.classList.remove("hidden");
  openStandingsBtn.classList.remove("hidden");
  leagueControls.classList.remove("hidden");
  toggleAllDatesBtn.classList.remove("hidden");

  leagueNameEl.textContent = league.name;
  leagueSeasonEl.textContent = league.season;
  toggleAllDatesBtn.textContent = showAllLeagueDates ? t("showTodayOnly") : t("showAllDates");
  updateFilterControlsUI();

  const todayISO = getTodayISO();
  const baseFixtures = showAllLeagueDates
    ? league.fixtures || []
    : (league.fixtures || []).filter(f => f.date === todayISO);

  const filteredFixtures = sortMatchesChronologicalAsc(filterMatchesList(baseFixtures));
  const hasActiveFilters = Boolean(teamSearchQuery.trim()) || matchStatusFilter !== "all";
  const emptyMessage = hasActiveFilters ? t("emptyFiltered") : t("emptyToday");

  fixturesList.innerHTML = renderMatchCardsHTML(filteredFixtures, emptyMessage);
  attachFavoriteListeners(fixturesList, renderLeagueDetail);
  attachMatchCardClickListeners(fixturesList);
}

function openStandingsScreen() {
  const league = leaguesData.find(l => l.id === selectedLeagueId);
  if (!league) return;

  hideAllMainViews();
  standingsView.classList.remove("hidden");
  backBtn.classList.remove("hidden");
  standingsTitleEl.textContent = league.name;

  const tabs = [
    { id: "standings", label: t("tabStandings") },
    { id: "scorers", label: t("tabScorers") },
    { id: "calendar", label: t("tabCalendar") },
    { id: "results", label: t("tabResults") }
  ];

  standingsTabsEl.innerHTML = tabs
    .map(
      tab => `
        <button type="button" class="subtab-btn ${activeStandingsSubtab === tab.id ? "active" : ""}" data-subtab="${escapeHTML(tab.id)}">
          ${escapeHTML(tab.label)}
        </button>
      `
    )
    .join("");

  standingsTabsEl.querySelectorAll(".subtab-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      activeStandingsSubtab = btn.dataset.subtab;
      openStandingsScreen();
    });
  });

  const allFixtures = league.fixtures || [];
  const upcomingFixtures = sortMatchesChronologicalAsc(
    allFixtures.filter(m => getLiveMatchState(m).status === "scheduled")
  );
  const pastResults = sortMatchesChronologicalDesc(
    allFixtures.filter(m => getLiveMatchState(m).status === "finished")
  );

  if (activeStandingsSubtab === "standings") {
    standingsScreenContent.innerHTML = renderStandingsTableHTML(league);
  } else if (activeStandingsSubtab === "scorers") {
    standingsScreenContent.innerHTML = renderScorersHTML(league);
  } else if (activeStandingsSubtab === "calendar") {
    standingsScreenContent.innerHTML = renderMatchCardsHTML(upcomingFixtures, t("emptyUpcoming"));
  } else {
    standingsScreenContent.innerHTML = renderMatchCardsHTML(pastResults, t("emptyPast"));
  }

  attachFavoriteListeners(standingsScreenContent, openStandingsScreen);
  attachMatchCardClickListeners(standingsScreenContent);
}

function renderFilteredOverview() {
  hideAllMainViews();
  leagueDetailView.classList.remove("hidden");
  backBtn.classList.remove("hidden");

  const isLiveTab = activeBottomTab === "live";
  leagueNameEl.textContent = isLiveTab ? t("liveTitle") : t("favoritesTitle");
  leagueSeasonEl.textContent = isLiveTab ? t("liveSeason") : t("favoritesSeason");
  updateDateTimeDisplay();

  const allMatches = leaguesData.flatMap(league =>
    (league.fixtures || []).map(f => ({ ...f, leagueName: league.name }))
  );

  fixturesList.innerHTML = "";

  if (isLiveTab) {
    const liveMatches = sortMatchesChronologicalAsc(
      allMatches.filter(f => getLiveMatchState(f).status === "live")
    );
    if (liveMatches.length === 0) {
      fixturesList.innerHTML = `<p class="empty-msg">${escapeHTML(t("emptyLive"))}</p>`;
      return;
    }

    const listWrap = document.createElement("div");
    listWrap.className = "fixtures-list";
    listWrap.innerHTML = liveMatches.map(m => createMatchCardHTML(m, true)).join("");
    fixturesList.appendChild(listWrap);

    attachFavoriteListeners(fixturesList, renderFilteredOverview);
    attachMatchCardClickListeners(fixturesList);
    return;
  }

  leagueControls.classList.remove("hidden");
  toggleAllDatesBtn.classList.add("hidden");
  updateFilterControlsUI();

  if (favorites.length > 0) {
    const favToolbar = document.createElement("div");
    favToolbar.className = "league-datetime-bar";
    favToolbar.innerHTML = `
      <button type="button" id="clear-favorites-btn" class="clear-favs-btn">${escapeHTML(t("clearFavorites"))}</button>
    `;
    fixturesList.appendChild(favToolbar);

    const clearBtn = document.getElementById("clear-favorites-btn");
    if (clearBtn) {
      clearBtn.addEventListener("click", () => clearFavorites(renderFilteredOverview));
    }
  }

  const savedMatches = allMatches.filter(f => favorites.includes(f.id));
  if (savedMatches.length === 0) {
    fixturesList.innerHTML += `<p class="empty-msg">${escapeHTML(t("emptyFavorites"))}</p>`;
    return;
  }

  const filteredFavorites = sortMatchesChronologicalAsc(filterMatchesList(savedMatches));
  if (filteredFavorites.length === 0) {
    fixturesList.innerHTML += `<p class="empty-msg">${escapeHTML(t("emptyFiltered"))}</p>`;
    return;
  }

  const listWrap = document.createElement("div");
  listWrap.className = "fixtures-list";
  listWrap.innerHTML = filteredFavorites.map(m => createMatchCardHTML(m, true)).join("");
  fixturesList.appendChild(listWrap);

  attachFavoriteListeners(fixturesList, renderFilteredOverview);
  attachMatchCardClickListeners(fixturesList);
}

function showLiveView() {
  activeBottomTab = "live";
  selectedLeagueId = null;
  updateBottomNav();
  renderFilteredOverview();
}

function showFavoritesView() {
  activeBottomTab = "favorites";
  selectedLeagueId = null;
  updateBottomNav();
  renderFilteredOverview();
}

function toggleDarkMode() {
  isDarkMode = !isDarkMode;
  document.body.classList.toggle("dark-mode", isDarkMode);
  localStorage.setItem(THEME_STORAGE_KEY, String(isDarkMode));
  showProfileView();
}

function setFavoriteTeam(team) {
  favoriteTeam = team;
  localStorage.setItem(FAVORITE_TEAM_STORAGE_KEY, favoriteTeam);
  showProfileView();
}

function setLanguage(lang) {
  currentLang = lang;
  localStorage.setItem(LANG_STORAGE_KEY, currentLang);
  applyStaticTranslations();
  updateDateTimeDisplay();
  showProfileView();
}

function showProfileView() {
  activeBottomTab = "profile";
  selectedLeagueId = null;
  updateBottomNav();

  hideAllMainViews();
  leagueDetailView.classList.remove("hidden");
  backBtn.classList.remove("hidden");

  leagueNameEl.textContent = t("profileTitle");
  leagueSeasonEl.textContent = "SportM+";
  updateDateTimeDisplay();

  const allTeams = getAllAvailableTeams();
  const optionsHTML = [
    `<option value="">${escapeHTML(t("noneOption"))}</option>`,
    ...allTeams.map(
      team => `<option value="${escapeHTML(team)}" ${favoriteTeam === team ? "selected" : ""}>${escapeHTML(team)}</option>`
    )
  ].join("");

  fixturesList.innerHTML = `
    <div class="fixture-card profile-card">
      <div class="profile-row">
        <div>
          <strong>${escapeHTML(t("darkModeLabel"))}</strong>
          <div class="empty-msg" style="padding:2px 0 0 0;">
            ${escapeHTML(isDarkMode ? t("darkModeActiveDesc") : t("darkModeInactiveDesc"))}
          </div>
        </div>
        <button type="button" id="toggle-dark-mode-btn" class="theme-toggle-btn">
          ${escapeHTML(isDarkMode ? t("disableDarkBtn") : t("enableDarkBtn"))}
        </button>
      </div>

      <div class="profile-row" style="flex-direction:column;align-items:stretch;">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
          <strong>${escapeHTML(t("favoriteTeamLabel"))}</strong>
          <span class="favorite-team-badge">${escapeHTML(favoriteTeam || t("noFavoriteTeam"))}</span>
        </div>
        <div class="profile-select-wrap">
          <select id="favorite-team-select" class="profile-select" aria-label="${escapeHTML(t("favoriteTeamLabel"))}">
            ${optionsHTML}
          </select>
        </div>
      </div>

      <div class="profile-row">
        <strong>${escapeHTML(t("languageLabel"))}</strong>
        <div class="lang-toggle-group">
          <button type="button" class="lang-btn ${currentLang === "it" ? "active" : ""}" data-lang="it">Italiano</button>
          <button type="button" class="lang-btn ${currentLang === "en" ? "active" : ""}" data-lang="en">English</button>
          <button type="button" class="lang-btn ${currentLang === "ru" ? "active" : ""}" data-lang="ru">Русский</button>
        </div>
      </div>

      <div class="profile-row">
        <span><strong>${escapeHTML(t("savedFavoritesCount"))}</strong> ${favorites.length}</span>
        ${
          favorites.length > 0
            ? `<button type="button" id="profile-clear-favs-btn" class="clear-favs-btn">${escapeHTML(t("clearFavorites"))}</button>`
            : ""
        }
      </div>
    </div>
  `;

  const darkBtn = document.getElementById("toggle-dark-mode-btn");
  if (darkBtn) darkBtn.addEventListener("click", toggleDarkMode);

  const teamSelect = document.getElementById("favorite-team-select");
  if (teamSelect) {
    teamSelect.addEventListener("change", () => setFavoriteTeam(teamSelect.value));
  }

  fixturesList.querySelectorAll(".lang-btn").forEach(btn => {
    btn.addEventListener("click", () => setLanguage(btn.dataset.lang));
  });

  const profileClearFavsBtn = document.getElementById("profile-clear-favs-btn");
  if (profileClearFavsBtn) {
    profileClearFavsBtn.addEventListener("click", () => clearFavorites(showProfileView));
  }
}

function getAllCurrentLiveMatches() {
  return leaguesData.flatMap(league =>
    (league.fixtures || []).filter(f => getLiveMatchState(f).status === "live")
  );
}

function refreshCurrentView() {
  if (!standingsView.classList.contains("hidden") && selectedLeagueId) {
    openStandingsScreen();
  } else if (activeBottomTab === "live" || activeBottomTab === "favorites") {
    renderFilteredOverview();
  } else if (activeBottomTab === "profile") {
    showProfileView();
  } else if (selectedLeagueId) {
    renderLeagueDetail();
  } else {
    showAllView();
  }
}

// Collegamento API football-data.org con rotazione campionati e rate limit
const API_POLL_INTERVAL_MS = 70000;
const API_MAX_REQUESTS_PER_MINUTE = 8;

const API_ROTATION_COMPETITIONS = [
  { leagueId: "serie-a", competitionCode: "SA" },
  { leagueId: "premier-league", competitionCode: "PL" },
  { leagueId: "laliga", competitionCode: "PD" },
  { leagueId: "bundesliga", competitionCode: "BL1" },
  { leagueId: "ligue-1", competitionCode: "FL1" },
  { leagueId: "champions-league", competitionCode: "CL" }
];

let apiPollTimerId = null;
let isFetchingApi = false;
let apiRequestTimestamps = [];
let apiRotationIndex = 0;

function pruneOldApiRequests(nowMs = Date.now()) {
  const oneMinuteAgo = nowMs - 60000;
  apiRequestTimestamps = apiRequestTimestamps.filter(ts => ts > oneMinuteAgo);
}

function canMakeApiRequest(nowMs = Date.now()) {
  pruneOldApiRequests(nowMs);
  const allowed = apiRequestTimestamps.length < API_MAX_REQUESTS_PER_MINUTE;
  if (!allowed) {
    apiStatusState = "rate_limit";
    updateApiStatusIndicator();
  }
  return allowed;
}

function recordApiRequest(nowMs = Date.now()) {
  pruneOldApiRequests(nowMs);
  apiRequestTimestamps.push(nowMs);
}

function updateRefreshApiButtonState() {
  if (!refreshApiBtn) return;

  const hasValidKey = Boolean(API_KEY && API_KEY !== "LA_TUA_API_KEY");
  const rateLimitReached = !canMakeApiRequest();

  refreshApiBtn.textContent = isFetchingApi ? t("refreshingApiBtn") : t("refreshApiBtn");
  refreshApiBtn.disabled = !hasValidKey || isFetchingApi || rateLimitReached;
}

function mapApiMatchToSportM(apiMatch) {
  const matchDate = new Date(apiMatch.utcDate);
  const year = matchDate.getFullYear();
  const month = String(matchDate.getMonth() + 1).padStart(2, "0");
  const day = String(matchDate.getDate()).padStart(2, "0");
  const hours = String(matchDate.getHours()).padStart(2, "0");
  const minutes = String(matchDate.getMinutes()).padStart(2, "0");

  let status = "scheduled";
  if (apiMatch.status === "IN_PLAY" || apiMatch.status === "PAUSED") {
    status = "live";
  } else if (apiMatch.status === "FINISHED") {
    status = "finished";
  }

  return {
    id: apiMatch.id,
    date: `${year}-${month}-${day}`,
    time: `${hours}:${minutes}`,
    durationMinutes: 105,
    home: apiMatch.homeTeam?.shortName || apiMatch.homeTeam?.name || "Casa",
    away: apiMatch.awayTeam?.shortName || apiMatch.awayTeam?.name || "Ospite",
    homeScore: apiMatch.score?.fullTime?.home ?? 0,
    awayScore: apiMatch.score?.fullTime?.away ?? 0,
    status,
    label: status === "finished" ? "FIN" : `${hours}:${minutes}`,
    events: []
  };
}

function mapApiStandingsToSportM(apiData) {
  const standingsList = Array.isArray(apiData?.standings) ? apiData.standings : [];
  const totalTable = standingsList.find(item => item.type === "TOTAL") || standingsList[0];
  const tableRows = Array.isArray(totalTable?.table) ? totalTable.table : [];

  return tableRows.map((row, index) => ({
    pos: row.position ?? index + 1,
    team: row.team?.shortName || row.team?.name || "Squadra",
    played: row.playedGames ?? 0,
    won: row.won ?? 0,
    drawn: row.draw ?? 0,
    lost: row.lost ?? 0,
    points: row.points ?? 0
  }));
}

async function loadLeagueFromAPI(leagueId = "serie-a", competitionCode = "SA") {
  if (!API_KEY || API_KEY === "LA_TUA_API_KEY") {
    updateApiStatusIndicator();
    return;
  }

  if (isFetchingApi) {
    return;
  }

  const nowMs = Date.now();
  if (!canMakeApiRequest(nowMs)) {
    return;
  }

  isFetchingApi = true;
  recordApiRequest(nowMs);
  updateRefreshApiButtonState();

  try {
    const response = await fetch(
      `https://api.football-data.org/v4/competitions/${competitionCode}/matches`,
      {
        headers: {
          "X-Auth-Token": API_KEY
        }
      }
    );

    if (response.status === 429) {
      apiStatusState = "rate_limit";
      updateApiStatusIndicator();
      return;
    }

    if (!response.ok) {
      throw new Error(`Errore API: ${response.status}`);
    }

    const data = await response.json();
    const mappedFixtures = (data.matches || []).map(mapApiMatchToSportM);
    const targetLeague = leaguesData.find(l => l.id === leagueId);
    if (targetLeague && mappedFixtures.length > 0) {
      targetLeague.fixtures = mappedFixtures;
      lastApiUpdateDate = new Date();
      apiStatusState = "updated";
      updateApiStatusIndicator();
      refreshCurrentView();
    }
  } catch (error) {
    apiStatusState = "error";
    updateApiStatusIndicator();
    console.error("Impossibile caricare i dati dall'API:", error);
  } finally {
    isFetchingApi = false;
    updateRefreshApiButtonState();
  }
}

async function loadStandingsFromAPI(leagueId = "serie-a", competitionCode = "SA") {
  if (!API_KEY || API_KEY === "LA_TUA_API_KEY") {
    updateApiStatusIndicator();
    return;
  }

  if (isFetchingApi) {
    return;
  }

  const nowMs = Date.now();
  if (!canMakeApiRequest(nowMs)) {
    return;
  }

  isFetchingApi = true;
  recordApiRequest(nowMs);
  updateRefreshApiButtonState();

  try {
    const response = await fetch(
      `https://api.football-data.org/v4/competitions/${competitionCode}/standings`,
      {
        headers: {
          "X-Auth-Token": API_KEY
        }
      }
    );

    if (response.status === 429) {
      apiStatusState = "rate_limit";
      updateApiStatusIndicator();
      return;
    }

    if (!response.ok) {
      throw new Error(`Errore API standings: ${response.status}`);
    }

    const data = await response.json();
    const mappedStandings = mapApiStandingsToSportM(data);
    const targetLeague = leaguesData.find(l => l.id === leagueId);

    if (targetLeague && mappedStandings.length > 0) {
      targetLeague.standings = mappedStandings;
      lastApiUpdateDate = new Date();
      apiStatusState = "updated";
      updateApiStatusIndicator();
      refreshCurrentView();
    }
  } catch (error) {
    apiStatusState = "error";
    updateApiStatusIndicator();
    console.error("Impossibile caricare la classifica dall'API:", error);
  } finally {
    isFetchingApi = false;
    updateRefreshApiButtonState();
  }
}

function getNextRotationTarget() {
  const target = API_ROTATION_COMPETITIONS[apiRotationIndex % API_ROTATION_COMPETITIONS.length];
  apiRotationIndex = (apiRotationIndex + 1) % API_ROTATION_COMPETITIONS.length;
  return target;
}

async function runNextRotatedLeagueCheck() {
  if (document.hidden) return;
  const { leagueId, competitionCode } = getNextRotationTarget();
  await loadLeagueFromAPI(leagueId, competitionCode);
  await loadStandingsFromAPI(leagueId, competitionCode);
}

async function handleManualApiRefresh() {
  if (!API_KEY || API_KEY === "LA_TUA_API_KEY") {
    updateApiStatusIndicator();
    return;
  }

  if (isFetchingApi || !canMakeApiRequest()) {
    updateRefreshApiButtonState();
    return;
  }

  const target = getNextRotationTarget();
  await loadLeagueFromAPI(target.leagueId, target.competitionCode);
  await loadStandingsFromAPI(target.leagueId, target.competitionCode);
}

function startApiPeriodicCheck() {
  if (apiPollTimerId !== null) {
    clearInterval(apiPollTimerId);
  }

  apiPollTimerId = setInterval(() => {
    runNextRotatedLeagueCheck();
  }, API_POLL_INTERVAL_MS);
}

// Event listener navigazione e filtri
backBtn.addEventListener("click", () => {
  if (!standingsView.classList.contains("hidden") && selectedLeagueId) {
    renderLeagueDetail();
  } else {
    showAllView();
  }
});

openStandingsBtn.addEventListener("click", () => {
  activeStandingsSubtab = "standings";
  openStandingsScreen();
});

toggleAllDatesBtn.addEventListener("click", () => {
  showAllLeagueDates = !showAllLeagueDates;
  renderLeagueDetail();
});

function refreshActiveMatchListView() {
  if (activeBottomTab === "favorites") {
    renderFilteredOverview();
  } else if (selectedLeagueId) {
    renderLeagueDetail();
  }
}

if (teamSearchInput) {
  teamSearchInput.addEventListener("input", () => {
    teamSearchQuery = teamSearchInput.value;
    refreshActiveMatchListView();
  });
}

document.querySelectorAll("#status-filter-group .subtab-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    matchStatusFilter = btn.dataset.statusFilter;
    refreshActiveMatchListView();
  });
});

if (refreshApiBtn) {
  refreshApiBtn.addEventListener("click", handleManualApiRefresh);
}

document.querySelectorAll(".nav-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    const tab = btn.dataset.tab;
    if (tab === "all") showAllView();
    else if (tab === "live") showLiveView();
    else if (tab === "favorites") showFavoritesView();
    else if (tab === "profile") showProfileView();
  });
});

document.addEventListener("visibilitychange", () => {
  if (!document.hidden && API_KEY && API_KEY !== "LA_TUA_API_KEY") {
    const currentIndex =
      (apiRotationIndex - 1 + API_ROTATION_COMPETITIONS.length) % API_ROTATION_COMPETITIONS.length;
    const currentTarget = API_ROTATION_COMPETITIONS[currentIndex];
    loadLeagueFromAPI(currentTarget.leagueId, currentTarget.competitionCode);
  }
});

// Avvio app
async function initApp() {
  applyStaticTranslations();
  updateDateTimeDisplay();
  setInterval(updateDateTimeDisplay, 60000);

  if (getAllCurrentLiveMatches().length > 0) {
    showLiveView();
  } else {
    showAllView();
  }

  const firstTarget = getNextRotationTarget();
  await loadLeagueFromAPI(firstTarget.leagueId, firstTarget.competitionCode);
  await loadStandingsFromAPI(firstTarget.leagueId, firstTarget.competitionCode);
  startApiPeriodicCheck();
  updateRefreshApiButtonState();
}

initApp();
