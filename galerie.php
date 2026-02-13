<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Galerie de EMBELO | Souvenirs et Moments Précieux</title>
    <meta name="description" content="Galerie photo de EMBELO : souvenirs, moments familiaux et cérémonies selon les traditions Bassaa">
    <meta name="keywords" content="galerie, photos, souvenirs, EMBELO, famille, traditions, Bassaa">
    <meta name="author" content="Famille EMBELO">
    <link rel="stylesheet" href="style.css">
    <link rel="stylesheet" href="galerie.css">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
    <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@300;400;500;600;700&family=Montserrat:wght@300;400;500&display=swap" rel="stylesheet">
    <link rel="icon" type="image/x-icon" href="assets/images/favicon.ico">
</head>
<body>
    <!-- Navigation -->
    <nav class="navbar">
        <div class="nav-container">
            <div class="nav-logo">
                <span class="logo-text">Mémoire Éternelle</span>
            </div>
            <ul class="nav-menu">
                <li><a href="index.php" class="nav-link">Accueil</a></li>
                <li><a href="biographie.php" class="nav-link">Biographie</a></li>
                <li><a href="ceremonie.php" class="nav-link">Cérémonie</a></li>
                <li><a href="galerie.php" class="nav-link active">Galerie</a></li>
                <li><a href="condoleances.php" class="nav-link">Condoléances</a></li>
                <li><a href="famille.php" class="nav-link">Famille</a></li>
            </ul>
            <div class="hamburger">
                <span class="bar"></span>
                <span class="bar"></span>
                <span class="bar"></span>
            </div>
        </div>
    </nav>

    <!-- Héro Section Galerie avec image claire -->
    <section class="galerie-hero">
        <div class="hero-image" style="background-image: url('assets/images/photos/jeunesse/image1.jpeg');"></div>
        <div class="hero-overlay-light"></div>
        <div class="galerie-hero-content">
            <h1 class="galerie-hero-title">Mémoire Visuelle</h1>
            <p class="galerie-hero-subtitle">Un voyage à travers les moments précieux de la vie de EMBOLO</p>
        </div>
    </section>

    <!-- Section Galerie avec filtres en ligne et carrousel -->
    <section class="galerie-principale">
        <div class="section-container">
            <!-- Filtres simples en ligne -->
            <div class="galerie-filtres-mini">
                <button class="filtre-mini active" data-filter="all">
                    Toutes
                </button>
                <button class="filtre-mini" data-filter="jeunesse">
                    Jeunesse
                </button>
                <button class="filtre-mini" data-filter="famille">
                    Famille
                </button>
                <button class="filtre-mini" data-filter="traditions">
                    Traditions
                </button>
                <button class="filtre-mini" data-filter="moments">
                    Moments
                </button>
            </div>

            <!-- Carrousel principal -->
            <div class="galerie-carrousel-container">
                <div class="carrousel-nav prev-btn">
                    <i class="fas fa-chevron-left"></i>
                </div>
                
                <div class="galerie-carrousel">
                    <!-- Jeunesse (image1 à image9) -->
                    <?php for($i = 1; $i <= 9; $i++): ?>
                    <div class="carrousel-item" data-category="jeunesse">
                        <div class="carrousel-image">
                            <img src="assets/images/photos/jeunesse/image<?php echo $i; ?>.jpeg" 
                                 alt="EMBOLO dans sa jeunesse">
                        </div>
                        <div class="carrousel-info">
                            <p>Jeunesse à Edea</p>
                            <small>Années <?php echo 70 + $i; ?></small>
                        </div>
                    </div>
                    <?php endfor; ?>

                    <!-- Traditions -->
                    <div class="carrousel-item" data-category="traditions">
                        <div class="carrousel-image">
                            <img src="assets/images/photos/jeunesse/ngondo.jpg" alt="Célébration du Ngondo">
                        </div>
                        <div class="carrousel-info">
                            <p>Festival du Ngondo</p>
                            <small>2023</small>
                        </div>
                    </div>

                    <div class="carrousel-item" data-category="traditions">
                        <div class="carrousel-image">
                            <img src="assets/images/photos/jeunesse/mariage.jpg" alt="Mariage traditionnel">
                        </div>
                        <div class="carrousel-info">
                            <p>Cérémonie de Mariage</p>
                            <small>1991</small>
                        </div>
                    </div>

                    <!-- Famille -->
                    <div class="carrousel-item" data-category="famille">
                        <div class="carrousel-image">
                            <img src="assets/images/photos/jeunesse/image1.jpeg" alt="EMBELO avec sa famille">
                        </div>
                        <div class="carrousel-info">
                            <p>Réunion Familiale</p>
                            <small>1995</small>
                        </div>
                    </div>

                    <div class="carrousel-item" data-category="famille">
                        <div class="carrousel-image">
                            <img src="assets/images/photos/jeunesse/image2.jpeg" alt="Famille élargie">
                        </div>
                        <div class="carrousel-info">
                            <p>Famille Élargie</p>
                            <small>2000</small>
                        </div>
                    </div>

                    <!-- Moments -->
                    <div class="carrousel-item" data-category="moments">
                        <div class="carrousel-image">
                            <img src="assets/images/photos/jeunesse/image3.jpeg" alt="Moment de joie">
                        </div>
                        <div class="carrousel-info">
                            <p>Moment de Bonheur</p>
                            <small>2018</small>
                        </div>
                    </div>

                    <div class="carrousel-item" data-category="moments">
                        <div class="carrousel-image">
                            <img src="assets/images/photos/jeunesse/image4.jpeg" alt="Moment important">
                        </div>
                        <div class="carrousel-info">
                            <p>Cérémonie Spéciale</p>
                            <small>2022</small>
                        </div>
                    </div>
                </div>
                
                <div class="carrousel-nav next-btn">
                    <i class="fas fa-chevron-right"></i>
                </div>
            </div>

            <!-- Contrôles du carrousel -->
            <div class="carrousel-controls">
                <div class="carrousel-dots"></div>
                <div class="carrousel-counter">
                    <span class="current-slide">1</span> / <span class="total-slides">12</span>
                </div>
            </div>
        </div>
    </section>

    <!-- Section Partage avec Upload -->
    <section class="galerie-partage">
        <div class="section-container">
            <div class="partage-content">
                <div class="partage-text">
                    <h2>Partagez vos souvenirs</h2>
                    <p>Vous avez des photos ou vidéos de EMBELO ?</p>
                    <p>Partagez-les avec nous pour enrichir cette galerie.</p>
                    
                    <div class="upload-container">
                        <!-- Zone de drag & drop -->
                        <div class="upload-area" id="uploadArea">
                            <div class="upload-icon">
                                <i class="fas fa-cloud-upload-alt"></i>
                            </div>
                            <div class="upload-text">
                                <p class="upload-title">Glissez-déposez vos fichiers ici</p>
                                <p class="upload-subtitle">ou <span class="browse-link">parcourez vos fichiers</span></p>
                                <p class="upload-info">Formats acceptés : JPG, PNG, MP4, MOV</p>
                                <p class="upload-info">Taille max : 50MB</p>
                            </div>
                            <input type="file" id="fileInput" accept=".jpg,.jpeg,.png,.mp4,.mov,.avi" multiple>
                        </div>
                        
                        <!-- Aperçu des fichiers -->
                        <div class="file-preview-container" id="filePreview">
                            <!-- Les aperçus seront générés ici par JavaScript -->
                        </div>
                        
                        <!-- Options de partage -->
                        <div class="share-options">
                            <a href="https://wa.me/237683447200" class="share-btn whatsapp-btn" id="whatsappShare" target="_blank">
                                <i class="fab fa-whatsapp"></i>
                                Envoyer via WhatsApp
                            </a>
                            <div class="phone-info">
                                <i class="fas fa-phone"></i>
                                <span>+237 683 44 72 00</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>

    <!-- Lightbox -->
    <div class="lightbox-modal" id="lightboxModal">
        <div class="lightbox-content">
            <button class="lightbox-close">
                <i class="fas fa-times"></i>
            </button>
            <div class="lightbox-image-container">
                <img id="lightboxImage" src="" alt="">
            </div>
        </div>
    </div>

    <!-- Footer -->
    <footer class="site-footer">
        <div class="footer-container">
            <div class="footer-content">
                <div class="footer-logo">
                    <h3>Mémoire Éternelle</h3>
                    <p>En hommage à EMBELO</p>
                    <p>1969 - 2026</p>
                </div>
                
                <div class="footer-navigation">
                    <h4>Navigation</h4>
                    <ul>
                        <li><a href="index.php">Accueil</a></li>
                        <li><a href="biographie.php">Biographie</a></li>
                        <li><a href="ceremonie.php">Cérémonie</a></li>
                        <li><a href="galerie.php">Galerie</a></li>
                        <li><a href="condoleances.php">Condoléances</a></li>
                        <li><a href="famille.php">Famille</a></li>
                    </ul>
                </div>
                
                <div class="footer-tradition">
                    <h4>Tradition Bassaa</h4>
                    <p>Ce site honore les traditions et valeurs bassaa qui ont guidé la vie de EMBELO.</p>
                    <div class="traditional-symbols">
                        <span class="symbol">𓃒</span>
                        <span class="symbol">𓃔</span>
                        <span class="symbol">𓃗</span>
                    </div>
                </div>
            </div>
            
            <div class="footer-bottom">
                <p>&copy; 2026 Hommage à EMBELO. Tous droits réservés.</p>
                <p>Site créé avec amour et respect par la famille.</p>
            </div>
        </div>
    </footer>

    <!-- Scripts -->
    <script src="script.js"></script>
    <script src="galerie.js"></script>
</body>
</html>