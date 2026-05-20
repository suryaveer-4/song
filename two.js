let currentlyPlayingTrack = null;
let currentArtistStr = "";

// 1. MOOD COMPANION LOGIC MODULE (FIXED SYNTAX SECTORS)
function processMoodRequest() {
    const userInputField = document.getElementById('bot-user-input');
    const chatDisplay = document.getElementById('chat-display');
    const inputToken = userInputField.value.toLowerCase().trim();

    if (inputToken === "") return;

    chatDisplay.innerHTML += `<p style="color:#ffffff; margin-top:6px;">👤 You: ${userInputField.value}</p>`;

    if (inputToken.includes('kishore') || inputToken.includes('da') || inputToken.includes('classic') || inputToken.includes('old')) {
        chatDisplay.innerHTML += `<p style="color:#1db954; margin-top:6px;">🤖 Assistant: Golden Era parameters initialized. Streaming 'Roop Tera Mastana' by Kishore Kumar...</p>`;
        playSong('C:/Users/HP/Downloads/Roop Tera Mastana Aradhana 320 Kbps.mp3', 'Roop Tera Mastana', 'Kishore Kumar', 'https://images.unsplash.com/photo-1506157786151-b8491531f063?w=400');
    } else if (inputToken.includes('sad') || inputToken.includes('low') || inputToken.includes('crying')) {
        chatDisplay.innerHTML += `<p style="color:#1db954; margin-top:6px;">🤖 Assistant: Melancholic context identified. Accessing local sectors for 'Tum Hi Ho' by Arijit Singh...</p>`;
        playSong('C:/Users/HP/Downloads/Tum_Hi_Ho.mp3', 'Tum Hi Ho', 'Arijit Singh', 'https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=400');
    } else if (inputToken.includes('party') || inputToken.includes('dance') || inputToken.includes('happy')) {
        chatDisplay.innerHTML += `<p style="color:#1db954; margin-top:6px;">🤖 Assistant: High energy signature recognized. Loading 'Blue Eyes' by Yo Yo Honey Singh...</p>`;
        playSong('C:/Users/HP/Downloads/Blue Eyes Yo Yo Honey Singh 320 Kbps.mp3', 'Blue Eyes', 'Yo Yo Honey Singh', 'https://images.unsplash.com/photo-1498038432885-c6f3f1b912ee?w=400');
    } else if (inputToken.includes('chill') || inputToken.includes('relax') || inputToken.includes('study') || inputToken.includes('code')) {
        chatDisplay.innerHTML += `<p style="color:#1db954; margin-top:6px;">🤖 Assistant: Low tempo relaxation parameters loaded. Streaming 'Tanha Dil' by Shaan...</p>`;
        playSong('C:/Users/HP/Downloads/Tanha-Dil-Tanha-Safar---Shaan(pagolworld.co.in).mp3', 'Tanha Dil', 'Shaan', 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=400');
    } else {
        chatDisplay.innerHTML += `<p style="color:#1db954; margin-top:6px;">🤖 Assistant: General context fallback assigned. Loading 'Faded' by Alan Walker...</p>`;
        playSong('C:/Users/HP/Downloads/heroes-songs_alan-walker-faded.mp3', 'Faded', 'Alan Walker', 'https://images.unsplash.com/photo-1614613535308-eb5fbd3d2c17?w=400');
    }

    chatDisplay.scrollTop = chatDisplay.scrollHeight;
    userInputField.value = "";
}

// 2. MASTER SITE TAB STATEFUL CONTROLLER
function switchTab(targetPageId) {
    const pages = document.querySelectorAll('.content-page');
    const navNodes = document.querySelectorAll('.menu-node');

    pages.forEach(p => p.classList.add('hidden'));
    navNodes.forEach(n => n.classList.remove('active'));

    // Safe fallback handling for class selectors
    const targetPage = document.getElementById(`page-${targetPageId}`);
    const targetTab = document.getElementById(`tab-${targetPageId}`);
    
    if (targetPage) targetPage.classList.remove('hidden');
    if (targetTab) targetTab.classList.add('active');
}

// 3. SECURE MEDIA LOOP AUDIO REGISTRY ENGINE
function playSong(audioUrl, title, artist, imgUrl) {
    const player = document.getElementById('main-audio-player');
    if (!player) return;
    
    currentlyPlayingTrack = title;
    currentArtistStr = artist;

    document.getElementById('current-title').innerText = title;
    document.getElementById('current-artist').innerText = artist;
    document.getElementById('current-art').src = imgUrl;

    refreshPlayerButtonsUI();
    incrementLiveCounterMetric();

    player.src = audioUrl;
    player.play().catch(err => console.log("Audio activation loop deferred:", err));
}

// 4. REAL-TIME SEARCH SUBSTRING ALGORITHM FILTER
function filterSongs() {
    const searchInput = document.getElementById('search-input').value.toLowerCase();
    const songRows = document.querySelectorAll('.search-row-item');

    songRows.forEach(row => {
        const titleAttribute = row.getAttribute('data-title');
        if (titleAttribute && titleAttribute.includes(searchInput)) {
            row.style.style.display = "block";
        } else {
            row.style.style.display = "none";
        }
    });
}

// 5. STORAGE REGISTERS LOGIC (LIKED/PLAYLIST MAP STATE)
function executeLikeToggle() {
    if (!currentlyPlayingTrack) return;
    const storageKey = `liked_${currentlyPlayingTrack}`;
    if (localStorage.getItem(storageKey)) localStorage.removeItem(storageKey);
    else localStorage.setItem(storageKey, currentArtistStr);
    refreshPlayerButtonsUI();
    renderCustomCollectionsData();
}

// UNIQUE UTILITY WRAPPERS
function executeLibraryToggle() {
    if (!currentlyPlayingTrack) return;
    const storageKey = `lib_${currentlyPlayingTrack}`;
    if (localStorage.getItem(storageKey)) localStorage.removeItem(storageKey);
    else localStorage.setItem(storageKey, currentArtistStr);
    refreshPlayerButtonsUI();
    renderCustomCollectionsData();
}

function refreshPlayerButtonsUI() {
    if (!currentlyPlayingTrack) return;
    const likeBtn = document.getElementById('like-toggle-btn');
    const libBtn = document.getElementById('library-toggle-btn');
    if (likeBtn) likeBtn.innerText = localStorage.getItem(`liked_${currentlyPlayingTrack}`) ? "❤️" : "🖤";
    if (libBtn) libBtn.innerText = localStorage.getItem(`lib_${currentlyPlayingTrack}`) ? "✅" : "➕";
}

function renderCustomCollectionsData() {
    const likedContainer = document.getElementById('liked-songs-render-list');
    const libraryContainer = document.getElementById('library-songs-render-list');
    
    if (!likedContainer || !libraryContainer) return;
    
    likedContainer.innerHTML = ""; libraryContainer.innerHTML = "";
    let likedCounter = 0; let libraryCounter = 0;

    for (let i = 0; i < localStorage.length; i++) {
        const activeKey = localStorage.key(i);
        if (activeKey.startsWith('liked_')) {
            likedCounter++;
            likedContainer.innerHTML += `<div class="mini-render-item">⭐️ ${activeKey.replace('liked_', '')}</div>`;
        }
        if (activeKey.startsWith('lib_')) {
            libraryCounter++;
            libraryContainer.innerHTML += `<div class="mini-render-item">📁 ${activeKey.replace('lib_', '')}</div>`;
        }
    }

    const likeBadge = document.getElementById('liked-count-badge');
    const libBadge = document.getElementById('library-count-badge');
    if (likeBadge) likeBadge.innerText = likedCounter;
    if (libBadge) libBadge.innerText = libraryCounter;
}

// 6. TRACK PLAY METRIC COUNTER SIMULATOR
function incrementLiveCounterMetric() {
    const counterElement = document.getElementById('global-play-counter');
    if (!counterElement) return;
    let currentCount = parseInt(counterElement.innerText.replace(/,/g, ''));
    currentCount += 1;
    counterElement.innerText = currentCount.toLocaleString();
}

// 7. DOWNLOAD PIPELINE
function handleDirectDownload() {
    const player = document.getElementById('main-audio-player');
    if (!player || !player.src || player.src === "" || player.src.includes(window.location.host)) {
        alert("Please play a song before trying to download.");
        return;
    }
    const temporaryLink = document.createElement('a');
    temporaryLink.href = player.src;
    temporaryLink.download = currentlyPlayingTrack ? `${currentlyPlayingTrack}.mp3` : 'audio-stream.mp3';
    document.body.appendChild(temporaryLink);
    temporaryLink.click();
    document.body.removeChild(temporaryLink);
}

window.onload = function() { renderCustomCollectionsData(); };