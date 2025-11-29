/**
 * Scanner Module
 * Handles file input and metadata parsing (basic).
 */
export const Scanner = {
    /**
     * Scans a FileList for audio files.
     * @param {FileList} fileList 
     * @returns {Promise<Array>} Array of track objects
     */
    async scanFiles(fileList) {
        const audioExtensions = ['.mp3', '.wav', '.ogg', '.m4a', '.flac', '.aac'];

        const audioFiles = Array.from(fileList).filter(file => {
            const name = file.name.toLowerCase();
            return file.type.startsWith('audio/') ||
                audioExtensions.some(ext => name.endsWith(ext));
        });

        console.log(`Found ${audioFiles.length} audio files out of ${fileList.length} total files.`);

        return audioFiles.map((file, index) => {
            // Basic metadata extraction from filename
            // Format assumption: Artist - Title.mp3 or just Title.mp3
            const nameParts = file.name.replace(/\.[^/.]+$/, "").split(' - ');
            let artist = 'Unknown Artist';
            let title = nameParts[0];

            if (nameParts.length > 1) {
                artist = nameParts[0];
                title = nameParts.slice(1).join(' - ');
            }

            // Create a blob URL for the file
            const url = URL.createObjectURL(file);

            return {
                id: index,
                file: file,
                url: url,
                title: title,
                artist: artist,
                album: 'Unknown Album',
                duration: 0 // Will be updated on load
            };
        });
    }
};
