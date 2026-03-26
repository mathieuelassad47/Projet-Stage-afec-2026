document.addEventListener('DOMContentLoaded', () => {
    const audio = document.getElementById('main-audio-element');
    const playBtn = document.getElementById('play-pause-btn');
    const volume = document.getElementById('volume-slider');
    const onAir = document.getElementById('live-toggle');
    
    const trackArtistDisplay = document.querySelector('.track-artist');
    const trackTitleDisplay = document.querySelector('.track-title');

    // --- PLAYLIST DE 20 TITRES ---
    const playlist = [
        { artist: "Street Radio", title: "Live Mix - Bassline Sessions", file: "assets/musique/piste1.mp3" },
        { artist: "DJ Neo", title: "Midnight City Beats", file: "assets/musique/piste2.mp3" },
        { artist: "Lofi Girl", title: "Street Morning Chill", file: "assets/musique/piste3.mp3" },
        { artist: "Urban Flow", title: "Rap Underground 2026", file: "assets/musique/piste4.mp3" },
        { artist: "Techno King", title: "Industrial Vibes", file: "assets/musique/piste5.mp3" },
        { artist: "Smooth Soul", title: "Old School Grooves", file: "assets/musique/piste6.mp3" },
        { artist: "Bass Hunter", title: "Dubstep Invasion", file: "assets/musique/piste7.mp3" },
        { artist: "Night Rider", title: "Synthwave Drive", file: "assets/musique/piste8.mp3" },
        { artist: "Street Poet", title: "Lyrics & Concrete", file: "assets/musique/piste9.mp3" },
        { artist: "Ghetto Blaster", title: "Boom Bap Classics", file: "assets/musique/piste10.mp3" },
        { artist: "Neon Dreams", title: "Cyberpunk Melodies", file: "assets/musique/piste11.mp3" },
        { artist: "Vinyl Scratch", title: "Scratch Master Mix", file: "assets/musique/piste12.mp3" },
        { artist: "Deep House HQ", title: "Ocean Breeze", file: "assets/musique/piste13.mp3" },
        { artist: "The Hustler", title: "Money & Fame", file: "assets/musique/piste14.mp3" },
        { artist: "Radio Active", title: "Nuclear Sound", file: "assets/musique/piste15.mp3" },
        { artist: "Chill Hop", title: "Rainy Day Study", file: "assets/musique/piste16.mp3" },
        { artist: "Electro Shock", title: "Voltage High", file: "assets/musique/piste17.mp3" },
        { artist: "Golden Era", title: "Classic Hip-Hop 90s", file: "assets/musique/piste18.mp3" },
        { artist: "Future Bass", title: "Digital Love", file: "assets/musique/piste19.mp3" },
        { artist: "SRL Exclusive", title: "Stage AFEC 2026 Anthem", file: "assets/musique/piste20.mp3" }
    ];

    let currentTrackIndex = 0;

    // Fonction pour charger et afficher le morceau
    function loadTrack(index) {
        if (trackArtistDisplay && trackTitleDisplay) {
            trackArtistDisplay.textContent = playlist[index].artist;
            trackTitleDisplay.textContent = playlist[index].title;
        }
        audio.src = playlist[index].file;
        audio.load(); 
    }

    // Initialisation au chargement
    loadTrack(currentTrackIndex);

    // --- LOGIQUE PLAY / PAUSE ---
    playBtn.addEventListener('click', () => {
        if (audio.paused) {
            audio.play().catch(e => console.log("Interaction nécessaire pour lancer l'audio"));
            playBtn.textContent = 'PAUSE';
            playBtn.style.background = '#00f2ff'; 
            if (onAir) onAir.checked = true;
        } else {
            audio.pause();
            playBtn.textContent = 'PLAY';
            playBtn.style.background = '#ff0000';
            if (onAir) onAir.checked = false;
        }
    });

    // --- LECTURE CONTINUE (COMMUTATION AUTOMATIQUE) ---
    audio.addEventListener('ended', () => {
        currentTrackIndex = (currentTrackIndex + 1) % playlist.length;
        loadTrack(currentTrackIndex);
        audio.play(); 
    });

    // --- CONTRÔLE DU VOLUME ---
    if (volume) {
        volume.addEventListener('input', (e) => {
            audio.volume = e.target.value / 100;
        });
    }

    // --- BOUTON SUIVANT (NEXT) ---
    const nextBtn = document.getElementById('next-btn');
    if (nextBtn) {
        nextBtn.addEventListener('click', () => {
            currentTrackIndex = (currentTrackIndex + 1) % playlist.length;
            const isPlaying = !audio.paused;
            loadTrack(currentTrackIndex);
            if (isPlaying) audio.play();
        });
    }

    // --- BOUTON PRÉCÉDENT (PREV) ---
    const prevBtn = document.getElementById('prev-btn');
    if (prevBtn) {
        prevBtn.addEventListener('click', () => {
            currentTrackIndex = (currentTrackIndex - 1 + playlist.length) % playlist.length;
            const isPlaying = !audio.paused;
            loadTrack(currentTrackIndex);
            if (isPlaying) audio.play();
        });
    }
});