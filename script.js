/* ==========================================================================
   GAME CENTRE — INTERACTIVE APPLICATION SCRIPT
   Handles:
   - Rich Game Catalog, Trending, New Releases, Top Rated & News data rendering
   - Live title search (navbar search drawer + explorer search input)
   - Category card & filter pill filtering across all 8 genres
   - Game Details & News Article Modals (keyboard Escape, backdrop click, Favorites)
   - Responsive Mobile Hamburger Menu & Smooth Scrollspy Navigation
   - Contact Form client-side validation & feedback
   ========================================================================== */

'use strict';

/* --------------------------------------------------------------------------
   1. DATA CATALOG
-------------------------------------------------------------------------- */
const CATEGORIES = [
  {
    name: 'Action',
    icon: 'fa-solid fa-bolt',
    tagline: 'High-octane combat, open-world mayhem, and cinematic set pieces.'
  },
  {
    name: 'Adventure',
    icon: 'fa-solid fa-compass',
    tagline: 'Story-rich quests, mythic kingdoms, and boundless exploration.'
  },
  {
    name: 'Racing',
    icon: 'fa-solid fa-flag-checkered',
    tagline: 'Precision apexes, hypercar festivals, and night street circuits.'
  },
  {
    name: 'Sports',
    icon: 'fa-solid fa-futbol',
    tagline: 'Stadium glory, authentic physics, and fierce competitive leagues.'
  },
  {
    name: 'Shooting',
    icon: 'fa-solid fa-crosshairs',
    tagline: 'Tactical gunplay, hero abilities, and fast-paced arena battles.'
  },
  {
    name: 'Strategy',
    icon: 'fa-solid fa-chess-knight',
    tagline: 'Empire building, grand diplomacy, and master-level tactics.'
  },
  {
    name: 'Simulation',
    icon: 'fa-solid fa-plane-departure',
    tagline: 'True-to-life cockpits, creative sandboxes, and deep world systems.'
  },
  {
    name: 'Horror',
    icon: 'fa-solid fa-skull',
    tagline: 'Atmospheric tension, eerie mysteries, and survival against the dark.'
  }
];

const GAMES = [
  {
    id: 'gta-v',
    title: 'GTA V',
    genre: 'Action',
    categories: ['Action', 'Adventure', 'Racing'],
    rating: 4.9,
    score: '9.7',
    releaseYear: 2015,
    releaseDate: 'April 2015',
    developer: 'Rockstar North',
    image: 'images/game-gtav.jpg',
    shortDesc: 'Explore the sprawling sun-soaked metropolis of Los Santos in an iconic three-protagonist heist epic.',
    fullDesc: 'Grand Theft Auto V blends razor-sharp storytelling, dynamic character switching, and an ever-evolving open world across Los Santos and Blaine County. Pull off daring multi-stage heists, customize supercars, or dive into endless multiplayer modes.',
    platforms: ['PC', 'PlayStation 5', 'Xbox Series X|S'],
    highlights: ['Seamless 3-character story campaign', 'Massive living open-world city & desert', 'GTA Online co-op heists & custom races'],
    popular: true,
    trending: false,
    trendingLabel: '',
    newRelease: false,
    topRated: true
  },
  {
    id: 'minecraft',
    title: 'Minecraft',
    genre: 'Adventure',
    categories: ['Adventure', 'Simulation'],
    rating: 4.9,
    score: '9.6',
    releaseYear: 2011,
    releaseDate: 'November 2011',
    developer: 'Mojang Studios',
    image: 'images/game-minecraft.jpg',
    shortDesc: 'Mine, craft, and build limitless voxel worlds from cozy cottages to towering redstone cities.',
    fullDesc: 'Set out into procedurally generated biomes where your imagination is the only blueprint. Survive perilous nights, conquer the Ender Dragon, automate contraptions with Redstone, or collaborate with friends on massive Creative builds.',
    platforms: ['PC', 'PlayStation', 'Xbox', 'Nintendo Switch', 'Mobile'],
    highlights: ['Infinite procedural worlds & biomes', 'Creative, Survival & Hardcore modes', 'Cross-platform multiplayer realms'],
    popular: true,
    trending: true,
    trendingLabel: 'HOT',
    playersNow: '310K Playing',
    newRelease: false,
    topRated: false
  },
  {
    id: 'valorant',
    title: 'Valorant',
    genre: 'Shooting',
    categories: ['Shooting', 'Strategy'],
    rating: 4.7,
    score: '9.2',
    releaseYear: 2020,
    releaseDate: 'June 2020',
    developer: 'Riot Games',
    image: 'images/game-valorant.jpg',
    shortDesc: 'Precision 5v5 tactical shooter fusing lethal gunplay with unique agent supernatural abilities.',
    fullDesc: 'Every round in Valorant is a high-stakes chess match where split-second aim meets tactical utility. Coordinate smokes, flashes, and signature ultimates across tight competitive maps engineered for 128-tick precision.',
    platforms: ['PC', 'PlayStation 5', 'Xbox Series X|S'],
    highlights: ['25+ distinct tactical Agents', '128-tick competitive dedicated servers', 'Global VCT esports tournament ecosystem'],
    popular: true,
    trending: true,
    trendingLabel: '#1 TRENDING',
    playersNow: '285K Playing',
    newRelease: false,
    topRated: false
  },
  {
    id: 'fortnite',
    title: 'Fortnite',
    genre: 'Shooting',
    categories: ['Shooting', 'Action'],
    rating: 4.6,
    score: '9.0',
    releaseYear: 2017,
    releaseDate: 'July 2017',
    developer: 'Epic Games',
    image: 'images/game-fortnite.jpg',
    shortDesc: 'Drop onto an ever-changing island in high-energy Battle Royale, Zero Build, and creative worlds.',
    fullDesc: 'Fortnite delivers non-stop seasonal events, live in-game concerts, and fast-paced 100-player survival. Choose classic Build combat, tactical Zero Build, Rocket Racing, or thousands of community-made islands.',
    platforms: ['PC', 'PlayStation 5', 'Xbox Series X|S', 'Switch', 'Mobile'],
    highlights: ['Battle Royale & Zero Build modes', 'Full cross-play & cross-progression', 'Constantly evolving seasonal chapters'],
    popular: true,
    trending: false,
    newRelease: false,
    topRated: false
  },
  {
    id: 'red-dead-redemption-2',
    title: 'Red Dead Redemption 2',
    genre: 'Adventure',
    categories: ['Adventure', 'Action'],
    rating: 5.0,
    score: '9.9',
    releaseYear: 2018,
    releaseDate: 'October 2018',
    developer: 'Rockstar Games',
    image: 'images/game-rdr2.jpg',
    shortDesc: 'Experience Arthur Morgan’s unforgettable outlaw journey across a breathtaking American frontier.',
    fullDesc: 'Widely hailed as one of gaming’s greatest narratives, Red Dead Redemption 2 immerses you in a hyper-detailed 1899 frontier. Ride with the Van der Linde gang, hunt legendary wildlife, and shape your honor in an emotional masterpiece.',
    platforms: ['PC', 'PlayStation 5', 'Xbox Series X|S'],
    highlights: ['Unmatched frontier realism & weather', 'Deep character honor & camp dynamics', '60+ hour cinematic story campaign'],
    popular: true,
    trending: false,
    newRelease: false,
    topRated: true
  },
  {
    id: 'cyberpunk-2077',
    title: 'Cyberpunk 2077',
    genre: 'Action',
    categories: ['Action', 'Adventure', 'Shooting'],
    rating: 4.8,
    score: '9.5',
    releaseYear: 2020,
    releaseDate: 'December 2020',
    developer: 'CD PROJEKT RED',
    image: 'images/game-cyberpunk.jpg',
    shortDesc: 'Become V, a cyber-enhanced mercenary carving a legend through neon-lit Night City.',
    fullDesc: 'Powered by ray-traced neon streets and branching RPG choices, Cyberpunk 2077 lets you customize cyberware, netrunning hacks, and lethal katana or smart-weapon builds across a dense futuristic metropolis.',
    platforms: ['PC', 'PlayStation 5', 'Xbox Series X|S'],
    highlights: ['Full cyberware & skill tree builds', 'Branching narrative with multiple endings', 'Includes Phantom Liberty expansion lore'],
    popular: true,
    trending: false,
    newRelease: false,
    topRated: false
  },
  {
    id: 'elden-ring',
    title: 'Elden Ring',
    genre: 'Adventure',
    categories: ['Adventure', 'Action'],
    rating: 4.9,
    score: '9.8',
    releaseYear: 2022,
    releaseDate: 'February 2022',
    developer: 'FromSoftware',
    image: 'images/game-eldenring.jpg',
    shortDesc: 'Rise, Tarnished, and explore the vast mythic Lands Between to claim the Elden Ring.',
    fullDesc: 'Crafted by Hidetaka Miyazaki and George R.R. Martin, Elden Ring pairs rewarding souls-like combat with seamless open-world discovery. Conquer legacy dungeons, summon spirit ashes, and forge legendary builds.',
    platforms: ['PC', 'PlayStation 5', 'Xbox Series X|S'],
    highlights: ['Seamless open-world dark fantasy', 'Hundreds of spells, weapons & ashes', 'Iconic monumental boss encounters'],
    popular: false,
    trending: true,
    trendingLabel: 'RISING',
    playersNow: '175K Playing',
    newRelease: false,
    topRated: true
  },
  {
    id: 'forza-horizon-5',
    title: 'Forza Horizon 5',
    genre: 'Racing',
    categories: ['Racing', 'Sports'],
    rating: 4.8,
    score: '9.4',
    releaseYear: 2021,
    releaseDate: 'November 2021',
    developer: 'Playground Games',
    image: 'images/game-forza.jpg',
    shortDesc: 'Blast across deserts, jungles, and coastal highways in hundreds of the world’s finest cars.',
    fullDesc: 'Your ultimate Horizon adventure unfolds across vibrant Mexican landscapes with dynamic dust storms and tropical rain. Tune over 700 iconic vehicles, build custom EventLab tracks, and race seamlessly online.',
    platforms: ['PC', 'Xbox Series X|S', 'PlayStation 5'],
    highlights: ['700+ licensed hypercars & classics', 'Dynamic seasons & volcanic biomes', '120FPS performance & EventLab creator'],
    popular: false,
    trending: true,
    trendingLabel: 'VIRAL',
    playersNow: '142K Playing',
    newRelease: false,
    topRated: false
  },
  {
    id: 'silent-hill-2',
    title: 'Silent Hill 2',
    genre: 'Horror',
    categories: ['Horror', 'Adventure'],
    rating: 4.8,
    score: '9.5',
    releaseYear: 2024,
    releaseDate: 'October 2024',
    developer: 'Bloober Team',
    image: 'images/game-silenthill.jpg',
    shortDesc: 'Walk into suffocating fog and haunting psychological terror in this acclaimed survival horror remake.',
    fullDesc: 'Drawn back to Silent Hill by a letter from his late wife, James Sunderland confronts nightmarish manifestations and oppressive silence rebuilt with modern 3D audio and haunting atmospheric lighting.',
    platforms: ['PC', 'PlayStation 5', 'Xbox Series X|S'],
    highlights: ['Over-the-shoulder tactical survival combat', '3D spatial audio & dynamic fog', 'Multiple unsettling story endings'],
    popular: false,
    trending: false,
    newRelease: false,
    topRated: true
  },
  {
    id: 'civilization-vii',
    title: 'Sid Meier’s Civilization VII',
    genre: 'Strategy',
    categories: ['Strategy', 'Simulation'],
    rating: 4.7,
    score: '9.1',
    releaseYear: 2025,
    releaseDate: 'February 2025',
    developer: 'Firaxis Games',
    image: 'images/game-civ7.jpg',
    shortDesc: 'Shape the course of human history across evolving Ages, diplomacy, and monumental wonders.',
    fullDesc: 'Build an empire that stands the test of time in Civilization VII. Guide distinct historical leaders through Antiquity, Exploration, and Modern Ages with redesigned combat, navigable rivers, and deep strategic choices.',
    platforms: ['PC', 'PlayStation 5', 'Xbox Series X|S', 'Switch'],
    highlights: ['Three distinct evolving Historical Ages', 'Independent Leader & Civilization pairing', 'Cross-platform tactical multiplayer'],
    popular: false,
    trending: false,
    newRelease: true,
    topRated: false
  },
  {
    id: 'doom-dark-ages',
    title: 'DOOM: The Dark Ages',
    genre: 'Shooting',
    categories: ['Shooting', 'Action', 'Horror'],
    rating: 4.8,
    score: '9.3',
    releaseYear: 2025,
    releaseDate: 'May 2025',
    developer: 'id Software',
    image: 'images/game-doom.jpg',
    shortDesc: 'Wield the Shield Saw and medieval firepower in a visceral dark-fantasy prequel to DOOM.',
    fullDesc: 'Stand and fight as the super weapon of gods and kings. Rip through demonic legions across gothic castles, pilot towering Atlan mechs, and soar atop a cybernetic war dragon in relentless idTech glory.',
    platforms: ['PC', 'PlayStation 5', 'Xbox Series X|S'],
    highlights: ['New Shield Saw parry & throw combat', 'Colossal mech & dragon battle chapters', 'High-octane heavy metal soundtrack'],
    popular: false,
    trending: false,
    newRelease: true,
    topRated: false
  },
  {
    id: 'ea-sports-fc-26',
    title: 'EA Sports FC 26',
    genre: 'Sports',
    categories: ['Sports'],
    rating: 4.6,
    score: '8.9',
    releaseYear: 2025,
    releaseDate: 'September 2025',
    developer: 'EA Sports',
    image: 'images/game-fc26.jpg',
    shortDesc: 'Command the pitch with next-gen HyperMotion realism, Ultimate Team, and global club leagues.',
    fullDesc: 'Experience authentic football intelligence with fluid tactical presets, 19,000+ licensed players, dynamic stadium atmospheres, and revamped Career and 5v5 Rush modes built for fast competitive play.',
    platforms: ['PC', 'PlayStation 5', 'Xbox Series X|S', 'Switch'],
    highlights: ['Next-gen HyperMotion player physics', 'Revamped 5v5 Rush & Career Modes', '30+ official global leagues & cups'],
    popular: false,
    trending: false,
    newRelease: true,
    topRated: false
  },
  {
    id: 'f1-25',
    title: 'F1 25',
    genre: 'Racing',
    categories: ['Racing', 'Sports', 'Simulation'],
    rating: 4.7,
    score: '9.0',
    releaseYear: 2025,
    releaseDate: 'May 2025',
    developer: 'Codemasters',
    image: 'images/game-f1.jpg',
    shortDesc: 'Push every millisecond on official Formula 1 circuits with laser-scanned tracks and My Team 2.0.',
    fullDesc: 'Feel every curb, wet-weather tire strategy call, and DRS slipstream battle. F1 25 introduces deeper team management, realistic handling physics, and dramatic night-race lighting under the floodlights.',
    platforms: ['PC', 'PlayStation 5', 'Xbox Series X|S'],
    highlights: ['Official 2025 FIA Formula 1 grid', 'Laser-scanned iconic circuits', 'Overhauled My Team & Braking Point'],
    popular: false,
    trending: false,
    newRelease: true,
    topRated: false
  },
  {
    id: 'flight-simulator',
    title: 'Microsoft Flight Simulator',
    genre: 'Simulation',
    categories: ['Simulation'],
    rating: 4.8,
    score: '9.4',
    releaseYear: 2020,
    releaseDate: 'August 2020',
    developer: 'Asobo Studio',
    image: 'images/game-flightsim.jpg',
    shortDesc: 'Pilot ultra-detailed aircraft across the entire planet Earth with real-time live weather.',
    fullDesc: 'Take to the skies anywhere on Earth with satellite-mapped terrain, dynamic atmospheric turbulence, and authentic cockpit avionics from nimble bush planes to wide-body commercial airliners.',
    platforms: ['PC', 'Xbox Series X|S'],
    highlights: ['1:1 scale digital twin of Earth', 'Real-time live weather & air traffic', 'Study-level cockpit instrumentation'],
    popular: false,
    trending: false,
    newRelease: false,
    topRated: false
  }
];

const NEWS_ARTICLES = [
  {
    id: 'news-esports-2026',
    tag: 'Esports',
    date: 'Nov 28, 2026',
    author: 'Maya Lin, Senior Esports Editor',
    image: 'images/news-esports.jpg',
    title: 'Global Esports Finals Shatter Viewership Records With 6.4M Peak Fans',
    shortDesc: 'Packed arenas and razor-thin overtime rounds capped an unforgettable championship weekend across tactical shooters and MOBAs.',
    paragraphs: [
      'The 2026 Global Esports Championship concluded in front of 22,000 roaring arena fans and more than 6.4 million concurrent online viewers, setting a new benchmark for competitive gaming broadcasts.',
      'Across five intense maps in the Grand Finals, underdog squads demonstrated fearless mid-round adaptations, proving that deep map preparation and calm utility discipline continue to define elite championship play.',
      'Organizers also announced expanded regional challenger circuits for 2027, giving emerging amateur rosters clearer pathways into Tier-1 stadium tournaments.'
    ]
  },
  {
    id: 'news-nextgen-hardware',
    tag: 'Hardware & Tech',
    date: 'Nov 22, 2026',
    author: 'Devon Brooks, Tech Analyst',
    image: 'images/news-nextgen.jpg',
    title: 'Next-Gen Neural Rendering & Low-Latency Controllers Redefine Console Play',
    shortDesc: 'New hardware upscaling pipelines and 1000Hz haptic triggers bring crystal-clear 4K 120FPS fidelity to living rooms.',
    paragraphs: [
      'Hardware engineers showcased major leaps in real-time path tracing and neural frame reconstruction this week, allowing studio teams to hit stable 120FPS targets without sacrificing dense volumetric lighting.',
      'Alongside GPU breakthroughs, third-party and first-party peripheral makers unveiled ultra-low-latency wireless controllers featuring adaptive magnetic thumbsticks that eliminate stick drift.',
      'Players can expect firmware updates and supported flagship titles to roll out enhanced performance presets throughout early 2027.'
    ]
  },
  {
    id: 'news-indie-spotlight',
    tag: 'Indie Spotlight',
    date: 'Nov 15, 2026',
    author: 'Elena Vance, Features Writer',
    image: 'images/news-indie.jpg',
    title: 'How Handcrafted Indie Worlds Captured Players’ Hearts In 2026',
    shortDesc: 'Small, agile teams delivered some of the year’s most inventive metroidvanias, cozy builders, and narrative gems.',
    paragraphs: [
      'While blockbuster budgets grab headlines, 2026 proved once again that bold art direction and tight mechanical loops from small indie studios can command massive player communities.',
      'From atmospheric hand-painted platformers to ingenious deckbuilding roguelikes, independent creators embraced player-first design, transparent roadmaps, and zero-bloat storytelling.',
      'Several standout indie titles have already crossed two million copies sold, inspiring a new wave of publisher-free self-releases.'
    ]
  },
  {
    id: 'news-game-awards',
    tag: 'Awards & Events',
    date: 'Nov 08, 2026',
    author: 'Marcus Sterling, Editorial Lead',
    image: 'images/news-awards.jpg',
    title: 'Game Of The Year Nominees Revealed: Action RPGs & Horror Lead The Pack',
    shortDesc: 'Critics and community panels unveil this season’s top contenders ahead of December’s live showcase.',
    paragraphs: [
      'The official shortlist for the 2026 Game Awards celebrates remarkable diversity across genres, pitting sprawling dark-fantasy epics against atmospheric survival horror and precision strategy.',
      'Public community voting is officially open across 28 categories including Best Art Direction, Best Sound Design, Best Multiplayer, and Most Anticipated Upcoming Release.',
      'In addition to trophy presentations, viewers can expect world-premiere gameplay reveals and live orchestral medleys performed on the main stage.'
    ]
  }
];

/* --------------------------------------------------------------------------
   2. STATE & DOM REFERENCES
-------------------------------------------------------------------------- */
const state = {
  searchQuery: '',
  activeCategory: 'All',
  sortBy: 'featured',
  showFullLibrary: false,
  favorites: JSON.parse(localStorage.getItem('gameCentreFavorites') || '[]')
};

const dom = {
  navbar: document.getElementById('navbar'),
  navMenu: document.getElementById('navMenu'),
  hamburgerBtn: document.getElementById('hamburgerBtn'),
  navLinks: document.querySelectorAll('.nav-link'),
  navSearchToggle: document.getElementById('navSearchToggle'),
  navSearchDrawer: document.getElementById('navSearchDrawer'),
  navSearchForm: document.getElementById('navSearchForm'),
  navSearchInput: document.getElementById('navSearchInput'),
  navSearchSuggestions: document.getElementById('navSearchSuggestions'),
  closeSearchBtn: document.getElementById('closeSearchBtn'),

  popularGamesGrid: document.getElementById('popularGamesGrid'),
  gamesEmptyState: document.getElementById('gamesEmptyState'),
  gamesCountText: document.getElementById('gamesCountText'),
  resetFiltersBtn: document.getElementById('resetFiltersBtn'),
  emptyResetBtn: document.getElementById('emptyResetBtn'),
  toggleCatalogBtn: document.getElementById('toggleCatalogBtn'),
  gameSearchInput: document.getElementById('gameSearchInput'),
  clearSearchBtn: document.getElementById('clearSearchBtn'),
  gameSortSelect: document.getElementById('gameSortSelect'),
  categoryFilterPills: document.getElementById('categoryFilterPills'),

  categoriesGrid: document.getElementById('categoriesGrid'),
  trendingGamesGrid: document.getElementById('trendingGamesGrid'),
  newReleasesGrid: document.getElementById('newReleasesGrid'),
  topRatedGrid: document.getElementById('topRatedGrid'),
  newsGrid: document.getElementById('newsGrid'),

  gameModal: document.getElementById('gameModal'),
  closeGameModal: document.getElementById('closeGameModal'),
  modalGameImage: document.getElementById('modalGameImage'),
  modalGameGenre: document.getElementById('modalGameGenre'),
  modalGameRating: document.getElementById('modalGameRating'),
  modalGameTitle: document.getElementById('modalGameTitle'),
  modalGameMeta: document.getElementById('modalGameMeta'),
  modalGameStars: document.getElementById('modalGameStars'),
  modalGameDescription: document.getElementById('modalGameDescription'),
  modalGamePlatforms: document.getElementById('modalGamePlatforms'),
  modalGameHighlights: document.getElementById('modalGameHighlights'),
  modalFavoriteBtn: document.getElementById('modalFavoriteBtn'),

  newsModal: document.getElementById('newsModal'),
  closeNewsModal: document.getElementById('closeNewsModal'),
  modalNewsImage: document.getElementById('modalNewsImage'),
  modalNewsTag: document.getElementById('modalNewsTag'),
  modalNewsDate: document.getElementById('modalNewsDate'),
  modalNewsTitle: document.getElementById('modalNewsTitle'),
  modalNewsContent: document.getElementById('modalNewsContent'),

  contactForm: document.getElementById('contactForm'),
  contactName: document.getElementById('contactName'),
  contactEmail: document.getElementById('contactEmail'),
  contactSubject: document.getElementById('contactSubject'),
  contactMessage: document.getElementById('contactMessage'),
  nameError: document.getElementById('nameError'),
  emailError: document.getElementById('emailError'),
  subjectError: document.getElementById('subjectError'),
  messageError: document.getElementById('messageError'),
  formSuccess: document.getElementById('formSuccess'),
  formSuccessText: document.getElementById('formSuccessText'),

  backToTopBtn: document.getElementById('backToTopBtn'),
  footerSearchLink: document.getElementById('footerSearchLink')
};

let activeModalGameId = null;

/* --------------------------------------------------------------------------
   3. UTILITY HELPERS
-------------------------------------------------------------------------- */
function renderStarsHTML(rating) {
  const fullStars = Math.floor(rating);
  const hasHalf = rating - fullStars >= 0.4 && rating - fullStars < 0.9;
  const adjustedFull = rating - fullStars >= 0.9 ? fullStars + 1 : fullStars;
  let html = '<div class="stars" aria-label="Rated ' + rating + ' out of 5 stars">';

  for (let i = 1; i <= 5; i++) {
    if (i <= adjustedFull) {
      html += '<i class="fa-solid fa-star" aria-hidden="true"></i>';
    } else if (i === adjustedFull + 1 && hasHalf) {
      html += '<i class="fa-solid fa-star-half-stroke" aria-hidden="true"></i>';
    } else {
      html += '<i class="fa-regular fa-star" aria-hidden="true"></i>';
    }
  }

  html += `<span class="rating-number">${rating.toFixed(1)}</span></div>`;
  return html;
}

function createGameCardHTML(game, options = {}) {
  const badgeHTML = options.badge
    ? `<span class="card-badge ${options.badgeDark ? 'card-badge-dark' : ''}"><i class="${options.badgeIcon || 'fa-solid fa-fire'}"></i> ${options.badge}</span>`
    : '';

  const cornerMetaHTML = options.cornerMeta
    ? `<span class="card-meta-corner">${options.cornerMeta}</span>`
    : '';

  return `
    <article class="game-card" data-game-id="${game.id}">
      <div class="game-card-media">
        <img src="${game.image}" alt="${game.title} cover art" loading="lazy">
        ${badgeHTML}
        ${cornerMetaHTML}
      </div>
      <div class="game-card-body">
        <div class="game-card-top">
          <span class="genre-pill">${game.genre}</span>
          ${renderStarsHTML(game.rating)}
        </div>
        <h3 class="game-card-title">${game.title}</h3>
        <p class="game-card-desc">${game.shortDesc}</p>
        <div class="game-card-footer">
          <button type="button" class="btn btn-primary btn-sm btn-block open-game-modal" data-game-id="${game.id}">
            <span>View Details</span>
            <i class="fa-solid fa-arrow-up-right-from-square"></i>
          </button>
        </div>
      </div>
    </article>
  `;
}

/* --------------------------------------------------------------------------
   4. RENDER SECTIONS
-------------------------------------------------------------------------- */
function renderPopularExplorer() {
  const query = state.searchQuery.trim().toLowerCase();
  const isFiltered = query !== '' || state.activeCategory !== 'All' || state.showFullLibrary;

  let list = GAMES.filter((game) => {
    // Default Popular view shows the 6 flagship popular titles unless user filters/searches/toggles full library
    if (!isFiltered && !game.popular) {
      return false;
    }

    const matchesCategory =
      state.activeCategory === 'All' ||
      game.genre === state.activeCategory ||
      game.categories.includes(state.activeCategory);

    const matchesSearch =
      query === '' ||
      game.title.toLowerCase().includes(query) ||
      game.genre.toLowerCase().includes(query);

    return matchesCategory && matchesSearch;
  });

  // Sort
  list = [...list].sort((a, b) => {
    if (state.sortBy === 'rating-desc') return b.rating - a.rating || Number(b.score) - Number(a.score);
    if (state.sortBy === 'title-asc') return a.title.localeCompare(b.title);
    if (state.sortBy === 'newest') return b.releaseYear - a.releaseYear;
    // Featured order: popular first, then rating
    return Number(b.popular) - Number(a.popular) || b.rating - a.rating;
  });

  // Update UI status & buttons
  if (list.length === 0) {
    dom.popularGamesGrid.innerHTML = '';
    dom.gamesEmptyState.classList.remove('hidden');
  } else {
    dom.gamesEmptyState.classList.add('hidden');
    dom.popularGamesGrid.innerHTML = list
      .map((game) =>
        createGameCardHTML(game, {
          badge: game.popular ? 'Popular' : game.newRelease ? 'New' : '',
          badgeIcon: game.popular ? 'fa-solid fa-crown' : 'fa-solid fa-sparkles'
        })
      )
      .join('');
  }

  // Update count message
  const categoryLabel = state.activeCategory === 'All'
    ? (state.showFullLibrary ? 'library' : 'popular')
    : `${state.activeCategory}`;

  dom.gamesCountText.innerHTML = `Showing <strong>${list.length}</strong> ${categoryLabel} game${list.length === 1 ? '' : 's'}${query ? ` matching "<strong>${escapeHTML(state.searchQuery)}</strong>"` : ''}`;

  const hasResettableFilter = query !== '' || state.activeCategory !== 'All' || state.sortBy !== 'featured';
  dom.resetFiltersBtn.classList.toggle('hidden', !hasResettableFilter);
  dom.clearSearchBtn.classList.toggle('hidden', query === '');

  // Update toggle catalog button label
  const toggleText = dom.toggleCatalogBtn.querySelector('span');
  if (toggleText) {
    toggleText.textContent = state.showFullLibrary ? 'Show Popular Only (6)' : `View Full Library (${GAMES.length})`;
  }
  dom.toggleCatalogBtn.classList.toggle('active', state.showFullLibrary);

  // Sync active pill & category cards
  dom.categoryFilterPills.querySelectorAll('.filter-pill').forEach((pill) => {
    const active = pill.dataset.category === state.activeCategory;
    pill.classList.toggle('active', active);
    pill.setAttribute('aria-selected', String(active));
  });

  document.querySelectorAll('.category-card').forEach((card) => {
    card.classList.toggle('active', card.dataset.category === state.activeCategory);
  });
}

function renderCategories() {
  dom.categoriesGrid.innerHTML = CATEGORIES.map((cat) => {
    const count = GAMES.filter((g) => g.genre === cat.name || g.categories.includes(cat.name)).length;
    return `
      <button type="button" class="category-card" data-category="${cat.name}" aria-label="Filter by ${cat.name} games">
        <div class="category-icon">
          <i class="${cat.icon}" aria-hidden="true"></i>
        </div>
        <h3>${cat.name}</h3>
        <p>${cat.tagline}</p>
        <div class="category-footer">
          <span>${count} Game${count === 1 ? '' : 's'}</span>
          <i class="fa-solid fa-arrow-right" aria-hidden="true"></i>
        </div>
      </button>
    `;
  }).join('');
}

function renderTrendingGames() {
  const trending = GAMES.filter((g) => g.trending);
  dom.trendingGamesGrid.innerHTML = trending
    .map((game) =>
      createGameCardHTML(game, {
        badge: game.trendingLabel || 'TRENDING',
        badgeIcon: 'fa-solid fa-fire-flame-curved',
        cornerMeta: game.playersNow || 'Rising'
      })
    )
    .join('');
}

function renderNewReleases() {
  const releases = GAMES.filter((g) => g.newRelease);
  dom.newReleasesGrid.innerHTML = releases
    .map((game) =>
      createGameCardHTML(game, {
        badge: 'NEW RELEASE',
        badgeIcon: 'fa-solid fa-calendar-check',
        cornerMeta: game.releaseDate
      })
    )
    .join('');
}

function renderTopRatedGames() {
  const topRated = GAMES.filter((g) => g.topRated).sort((a, b) => Number(b.score) - Number(a.score));
  dom.topRatedGrid.innerHTML = topRated
    .map(
      (game, index) => `
      <article class="top-rated-card" data-game-id="${game.id}">
        <div class="top-rated-media">
          <img src="${game.image}" alt="${game.title} cover art" loading="lazy">
          <span class="rank-badge">#${index + 1}</span>
        </div>
        <div class="top-rated-body">
          <div>
            <div class="top-rated-header">
              <div>
                <span class="genre-pill">${game.genre}</span>
                <h3 class="game-card-title" style="margin-top: 0.5rem;">${game.title}</h3>
              </div>
              <span class="score-box" title="Critic & Community Score">${game.score}/10</span>
            </div>
            ${renderStarsHTML(game.rating)}
            <p class="game-card-desc" style="margin-top: 0.65rem; margin-bottom: 0;">${game.shortDesc}</p>
          </div>
          <div>
            <button type="button" class="btn btn-primary btn-sm open-game-modal" data-game-id="${game.id}">
              <span>View Details</span>
              <i class="fa-solid fa-circle-info"></i>
            </button>
          </div>
        </div>
      </article>
    `
    )
    .join('');
}

function renderNews() {
  dom.newsGrid.innerHTML = NEWS_ARTICLES.map(
    (article) => `
    <article class="news-card">
      <div class="news-media">
        <img src="${article.image}" alt="${article.title}" loading="lazy">
      </div>
      <div class="news-body">
        <div class="news-meta">
          <span class="news-tag">${article.tag}</span>
          <span><i class="fa-regular fa-calendar"></i> ${article.date}</span>
        </div>
        <h3 class="news-title">${article.title}</h3>
        <p class="news-desc">${article.shortDesc}</p>
        <button type="button" class="news-read-more open-news-modal" data-news-id="${article.id}">
          <span>Read More</span>
          <i class="fa-solid fa-arrow-right"></i>
        </button>
      </div>
    </article>
  `
  ).join('');
}

function escapeHTML(str) {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

/* --------------------------------------------------------------------------
   5. MODALS (GAME DETAILS & NEWS)
-------------------------------------------------------------------------- */
function updateFavoriteButtonUI(gameId) {
  const isFav = state.favorites.includes(gameId);
  dom.modalFavoriteBtn.classList.toggle('active', isFav);
  dom.modalFavoriteBtn.innerHTML = isFav
    ? '<i class="fa-solid fa-heart" style="color: #E53935;"></i><span>Saved in Favorites</span>'
    : '<i class="fa-regular fa-heart"></i><span>Save Favorite</span>';
}

function openGameModal(gameId) {
  const game = GAMES.find((g) => g.id === gameId);
  if (!game) return;

  activeModalGameId = gameId;
  dom.modalGameImage.src = game.image;
  dom.modalGameImage.alt = `${game.title} key art`;
  dom.modalGameGenre.textContent = game.genre;
  dom.modalGameRating.innerHTML = `<i class="fa-solid fa-star"></i> ${game.score}/10`;
  dom.modalGameTitle.textContent = game.title;
  dom.modalGameMeta.textContent = `${game.developer} • Released ${game.releaseDate}`;
  dom.modalGameStars.innerHTML = renderStarsHTML(game.rating);
  dom.modalGameDescription.textContent = game.fullDesc;

  dom.modalGamePlatforms.innerHTML = game.platforms
    .map((platform) => `<span class="platform-tag">${platform}</span>`)
    .join('');

  dom.modalGameHighlights.innerHTML = game.highlights
    .map((item) => `<li>${item}</li>`)
    .join('');

  updateFavoriteButtonUI(gameId);

  dom.gameModal.classList.remove('hidden');
  document.body.style.overflow = 'hidden';
  dom.closeGameModal.focus();
}

function openNewsModal(newsId) {
  const article = NEWS_ARTICLES.find((n) => n.id === newsId);
  if (!article) return;

  dom.modalNewsImage.src = article.image;
  dom.modalNewsImage.alt = article.title;
  dom.modalNewsTag.textContent = article.tag;
  dom.modalNewsDate.textContent = `${article.date} • By ${article.author}`;
  dom.modalNewsTitle.textContent = article.title;
  dom.modalNewsContent.innerHTML = article.paragraphs.map((p) => `<p>${p}</p>`).join('');

  dom.newsModal.classList.remove('hidden');
  document.body.style.overflow = 'hidden';
  dom.closeNewsModal.focus();
}

function closeAllModals() {
  dom.gameModal.classList.add('hidden');
  dom.newsModal.classList.add('hidden');
  document.body.style.overflow = '';
  activeModalGameId = null;
}

/* --------------------------------------------------------------------------
   6. NAVBAR, SEARCH DRAWER & MOBILE HAMBURGER
-------------------------------------------------------------------------- */
function toggleMobileMenu(forceState) {
  const shouldOpen =
    typeof forceState === 'boolean' ? forceState : !dom.navMenu.classList.contains('open');

  dom.navMenu.classList.toggle('open', shouldOpen);
  dom.hamburgerBtn.classList.toggle('open', shouldOpen);
  dom.hamburgerBtn.setAttribute('aria-expanded', String(shouldOpen));
}

function toggleSearchDrawer(forceState) {
  const shouldOpen =
    typeof forceState === 'boolean' ? forceState : !dom.navSearchDrawer.classList.contains('open');

  dom.navSearchDrawer.classList.toggle('open', shouldOpen);
  dom.navSearchToggle.setAttribute('aria-expanded', String(shouldOpen));
  dom.navSearchDrawer.setAttribute('aria-hidden', String(!shouldOpen));

  if (shouldOpen) {
    setTimeout(() => dom.navSearchInput.focus(), 120);
    renderNavSearchSuggestions(dom.navSearchInput.value);
  }
}

function renderNavSearchSuggestions(rawQuery) {
  const q = rawQuery.trim().toLowerCase();
  const matches = (q === ''
    ? GAMES.filter((g) => g.popular).slice(0, 4)
    : GAMES.filter((g) => g.title.toLowerCase().includes(q) || g.genre.toLowerCase().includes(q)).slice(0, 6));

  if (matches.length === 0) {
    dom.navSearchSuggestions.innerHTML = '<p style="font-size:0.88rem;color:#2D2638;">No games match that title. Press Enter to filter anyway.</p>';
    return;
  }

  dom.navSearchSuggestions.innerHTML = matches
    .map(
      (game) => `
      <button type="button" class="search-suggestion-item open-game-modal" data-game-id="${game.id}">
        <img src="${game.image}" alt="${game.title}">
        <div>
          <strong>${game.title}</strong>
          <span>${game.genre} • ★ ${game.rating.toFixed(1)}</span>
        </div>
      </button>
    `
    )
    .join('');
}

function applyCategoryFilter(category, shouldScroll = true) {
  state.activeCategory = category;
  renderPopularExplorer();

  if (shouldScroll) {
    const gamesSection = document.getElementById('games');
    if (gamesSection) {
      gamesSection.scrollIntoView({ behavior: 'smooth' });
    }
  }
}

function resetAllFilters() {
  state.searchQuery = '';
  state.activeCategory = 'All';
  state.sortBy = 'featured';
  dom.gameSearchInput.value = '';
  dom.navSearchInput.value = '';
  dom.gameSortSelect.value = 'featured';
  renderPopularExplorer();
}

/* --------------------------------------------------------------------------
   7. CONTACT FORM VALIDATION
-------------------------------------------------------------------------- */
function setFieldError(inputEl, errorEl, message) {
  const group = inputEl.closest('.form-group');
  if (message) {
    group.classList.add('has-error');
    errorEl.textContent = message;
    inputEl.setAttribute('aria-invalid', 'true');
  } else {
    group.classList.remove('has-error');
    errorEl.textContent = '';
    inputEl.removeAttribute('aria-invalid');
  }
}

function validateContactForm() {
  let isValid = true;
  const name = dom.contactName.value.trim();
  const email = dom.contactEmail.value.trim();
  const subject = dom.contactSubject.value.trim();
  const message = dom.contactMessage.value.trim();
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (name.length < 2) {
    setFieldError(dom.contactName, dom.nameError, 'Please enter your full name (at least 2 characters).');
    isValid = false;
  } else {
    setFieldError(dom.contactName, dom.nameError, '');
  }

  if (!emailPattern.test(email)) {
    setFieldError(dom.contactEmail, dom.emailError, 'Please enter a valid email address.');
    isValid = false;
  } else {
    setFieldError(dom.contactEmail, dom.emailError, '');
  }

  if (subject.length < 3) {
    setFieldError(dom.contactSubject, dom.subjectError, 'Please enter a subject (at least 3 characters).');
    isValid = false;
  } else {
    setFieldError(dom.contactSubject, dom.subjectError, '');
  }

  if (message.length < 10) {
    setFieldError(dom.contactMessage, dom.messageError, 'Please enter a message of at least 10 characters.');
    isValid = false;
  } else {
    setFieldError(dom.contactMessage, dom.messageError, '');
  }

  return isValid;
}

/* --------------------------------------------------------------------------
   8. SCROLL SPY & BACK TO TOP
-------------------------------------------------------------------------- */
function handleScroll() {
  const scrollY = window.scrollY;
  dom.navbar.classList.toggle('scrolled', scrollY > 24);
  dom.backToTopBtn.classList.toggle('visible', scrollY > 450);

  // Active nav link highlight
  const sections = document.querySelectorAll('main section[id]');
  let currentId = 'home';

  sections.forEach((section) => {
    const top = section.offsetTop - 130;
    if (scrollY >= top) {
      currentId = section.id;
    }
  });

  dom.navLinks.forEach((link) => {
    const href = link.getAttribute('href');
    const matchesSection =
      href === `#${currentId}` ||
      (href === '#games' && ['trending', 'new-releases', 'top-rated'].includes(currentId));
    link.classList.toggle('active', matchesSection);
  });
}

/* --------------------------------------------------------------------------
   9. EVENT BINDINGS
-------------------------------------------------------------------------- */
function bindEvents() {
  // Mobile hamburger
  dom.hamburgerBtn.addEventListener('click', () => toggleMobileMenu());

  // Close mobile menu when clicking a nav link
  dom.navLinks.forEach((link) => {
    link.addEventListener('click', () => {
      toggleMobileMenu(false);
      toggleSearchDrawer(false);
    });
  });

  // Navbar search drawer toggle
  dom.navSearchToggle.addEventListener('click', () => {
    toggleMobileMenu(false);
    toggleSearchDrawer();
  });

  dom.closeSearchBtn.addEventListener('click', () => toggleSearchDrawer(false));

  dom.navSearchInput.addEventListener('input', (e) => {
    const val = e.target.value;
    state.searchQuery = val;
    dom.gameSearchInput.value = val;
    renderNavSearchSuggestions(val);
    renderPopularExplorer();
  });

  dom.navSearchForm.addEventListener('submit', (e) => {
    e.preventDefault();
    state.searchQuery = dom.navSearchInput.value;
    dom.gameSearchInput.value = state.searchQuery;
    renderPopularExplorer();
    toggleSearchDrawer(false);
    document.getElementById('games').scrollIntoView({ behavior: 'smooth' });
  });

  // Popular Games explorer controls
  dom.gameSearchInput.addEventListener('input', (e) => {
    state.searchQuery = e.target.value;
    dom.navSearchInput.value = state.searchQuery;
    renderPopularExplorer();
  });

  dom.clearSearchBtn.addEventListener('click', () => {
    state.searchQuery = '';
    dom.gameSearchInput.value = '';
    dom.navSearchInput.value = '';
    renderPopularExplorer();
    dom.gameSearchInput.focus();
  });

  dom.gameSortSelect.addEventListener('change', (e) => {
    state.sortBy = e.target.value;
    renderPopularExplorer();
  });

  dom.toggleCatalogBtn.addEventListener('click', () => {
    state.showFullLibrary = !state.showFullLibrary;
    renderPopularExplorer();
  });

  dom.categoryFilterPills.addEventListener('click', (e) => {
    const pill = e.target.closest('.filter-pill');
    if (!pill) return;
    applyCategoryFilter(pill.dataset.category, false);
  });

  dom.categoriesGrid.addEventListener('click', (e) => {
    const card = e.target.closest('.category-card');
    if (!card) return;
    applyCategoryFilter(card.dataset.category, true);
  });

  dom.resetFiltersBtn.addEventListener('click', resetAllFilters);
  dom.emptyResetBtn.addEventListener('click', resetAllFilters);

  // Delegated clicks for Game & News Modals
  document.addEventListener('click', (e) => {
    const gameBtn = e.target.closest('.open-game-modal');
    if (gameBtn) {
      toggleSearchDrawer(false);
      openGameModal(gameBtn.dataset.gameId);
      return;
    }

    const newsBtn = e.target.closest('.open-news-modal');
    if (newsBtn) {
      openNewsModal(newsBtn.dataset.newsId);
    }
  });

  // Favorite toggle in Game Modal
  dom.modalFavoriteBtn.addEventListener('click', () => {
    if (!activeModalGameId) return;
    const idx = state.favorites.indexOf(activeModalGameId);
    if (idx === -1) {
      state.favorites.push(activeModalGameId);
    } else {
      state.favorites.splice(idx, 1);
    }
    localStorage.setItem('gameCentreFavorites', JSON.stringify(state.favorites));
    updateFavoriteButtonUI(activeModalGameId);
  });

  // Modal close handlers
  dom.closeGameModal.addEventListener('click', closeAllModals);
  dom.closeNewsModal.addEventListener('click', closeAllModals);

  [dom.gameModal, dom.newsModal].forEach((backdrop) => {
    backdrop.addEventListener('click', (e) => {
      if (e.target === backdrop) {
        closeAllModals();
      }
    });
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeAllModals();
      toggleSearchDrawer(false);
      toggleMobileMenu(false);
    }
  });

  // Contact form live clear & submit
  [
    [dom.contactName, dom.nameError],
    [dom.contactEmail, dom.emailError],
    [dom.contactSubject, dom.subjectError],
    [dom.contactMessage, dom.messageError]
  ].forEach(([inputEl, errorEl]) => {
    inputEl.addEventListener('input', () => {
      if (inputEl.closest('.form-group').classList.contains('has-error')) {
        validateContactForm();
      }
    });
  });

  dom.contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    dom.formSuccess.classList.add('hidden');

    if (validateContactForm()) {
      const senderName = dom.contactName.value.trim();
      dom.formSuccessText.textContent = `Thanks, ${senderName}! Your message has been received by the Game Centre team.`;
      dom.formSuccess.classList.remove('hidden');
      dom.contactForm.reset();
    }
  });

  // Back to top & footer find a game
  dom.backToTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  if (dom.footerSearchLink) {
    dom.footerSearchLink.addEventListener('click', () => {
      setTimeout(() => dom.gameSearchInput.focus(), 450);
    });
  }

  window.addEventListener('scroll', handleScroll, { passive: true });
}

/* --------------------------------------------------------------------------
   10. INITIALIZATION
-------------------------------------------------------------------------- */
function init() {
  renderCategories();
  renderPopularExplorer();
  renderTrendingGames();
  renderNewReleases();
  renderTopRatedGames();
  renderNews();
  bindEvents();
  handleScroll();
}

document.addEventListener('DOMContentLoaded', init);
