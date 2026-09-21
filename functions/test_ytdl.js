const ytdl = require('@distube/ytdl-core');

async function test() {
    try {
        const info = await ytdl.getInfo('dQw4w9WgXcQ'); // Rick Astley
        const format = ytdl.chooseFormat(info.formats, { quality: 'highestaudio' });
        console.log("Success! Audio URL:", format.url.substring(0, 50) + "...");
    } catch (e) {
        console.error("Error:", e.message);
    }
}
test();
