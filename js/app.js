import { Store } from './store.js';
import { Scanner } from './scanner.js';
import { Player } from './player.js';
import { UI } from './ui.js';

document.addEventListener('DOMContentLoaded', () => {
    const player = new Player();

    // --- Event Listeners ---

    // 1. File Scanning
    const folderInput = document.getElementById('folder-input');
    const fileInput = document.getElementById('file-input');

    // Scan Tab Button (in header)
    const scanTabBtn = document.getElementById('scan-tab-btn');
    if (scanTabBtn) {
        scanTabBtn.addEventListener('click', () => {
            // Switch tabs visual
            document.querySelectorAll('.tab-pill').forEach(t => t.classList.remove('active'));
            scanTabBtn.classList.add('active');
            // Show empty state or file picker
            folderInput.click();
        });
    }

    // Handler for both inputs
    const handleFiles = async (files) => {
        if (files.length > 0) {
            try {
                const tracks = await Scanner.scanFiles(files);
                if (tracks.length > 0) {
                    Store.setTracks(tracks);
                    UI.showLibrary();
                    UI.renderTrackList(tracks, -1);
                } else {
                    alert('No supported audio files found. Please try selecting MP3, WAV, or OGG files.');
                }
            } catch (error) {
                console.error("Scanning error:", error);
                alert('Error scanning files. See console for details.');
            }
        }
    };

    if (folderInput) folderInput.addEventListener('change', (e) => handleFiles(e.target.files));
    if (fileInput) fileInput.addEventListener('change', (e) => handleFiles(e.target.files));

    // 2. Track Selection
    document.getElementById('track-list').addEventListener('click', (e) => {
        const item = e.target.closest('.track-item');
        if (item) {
            const index = parseInt(item.dataset.index);
            player.playTrack(index);
        }
    });

    // 3. Player Controls
    document.getElementById('mini-play-btn').addEventListener('click', (e) => {
        e.stopPropagation(); // Prevent opening full player
        player.togglePlay();
    });

    const miniNext = document.getElementById('mini-next-btn');
    if (miniNext) {
        miniNext.addEventListener('click', (e) => {
            e.stopPropagation();
            player.next();
        });
    }

    document.getElementById('play-btn').addEventListener('click', () => player.togglePlay());
    document.getElementById('prev-btn').addEventListener('click', () => player.prev());
    document.getElementById('next-btn').addEventListener('click', () => player.next());

    // Shuffle FAB
    const shuffleFab = document.getElementById('shuffle-fab');
    if (shuffleFab) {
        shuffleFab.addEventListener('click', () => {
            // Simple shuffle implementation: pick random track
            const tracks = Store.getTracks();
            if (tracks.length > 0) {
                const randomIdx = Math.floor(Math.random() * tracks.length);
                player.playTrack(randomIdx);
            }
        });
    }

    // 4. Seek Bar
    const seekSlider = document.getElementById('seek-slider');
    seekSlider.addEventListener('input', (e) => {
        const percent = e.target.value;
        const time = (percent / 100) * player.audio.duration;
        player.seek(time);
    });

    // 5. Full Player Toggle
    document.getElementById('mini-player').addEventListener('click', () => {
        UI.toggleFullPlayer(true);
    });

    document.getElementById('close-player-btn').addEventListener('click', () => {
        UI.toggleFullPlayer(false);
    });

    // --- Player Callbacks ---
    player.onTrackChange = (track) => {
        UI.updatePlayer(track, true);
        UI.renderTrackList(Store.getTracks(), Store.state.currentIndex);
    };

    player.onStateChange = (isPlaying) => {
        UI.updatePlayer(Store.getCurrentTrack(), isPlaying);
    };

    player.onTimeUpdate = (current, total) => {
        UI.updateProgress(current, total);
    };

    player.onEnded = () => {
        player.next();
    };
});
