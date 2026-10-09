const functions = require('firebase-functions/v2');
const youtubedl = require('youtube-dl-exec');

exports.extractAudioUrl = functions.https.onCall(async (request) => {
    const videoId = request.data?.videoId;
    if (!videoId || typeof videoId !== 'string' || !/^[a-zA-Z0-9_-]{11}$/.test(videoId)) {
        throw new functions.https.HttpsError('invalid-argument', 'The function must be called with a valid 11-character YouTube videoId');
    }

    try {
        const url = `https://www.youtube.com/watch?v=${videoId}`;
        // Ask yt-dlp to output JSON and give us the best audio format
        const output = await youtubedl(url, {
            dumpJson: true,
            noCheckCertificates: true,
            noWarnings: true,
            preferFreeFormats: true,
            format: 'bestaudio/best',
            // Need to specify an executable path or it downloads it.
            // But firebase functions runs it fine if we just let it download
        });
        
        return {
            url: output.url,
            mimeType: output.acodec // e.g., 'opus' or 'mp4a.40.2'
        };
    } catch (error) {
        console.error("Error extracting audio:", error);
        throw new functions.https.HttpsError('internal', 'Failed to extract audio url');
    }
});
