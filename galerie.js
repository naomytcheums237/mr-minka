// Script pour la page galerie avec carrousel et upload

document.addEventListener('DOMContentLoaded', function() {
    // Éléments DOM - Carrousel
    const filtreBtns = document.querySelectorAll('.filtre-mini');
    const carrouselItems = document.querySelectorAll('.carrousel-item');
    const carrousel = document.querySelector('.galerie-carrousel');
    const prevBtn = document.querySelector('.prev-btn');
    const nextBtn = document.querySelector('.next-btn');
    const dotsContainer = document.querySelector('.carrousel-dots');
    const currentSlideSpan = document.querySelector('.current-slide');
    const totalSlidesSpan = document.querySelector('.total-slides');
    const lightboxModal = document.getElementById('lightboxModal');
    const lightboxImage = document.getElementById('lightboxImage');
    const lightboxClose = document.querySelector('.lightbox-close');
    
    // Éléments DOM - Upload
    const uploadArea = document.getElementById('uploadArea');
    const fileInput = document.getElementById('fileInput');
    const filePreview = document.getElementById('filePreview');
    const whatsappShare = document.getElementById('whatsappShare');
    const browseLink = document.querySelector('.browse-link');
    
    // Variables
    let currentFilter = 'all';
    let visibleItems = [];
    let currentIndex = 0;
    let itemWidth = 300;
    let gap = 24;
    let selectedFiles = [];
    
    // Initialiser le carrousel
    function initCarrousel() {
        updateVisibleItems();
        updateTotalSlides();
        createDots();
        updateCarrousel();
    }
    
    // Mettre à jour les items visibles
    function updateVisibleItems() {
        visibleItems = [];
        carrouselItems.forEach((item, index) => {
            if (currentFilter === 'all' || item.dataset.category === currentFilter) {
                item.classList.remove('hidden');
                visibleItems.push(index);
            } else {
                item.classList.add('hidden');
            }
        });
    }
    
    // Mettre à jour le nombre total de slides
    function updateTotalSlides() {
        totalSlidesSpan.textContent = visibleItems.length;
    }
    
    // Créer les dots
    function createDots() {
        dotsContainer.innerHTML = '';
        for (let i = 0; i < visibleItems.length; i++) {
            const dot = document.createElement('div');
            dot.classList.add('dot');
            if (i === 0) dot.classList.add('active');
            dot.addEventListener('click', () => {
                goToSlide(i);
            });
            dotsContainer.appendChild(dot);
        }
    }
    
    // Aller à un slide spécifique
    function goToSlide(index) {
        currentIndex = index;
        updateCarrousel();
    }
    
    // Mettre à jour le carrousel
    function updateCarrousel() {
        if (visibleItems.length === 0) return;
        
        // Mettre à jour l'index courant
        if (currentIndex >= visibleItems.length) {
            currentIndex = 0;
        }
        if (currentIndex < 0) {
            currentIndex = visibleItems.length - 1;
        }
        
        // Calculer la position de défilement
        const scrollPosition = currentIndex * (itemWidth + gap);
        carrousel.scrollTo({
            left: scrollPosition,
            behavior: 'smooth'
        });
        
        // Mettre à jour le compteur
        currentSlideSpan.textContent = currentIndex + 1;
        
        // Mettre à jour les dots
        updateDots();
    }
    
    // Mettre à jour les dots actifs
    function updateDots() {
        const dots = document.querySelectorAll('.dot');
        dots.forEach((dot, index) => {
            if (index === currentIndex) {
                dot.classList.add('active');
            } else {
                dot.classList.remove('active');
            }
        });
    }
    
    // Filtrer les photos
    function filterPhotos(category) {
        currentFilter = category;
        currentIndex = 0;
        updateVisibleItems();
        updateTotalSlides();
        createDots();
        updateCarrousel();
    }
    
    // Gestion des filtres
    filtreBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filtreBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            filterPhotos(btn.dataset.filter);
        });
    });
    
    // Navigation du carrousel
    prevBtn.addEventListener('click', () => {
        currentIndex--;
        updateCarrousel();
    });
    
    nextBtn.addEventListener('click', () => {
        currentIndex++;
        updateCarrousel();
    });
    
    // Ouvrir la lightbox
    function openLightbox(imgSrc) {
        lightboxImage.src = imgSrc;
        lightboxModal.style.display = 'block';
        document.body.style.overflow = 'hidden';
    }
    
    // Fermer la lightbox
    function closeLightbox() {
        lightboxModal.style.display = 'none';
        document.body.style.overflow = 'auto';
    }
    
    // Ajouter les événements pour ouvrir la lightbox
    carrouselItems.forEach(item => {
        const img = item.querySelector('img');
        item.addEventListener('click', () => {
            if (!item.classList.contains('hidden')) {
                openLightbox(img.src);
            }
        });
    });
    
    // Fermer la lightbox
    lightboxClose.addEventListener('click', closeLightbox);
    
    // Fermer la lightbox avec ESC
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            closeLightbox();
        }
    });
    
    // Fermer la lightbox en cliquant en dehors
    lightboxModal.addEventListener('click', (e) => {
        if (e.target === lightboxModal) {
            closeLightbox();
        }
    });
    
    // Gestion du menu hamburger
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    
    if (hamburger) {
        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
        });
    }
    
    // Fermer le menu en cliquant sur un lien
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });
    
    // Initialiser le carrousel
    initCarrousel();
    
    // Mettre à jour la largeur des items en fonction de la taille de l'écran
    function updateItemWidth() {
        if (window.innerWidth >= 1400) {
            itemWidth = 350;
            gap = 32;
        } else if (window.innerWidth >= 1024) {
            itemWidth = 320;
            gap = 32;
        } else if (window.innerWidth >= 768) {
            itemWidth = 280;
            gap = 24;
        } else {
            itemWidth = 250;
            gap = 24;
        }
    }
    
    // Mettre à jour lors du redimensionnement
    window.addEventListener('resize', () => {
        updateItemWidth();
        updateCarrousel();
    });
    
    // Mettre à jour initialement
    updateItemWidth();
    
    // ============================================
    // FONCTIONNALITÉ UPLOAD
    // ============================================
    
    // Formater la taille du fichier
    function formatFileSize(bytes) {
        if (bytes === 0) return '0 Bytes';
        const k = 1024;
        const sizes = ['Bytes', 'KB', 'MB', 'GB'];
        const i = Math.floor(Math.log(bytes) / Math.log(k));
        return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
    }
    
    // Créer un aperçu de fichier
    function createFilePreview(file) {
        const previewDiv = document.createElement('div');
        previewDiv.className = 'file-preview';
        
        let previewHTML = '';
        
        if (file.type.startsWith('image/')) {
            const reader = new FileReader();
            reader.onload = function(e) {
                previewHTML = `
                    <img src="${e.target.result}" class="file-preview-image" alt="${file.name}">
                    <button class="remove-file" data-file-name="${file.name}">
                        <i class="fas fa-times"></i>
                    </button>
                    <div class="file-preview-info">
                        <span class="file-name" title="${file.name}">${file.name.substring(0, 20)}${file.name.length > 20 ? '...' : ''}</span>
                        <span class="file-size">${formatFileSize(file.size)}</span>
                    </div>
                `;
                previewDiv.innerHTML = previewHTML;
                
                // Ajouter l'événement pour supprimer le fichier
                const removeBtn = previewDiv.querySelector('.remove-file');
                removeBtn.addEventListener('click', () => removeFile(file.name));
            };
            reader.readAsDataURL(file);
        } else if (file.type.startsWith('video/')) {
            previewHTML = `
                <div class="file-preview-video">
                    <i class="fas fa-video" style="font-size: 3rem; color: var(--color-gold); margin-bottom: 0.5rem;"></i>
                    <button class="remove-file" data-file-name="${file.name}">
                        <i class="fas fa-times"></i>
                    </button>
                </div>
                <div class="file-preview-info">
                    <span class="file-name" title="${file.name}">${file.name.substring(0, 20)}${file.name.length > 20 ? '...' : ''}</span>
                    <span class="file-size">${formatFileSize(file.size)}</span>
                </div>
            `;
            previewDiv.innerHTML = previewHTML;
            
            // Ajouter l'événement pour supprimer le fichier
            const removeBtn = previewDiv.querySelector('.remove-file');
            removeBtn.addEventListener('click', () => removeFile(file.name));
        }
        
        return previewDiv;
    }
    
    // Ajouter un fichier à la sélection
    function addFile(file) {
        // Vérifier la taille (max 50MB)
        if (file.size > 50 * 1024 * 1024) {
            alert(`Le fichier "${file.name}" est trop volumineux. Taille maximum: 50MB`);
            return;
        }
        
        // Vérifier le type de fichier
        const allowedTypes = ['image/jpeg', 'image/png', 'image/jpg', 'video/mp4', 'video/quicktime', 'video/avi'];
        if (!allowedTypes.includes(file.type)) {
            alert(`Le format "${file.type}" n'est pas supporté. Formats acceptés: JPG, PNG, MP4, MOV, AVI`);
            return;
        }
        
        // Ajouter le fichier à la liste
        selectedFiles.push(file);
        
        // Créer et ajouter l'aperçu
        const preview = createFilePreview(file);
        filePreview.appendChild(preview);
        
        // Afficher la zone de preview si elle était cachée
        filePreview.style.display = 'grid';
        
        // Mettre à jour le lien WhatsApp
        updateWhatsAppLink();
    }
    
    // Supprimer un fichier
    function removeFile(fileName) {
        // Retirer le fichier de la liste
        selectedFiles = selectedFiles.filter(file => file.name !== fileName);
        
        // Retirer l'aperçu du DOM
        const previewToRemove = filePreview.querySelector(`[data-file-name="${fileName}"]`);
        if (previewToRemove) {
            previewToRemove.closest('.file-preview').remove();
        }
        
        // Cacher la zone de preview si vide
        if (selectedFiles.length === 0) {
            filePreview.style.display = 'none';
        }
        
        // Mettre à jour le lien WhatsApp
        updateWhatsAppLink();
    }
    
    // Mettre à jour le lien WhatsApp
    function updateWhatsAppLink() {
        const phoneNumber = '237683447200';
        let message = 'Bonjour, je souhaite partager ';
        
        if (selectedFiles.length === 1) {
            message += '1 fichier';
        } else {
            message += `${selectedFiles.length} fichiers`;
        }
        
        message += ' en mémoire de EMBELO.';
        
        const encodedMessage = encodeURIComponent(message);
        whatsappShare.href = `https://wa.me/${phoneNumber}?text=${encodedMessage}`;
    }
    
    // Gestion du drag & drop
    ['dragenter', 'dragover', 'dragleave', 'drop'].forEach(eventName => {
        uploadArea.addEventListener(eventName, preventDefaults, false);
    });
    
    function preventDefaults(e) {
        e.preventDefault();
        e.stopPropagation();
    }
    
    ['dragenter', 'dragover'].forEach(eventName => {
        uploadArea.addEventListener(eventName, highlight, false);
    });
    
    ['dragleave', 'drop'].forEach(eventName => {
        uploadArea.addEventListener(eventName, unhighlight, false);
    });
    
    function highlight() {
        uploadArea.classList.add('drag-over');
    }
    
    function unhighlight() {
        uploadArea.classList.remove('drag-over');
    }
    
    // Gestion du drop
    uploadArea.addEventListener('drop', handleDrop, false);
    
    function handleDrop(e) {
        const dt = e.dataTransfer;
        const files = dt.files;
        
        handleFiles(files);
    }
    
    // Gestion des fichiers sélectionnés
    function handleFiles(files) {
        [...files].forEach(addFile);
    }
    
    // Événements pour le input file
    fileInput.addEventListener('change', (e) => {
        handleFiles(e.target.files);
        // Réinitialiser l'input pour permettre la sélection des mêmes fichiers
        fileInput.value = '';
    });
    
    // Clic sur le lien "parcourir"
    browseLink.addEventListener('click', () => {
        fileInput.click();
    });
    
    // Clic sur la zone d'upload
    uploadArea.addEventListener('click', (e) => {
        if (e.target === uploadArea || e.target.closest('.upload-icon') || e.target.closest('.upload-text')) {
            fileInput.click();
        }
    });
    
    // Initialiser la zone de preview
    filePreview.style.display = 'none';
});