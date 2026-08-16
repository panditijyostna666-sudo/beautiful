const music = new Audio("love-song.mp3");

music.loop = true;
music.volume = 0.6;

if (localStorage.getItem("musicPlaying") === "true") {
    music.play().catch(() => {});
}