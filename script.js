
const tg = window.Telegram.WebApp;

tg.ready();
tg.expand();

const params = new URLSearchParams(window.location.search);

const title = params.get("title");
const description = params.get("description");

// Временное тестовое видео от Blender Foundation
const testVideoUrl =
   "https://download.blender.org/peach/bigbuckbunny_movies/big_buck_bunny_480p_h264.mov";

const videoUrl = params.get("video") || testVideoUrl;

const titleElement = document.getElementById("movie-title");
const descriptionElement = document.getElementById("movie-description");
const player = document.getElementById("player");
const status = document.getElementById("status");

if (title) {
    titleElement.textContent = title;
} else {
    titleElement.textContent = "Big Buck Bunny — тест";
}

if (description) {
    descriptionElement.textContent = description;
} else {
    descriptionElement.textContent = "Проверка воспроизведения видео";
}

const video = document.createElement("video");

video.src = videoUrl;
video.controls = true;
video.playsInline = true;
video.preload = "metadata";

player.innerHTML = "";
player.appendChild(video);

status.textContent = "Тестовое видео загружается...";

video.addEventListener("canplay", () => {
    status.textContent = "Видео готово к просмотру";
});

video.addEventListener("error", () => {
    status.textContent =
        "Не удалось загрузить видео. Проверь ссылку или попробуй позже.";
});

document.getElementById("back-button").addEventListener("click", () => {
    tg.close();
});
