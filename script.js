let currentlyPlayingTrack = null;
let currentArtistStr = "";

// 1. STATEFUL ROUTING TAB TOGGLE SWITCH
function switchTab(targetPageId) {
    const pages = document.querySelectorAll('.content-page');
    const navButtons = document.querySelectorAll('.nav-btn');

    pages.forEach(page => page.classList.add('hidden'));
    navButtons.forEach(btn => btn.classList.remove('active'));

    const targetPage = document.getElementById(`page-${targetPageId}`);
    const targetTab = document.getElementById(`tab-${targetPageId}`);
    
    if (targetPage && targetTab) {
        targetPage.classList.remove('hidden');
        targetTab.classList.add('active');
    }
}

// 2. LOGICAL CORE AUDIO RUNTIME LAYER
function playSong(audioUrl, title, artist, imgUrl) {
    const player = document.getElementById('main-audio-player');
    
    currentlyPlayingTrack = title;
    currentArtistStr = artist;

    document.getElementById('current-title').innerText = title;
    document.getElementById('current-artist').innerText = artist;
    document.getElementById('current-art').src = imgUrl;

    refreshPlayerButtonsUI();

    player.src = audioUrl;
    player.play();
}

// 3. RUNTIME CLIENT-SIDE ALGORITHM LOOKUP SEARCH FILTER
function filterSongs() {
    const searchInput = document.getElementById('search-input').value.toLowerCase();
    const songRows = document.querySelectorAll('.song-row');

    songRows.forEach(row => {
        const titleAttribute = row.getAttribute('data-title');
        if (titleAttribute && titleAttribute.includes(searchInput)) {
            row.style.display = "flex";
        } else {
            row.style.display = "none";
        }
    });
}

// 4. STORAGE ACCESS LOGIC ("LIKED SONGS" ENGINE)
function executeLikeToggle() {
    if (!currentlyPlayingTrack) return;
    
    const storageKey = `liked_${currentlyPlayingTrack}`;
    if (localStorage.getItem(storageKey)) {
        localStorage.removeItem(storageKey);
    } else {
        localStorage.setItem(storageKey, currentArtistStr);
    }
    refreshPlayerButtonsUI();
    renderCustomCollectionsData();
}

// 5. STORAGE ACCESS LOGIC ("ADD TO LIBRARY" SAVED PLAYLIST ENGINE)
function executeLibraryToggle() {
    if (!currentlyPlayingTrack) return;

    const storageKey = `lib_${currentlyPlayingTrack}`;
    if (localStorage.getItem(storageKey)) {
        localStorage.removeItem(storageKey);
    } else {
        localStorage.setItem(storageKey, currentArtistStr);
    }
    refreshPlayerButtonsUI();
    renderCustomCollectionsData();
}

// 6. UI COMPONENT MUTATION HOOK
function refreshPlayerButtonsUI() {
    const likeBtn = document.getElementById('like-toggle-btn');
    const libBtn = document.getElementById('library-toggle-btn');

    if (!currentlyPlayingTrack) return;

    likeBtn.innerText = localStorage.getItem(`liked_${currentlyPlayingTrack}`) ? "❤️" : "🖤";
    libBtn.innerText = localStorage.getItem(`lib_${currentlyPlayingTrack}`) ? "✅" : "➕";
}

// 7. COMPONENT LAYOUT INJECTION ENGINE
function renderCustomCollectionsData() {
    const likedContainer = document.getElementById('liked-songs-render-list');
    const libraryContainer = document.getElementById('library-songs-render-list');
    
    likedContainer.innerHTML = "";
    libraryContainer.innerHTML = "";

    let likedCounter = 0;
    let libraryCounter = 0;

    for (let i = 0; i < localStorage.length; i++) {
        const activeKey = localStorage.key(i);
        
        if (activeKey.startsWith('liked_')) {
            likedCounter++;
            const songName = activeKey.replace('liked_', '');
            const artistName = localStorage.getItem(activeKey);
            likedContainer.innerHTML += `<div class="mini-render-item"><span>${songName}</span><small>${artistName}</small></div>`;
        }
        
        if (activeKey.startsWith('lib_')) {
            libraryCounter++;
            const songName = activeKey.replace('lib_', '');
            const artistName = localStorage.getItem(activeKey);
            libraryContainer.innerHTML += `<div class="mini-render-item"><span>${songName}</span><small>${artistName}</small></div>`;
        }
    }

    document.getElementById('liked-count-badge').innerText = `${likedCounter} Tracks`;
    document.getElementById('library-count-badge').innerText = `${libraryCounter} Tracks`;

    if (likedCounter === 0) likedContainer.innerHTML = `<p style="color:#555; font-size:13px;">No liked records.</p>`;
    if (libraryCounter === 0) libraryContainer.innerHTML = `<p style="color:#555; font-size:13px;">No records saved.</p>`;
}

// 8. FOOLPROOF SEAMLESS DOWNLOAD HANDLER
function handleDirectDownload() {
    const player = document.getElementById('main-audio-player');
    if (!player.src || player.src === "" || player.src.includes(window.location.host)) {
        alert("Please load and play a track before initializing download pipelines.");
        return;
    }
    
    const temporaryLink = document.createElement('a');
    temporaryLink.href = player.src;
    temporaryLink.download = currentlyPlayingTrack ? `${currentlyPlayingTrack}.mp3` : 'track-stream.mp3';
    document.body.appendChild(temporaryLink);
    temporaryLink.click();
    document.body.removeChild(temporaryLink);
}

// 9. SUPERFAN PROTOTYPE VISUAL INTERACTION HANDLERS
function triggerSuperfanModal() { document.getElementById('superfan-modal').classList.remove('hidden'); }
function closeSuperfanModal() { document.getElementById('superfan-modal').classList.add('hidden'); }

function simulateTip(tierValue) {
    const statusText = document.getElementById('simulation-status-text');
    statusText.innerText = `Simulating Gateway Handshake... Tip tier ${tierValue} mapped successfully to ${currentArtistStr || 'Artist'}.`;
    setTimeout(() => { statusText.innerText = `Success! Transaction simulated for current development version.`; }, 1800);
}

window.onload = function() {
    renderCustomCollectionsData();
};