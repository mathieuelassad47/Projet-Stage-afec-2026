<?php
// 1. On branche la connexion à la base de données
require_once('db.php');

// 2. On pioche un morceau au hasard pour le chargement initial
$query = $db->query("SELECT * FROM playlist_radio ORDER BY RAND() LIMIT 1");
$musique = $query->fetch(PDO::FETCH_ASSOC);
?>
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
                <li><a href="#direct" class="active"> Direct </a></li>
                <li><a href="#Podcast"> Replay </a></li>
                <li><a href="#Programmes"> Programmes </a></li>
                <li><a href="#A propos"> A propos ! </a></li>
            </ul>

            <a href="#" class="cta-button"> Evenements </a>
        </nav>
    </header>

    <section class="live-banner superposed" id="direct">
        <div class="banner-dark-overlay"></div>
        
        <img src="fond_web_radio.jpg" alt="Studio StreetRadioLive Superposé" class="banner-bg-image">

        <div class="banner-content">
            <div class="onair-wrapper">
                <input type="checkbox" id="live-toggle" hidden checked> <label for="live-toggle" class="onair-sign">
                    <span class="dot-indicator"></span>
                    ON AIR
                </label>
            </div>
            
            <h1 class="banner-title glow-title">
                <span id="artiste-name"><?php echo htmlspecialchars($musique['artiste']); ?></span> 
                <small style="font-size: 0.5em; vertical-align: middle;">-</small> 
                <span id="titre-name"><?php echo htmlspecialchars($musique['titre']); ?></span>
            </h1> 

            <p class="banner-subtitle">Émission en DIRECT !</p>
            <p class="banner-subsubtitle">VOTRE DOSE DE SON STREET EN DIRECT</p>

            <audio id="radioPlayer" controls autoplay style="margin-top: 20px; filter: invert(100%); opacity: 0.8;">
                <source src="audio/<?php echo $musique['fichier_audio']; ?>" type="audio/mpeg">
                Votre navigateur ne supporte pas le lecteur audio.
            </audio>
        </div>
    </section>

    <div class="program-marquee">
        <div class="marquee-content">
            8h-12h : Street Morning | 12h-14h : Street Lunch Vibes | 14h-18h : Street Afternoon Groove | 18h-22h : Street Evening Sessions | 22h-2h : Street Night Beats • 
        </div>
    </div>

    <main class="main-content">
        </main>

    <footer class="main-footer" style="text-align: center; padding: 20px;">
        <p>&copy; 2026 StreetRadioLive.org - projet Stage Afec 2026 </p>
    </footer>

    <div class="audio-player-bar">
        <div class="progress-container" style="height: 5px; background: #222;">
            <div class="progress-bar" id="audio-progress" style="height: 100%; background: var(--pioneer-red); width: 0%;"></div>
        </div>
        <div class="player-controls" style="text-align: center; padding: 10px;">
             <button class="play-main" onclick="location.reload()">CHANGER DE SON (ALÉATOIRE)</button>
        </div>
    </div>

    <script>
        // Petit script pour faire bouger la barre de progression en bas
        const audio = document.getElementById('radioPlayer');
        const progress = document.getElementById('audio-progress');

        audio.ontimeupdate = function() {
            const percentage = (audio.currentTime / audio.duration) * 100;
            progress.style.width = percentage + '%';
        };

        // Enchaînement automatique quand le morceau finit
        audio.onended = function() {
            location.reload(); // Recharge la page pour piocher un nouveau son en PHP
        };
    </script>
</body>
</html>