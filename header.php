<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>StreetRadioLive.org | Web Radio immersive </title>
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;700;900&display=swap" rel="stylesheet">
    
    <link rel="stylesheet" href="styles.css">
</head>
<body>

    <header class="main-header">
        <nav class="navbar">
            <div class="logo">
                STREET<span>RADIO</span>LIVE<span class="dot">.org</span>
            </div>
            
            <ul class="nav-links">
                <li class="dropdown">
                    <a href="index.php" class="active">Direct ▾</a>
                    <ul class="dropdown-menu">
                        <li><a href="index.php">Écouter le Live</a></li>
                        <li><a href="grille-programmes.php">Grille Antenne</a></li>
                    </ul>
                </li>

                <li class="dropdown">
                    <a href="#">Replay ▾</a>
                    <ul class="dropdown-menu">
                        <li><a href="replay-matin.php">Street Morning</a></li>
                        <li><a href="replay-mix.php">Mix DJ Sets</a></li>
                        <li><a href="podcasts.php">Tous les Podcasts</a></li>
                    </ul>
                </li>

                <li class="dropdown">
                    <a href="#">Événements ▾</a>
                    <ul class="dropdown-menu">
                        <li><a href="agenda.php">Agenda Street</a></li>
                        <li><a href="photos.php">Galerie Photos</a></li>
                        <li><a href="partenariats.php">Devenir Partenaire</a></li>
                    </ul>
                </li>

                <li><a href="titres.php">Titres diffusés</a></li>
                <li><a href="apropos.php">À propos !</a></li>
            </ul>

            <a href="agenda.php" class="cta-button"> Agenda </a>
        </nav>
    </header>

    <section class="live-banner superposed" id="direct">
        <div class="banner-dark-overlay"></div>
        
        <img src="fond_web_radio.png" alt="Studio StreetRadioLive Superposé" class="banner-bg-image">

        <div class="banner-content">
            <div class="onair-wrapper">
                <input type="checkbox" id="live-toggle" hidden>
                <label for="live-toggle" class="onair-sign">
                    <span class="dot-indicator"></span>
                    ON AIR
                </label>
            </div>
        
            <h1 class="banner-title glow-title">Studio <span>Street</span>RadioLive</h1> 
            <p class="banner-subtitle"> Emission en DIRECT !</p>
            <p class="banner-subsubtitle">SON STREET EN CONTINUE </p>
        </div>
    </section>

    <div class="program-marquee">
        <div class="marquee-content">
            8h-12h : Street Morning 
            | 12h-14h : Street Lunch Vibes 
            | 14h-18h : Street Afternoon Groove 
            | 18h-22h : Street Evening Sessions
            |20h 00-2h : StreetLibreLive 
            | 22h-00h : Street Night Beats
        </div>
    </div>

    <main class="main-content">
        </main>

    <footer class="main-footer">
        <p>&copy; 2026 StreetRadioLive.org - Projet Stage Afec 2026 </p>
    </footer>

    <div class="audio-player-bar">
        <div class="progress-container">
            <div class="progress-bar" id="audio-progress"></div>
        </div>
        
        <div class="player-controls">
            <div class="main-player-row">
                <div class="now-playing">
                    <div class="album-art">
                        <img src="fond_web_radio.png" id="current-cover" alt="Cover">
                        
                    </div>
                    <div class="track-meta">
                        <span class="track-artist">STREET RADIO</span>
                        <span class="track-title">Live Mix - Bassline Sessions</span>
                    </div>
                </div>

                <div class="main-buttons">
                    <button id="prev-btn" class="ctrl-btn">⏮</button>
                    <button id="play-pause-btn" class="play-main">PLAY</button>
                    <button id="next-btn" class="ctrl-btn">⏭</button>
                </div>
                
                <div style="width: 200px;" class="desktop-only-spacer"></div> 
            </div>

            <div class="volume-box">
                <span class="volume-icon">🔊</span>
                <input type="range" id="volume-slider" min="0" max="100" value="80">
            </div>
        </div>
        
        <audio id="main-audio-element" src="assets/audio/live-stream.mp3"></audio>
    </div>

    <script src="script.js" defer></script>
</body>
</html>