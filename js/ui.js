/**
 * UI Module
 * Handles DOM updates.
 */
export const UI = {
    elements: {
        emptyState: document.getElementById('empty-state'),
        trackList: document.getElementById('track-list'),
        miniPlayer: document.getElementById('mini-player'),
        fullPlayer: document.getElementById('full-player'),

        // Mini Player
        miniTitle: document.getElementById('mini-title'),
        miniArtist: document.getElementById('mini-artist'),
        miniPlayBtn: document.getElementById('mini-play-btn'),
        miniProgress: document.getElementById('mini-progress'),
        miniArt: document.getElementById('mini-art'),

        // Full Player
        fullTitle: document.getElementById('full-title'),
        fullArtist: document.getElementById('full-artist'),
        playBtn: document.getElementById('play-btn'),
        seekSlider: document.getElementById('seek-slider'),
        currentTime: document.getElementById('current-time'),
        duration: document.getElementById('duration'),
        fullArt: document.getElementById('full-art')
    },

    showLibrary() {
        if (this.elements.emptyState) this.elements.emptyState.classList.add('hidden');
        if (this.elements.trackList) this.elements.trackList.classList.remove('hidden');
        if (this.elements.miniPlayer) this.elements.miniPlayer.classList.remove('hidden');
    },

    renderTrackList(tracks, activeIndex) {
        if (!this.elements.trackList) return;

        this.elements.trackList.innerHTML = tracks.map((track, index) => `
            <div class="track-item ${index === activeIndex ? 'active' : ''}" data-index="${index}">
                <div class="track-item__art">
                    ${track.art ? `<img src="${track.art}">` : '<span>🎵</span>'}
                </div>
                <div class="track-item__info">
                    <div class="track-item__title" style="${index === activeIndex ? 'color: var(--primary)' : ''}">${track.title}</div>
                    <div class="track-item__artist">${track.artist}</div>
                </div>
                <button class="btn-icon">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <circle cx="12" cy="12" r="1"/>
                        <circle cx="19" cy="12" r="1"/>
                        <circle cx="5" cy="12" r="1"/>
                    </svg>
                </button>
            </div>
        `).join('');
    },

    updatePlayer(track, isPlaying) {
        if (!track) return;

        // Text
        if (this.elements.miniTitle) this.elements.miniTitle.textContent = track.title;
        if (this.elements.miniArtist) this.elements.miniArtist.textContent = track.artist;
        if (this.elements.fullTitle) this.elements.fullTitle.textContent = track.title;
        if (this.elements.fullArtist) this.elements.fullArtist.textContent = track.artist;

        // Icons
        const playIcon = isPlaying ?
            '<svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/></svg>' :
            '<svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><polygon points="5 3 19 12 5 21 5 3"/></svg>';

        const playIconLg = isPlaying ?
            '<svg width="40" height="40" viewBox="0 0 24 24" fill="white"><rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/></svg>' :
            '<svg width="40" height="40" viewBox="0 0 24 24" fill="white"><polygon points="5 3 19 12 5 21 5 3"/></svg>';

        if (this.elements.miniPlayBtn) this.elements.miniPlayBtn.innerHTML = playIcon;
        if (this.elements.playBtn) this.elements.playBtn.innerHTML = playIconLg;

        // Animation
        if (this.elements.miniArt) {
            if (isPlaying) {
                this.elements.miniArt.classList.add('playing');
            } else {
                this.elements.miniArt.classList.remove('playing');
            }
        }
    },

    updateProgress(current, total) {
        if (isNaN(total)) return;

        const percent = (current / total) * 100;
        if (this.elements.miniProgress) this.elements.miniProgress.style.width = `${percent}%`;
        if (this.elements.seekSlider) this.elements.seekSlider.value = percent;

        if (this.elements.currentTime) this.elements.currentTime.textContent = this.formatTime(current);
        if (this.elements.duration) this.elements.duration.textContent = this.formatTime(total);
    },

    formatTime(seconds) {
        const mins = Math.floor(seconds / 60);
        const secs = Math.floor(seconds % 60);
        return `${mins}:${secs.toString().padStart(2, '0')}`;
    },

    toggleFullPlayer(show) {
        if (!this.elements.fullPlayer) return;

        if (show) {
            this.elements.fullPlayer.classList.add('active');
        } else {
            this.elements.fullPlayer.classList.remove('active');
        }
    }
};
