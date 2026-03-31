document.addEventListener('DOMContentLoaded', () => {
    const audio = document.getElementById('main-audio-element');
    const playBtn = document.getElementById('play-pause-btn');
    const prevBtn = document.getElementById('prev-btn');
    const nextBtn = document.getElementById('next-btn');
    const volumeSlider = document.getElementById('volume-slider');
    const onAirCheckbox = document.getElementById('live-toggle');
    
    const trackArtistDisplay = document.querySelector('.track-artist');
    const trackTitleDisplay = document.querySelector('.track-title');

    // Playlist corrigée (Virgules ajoutées et chemins simplifiés)
    const playlist = [
        { artist: "MJ", title: "Love Never Felt So Good", file: "assets/musique/Streetradio.org/Morceaux Radio 2026/01 Love Never Felt So Good.mp3" },
        { artist: "Flo Rida", title: "Whistle", file: "assets/musique/Streetradio.org/Morceaux Radio 2026/01-flo_rida-whistle.mp3" },
        { artist: "Jason Derulo", title: "Want To Want Me", file: "assets/musique/Streetradio.org/Morceaux Radio 2026/01-jason_derulo-want_to_want_me.mp3" },
        { artist: "Room 5", title: "Make Luv", file: "assets/musique/Streetradio.org/Morceaux Radio 2026/02 Make Luv.mp3" },
        { artist: "Colonel Reyel", title: "Toutes Les Nuits", file: "assets/musique/Streetradio.org/Morceaux Radio 2026/03 - Colonel Reyel - Toutes Les Nuits.mp3" },
        { artist: "Maitre Gims", title: "Ma beauté", file: "assets/musique/Streetradio.org/Morceaux Radio 2026/3. Maitre Gims - Ma Beaute (Pilule Violette).mp3" },
        { artist: "Iggy Azalea", title: "Fancy", file: "assets/musique/Streetradio.org/Morceaux Radio 2026/05 - Iggy Azalea Feat. Charli XCX - Fancy.mp3" },
        { artist: "Linkin Park", title: "Shadow of the Day", file: "assets/musique/Streetradio.org/Morceaux Radio 2026/05 Shadow of the Day.mp3" },
        { artist: "TONTON DAVID", title: "Sur et Certain", file: "assets/musique/Streetradio.org/Morceaux Radio 2026/08 TONTON DAVID sur et certain.mp3" }
    ];

    let currentTrackIndex = 0;

    function loadTrack(index) {
        const track = playlist[index];
        trackArtistDisplay.textContent = track.artist;
        trackTitleDisplay.textContent = track.title;
        audio.src = track.file;
        audio.load(); 
    }

    loadTrack(currentTrackIndex);

    playBtn.addEventListener('click', () => {
        if (audio.paused) {
            audio.play().catch(e => console.error("Erreur de lecture : ", e));
            updateUI(true);
        } else {
            audio.pause();
            updateUI(false);
        }
    });

    function updateUI(isPlaying) {
        if (isPlaying) {
            playBtn.innerHTML = '<i class="fas fa-pause"></i>'; // Icône Spotify
            playBtn.style.background = 'var(--neon-blue)';
            if (onAirCheckbox) onAirCheckbox.checked = true;
        } else {
            playBtn.innerHTML = '<i class="fas fa-play"></i>'; // Icône Spotify
            playBtn.style.background = 'var(--street-red)';
            if (onAirCheckbox) onAirCheckbox.checked = false;
        }
    }

    nextBtn.addEventListener('click', () => {
        currentTrackIndex = (currentTrackIndex + 1) % playlist.length;
        loadTrack(currentTrackIndex);
        audio.play();
        updateUI(true);
    });

    prevBtn.addEventListener('click', () => {
        currentTrackIndex = (currentTrackIndex - 1 + playlist.length) % playlist.length;
        loadTrack(currentTrackIndex);
        audio.play();
        updateUI(true);
    });

    audio.addEventListener('ended', () => { nextBtn.click(); });

    volumeSlider.addEventListener('input', (e) => {
        audio.volume = e.target.value / 100;
    });
});