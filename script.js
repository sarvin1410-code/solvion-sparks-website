
document.addEventListener("DOMContentLoaded", function () {

    const heroVideos = document.querySelectorAll("#home .hero-video");

    if (heroVideos.length < 2) return;

    let currentVideo = 0;

    heroVideos.forEach((video, index) => {
        video.style.opacity = index === 0 ? "1" : "0";
        video.style.transition = "opacity 1.5s ease-in-out";
    });

    heroVideos[0].play().catch(error => {
        console.log("Video playback:", error);
    });

    function switchHeroVideo() {

        const previousVideo = heroVideos[currentVideo];

        currentVideo = (currentVideo + 1) % heroVideos.length;

        const nextVideo = heroVideos[currentVideo];

        nextVideo.currentTime = 0;

        nextVideo.play().then(() => {

            nextVideo.style.opacity = "1";
            previousVideo.style.opacity = "0";

            setTimeout(() => {
                previousVideo.pause();
            }, 1500);

        }).catch(error => {
            console.log("Video switching:", error);
        });
    }

    heroVideos.forEach(video => {
        video.addEventListener("ended", switchHeroVideo);
    });

});
