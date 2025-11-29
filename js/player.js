/**
 * Player Module
 * Handles audio playback.
 */
import { Store } from './store.js';

export class Player {
    constructor() {
        this.audio = new Audio();
        this.audio.preload = 'metadata';

        // Event Hooks
        this.onTimeUpdate = null;
        this.onTrackChange = null;
        this.onStateChange = null;
        this.onEnded = null;

        this._initListeners();
    }

    _initListeners() {
        this.audio.addEventListener('timeupdate', () => {
            if (this.onTimeUpdate) {
                this.onTimeUpdate(this.audio.currentTime, this.audio.duration);
            }
        });

        this.audio.addEventListener('ended', () => {
            if (this.onEnded) this.onEnded();
        });

        this.audio.addEventListener('play', () => {
            Store.state.isPlaying = true;
            if (this.onStateChange) this.onStateChange(true);
        });

        this.audio.addEventListener('pause', () => {
            Store.state.isPlaying = false;
            if (this.onStateChange) this.onStateChange(false);
        });

        // Handle errors
        this.audio.addEventListener('error', (e) => {
            console.error("Audio Error:", e);
            // Auto skip on error
            if (this.onEnded) this.onEnded();
        });
    }

    playTrack(index) {
        const playlist = Store.state.playlist;
        if (index >= 0 && index < playlist.length) {
            Store.state.currentIndex = index;
            const track = playlist[index];

            this.audio.src = track.url;
            this.audio.play().catch(e => console.warn("Play failed:", e));

            if (this.onTrackChange) this.onTrackChange(track);
        }
    }

    togglePlay() {
        if (!this.audio.src) {
            if (Store.state.playlist.length > 0) {
                this.playTrack(0);
            }
            return;
        }

        if (this.audio.paused) {
            this.audio.play();
        } else {
            this.audio.pause();
        }
    }

    next() {
        let nextIndex = Store.state.currentIndex + 1;
        if (nextIndex >= Store.state.playlist.length) {
            nextIndex = 0; // Loop
        }
        this.playTrack(nextIndex);
    }

    prev() {
        let prevIndex = Store.state.currentIndex - 1;
        if (prevIndex < 0) {
            prevIndex = Store.state.playlist.length - 1;
        }
        this.playTrack(prevIndex);
    }

    seek(time) {
        if (isFinite(time)) {
            this.audio.currentTime = time;
        }
    }
}
