/**
 * Store Module
 * Manages application state (tracks, current playlist, etc.)
 */
export const Store = {
    state: {
        tracks: [],
        playlist: [],
        currentIndex: -1,
        isPlaying: false,
        isShuffle: false,
        isRepeat: false
    },

    setTracks(tracks) {
        this.state.tracks = tracks;
        this.state.playlist = tracks; // Default playlist is all tracks
    },

    getTracks() {
        return this.state.tracks;
    },

    getCurrentTrack() {
        if (this.state.currentIndex >= 0 && this.state.currentIndex < this.state.playlist.length) {
            return this.state.playlist[this.state.currentIndex];
        }
        return null;
    }
};
