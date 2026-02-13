/**
 * Script complet pour la page Condoléances
 * Gère : navigation, formulaire, messages, likes, commentaires, filtres, pagination, localStorage
 */

document.addEventListener('DOMContentLoaded', function() {
    'use strict';

    // ==================== ÉLÉMENTS DOM ====================
    const form = document.getElementById('condoleancesForm');
    const messageTextarea = document.getElementById('message');
    const charCountSpan = document.getElementById('charCount');
    const previewBtn = document.getElementById('previewBtn');
    const previewModal = document.getElementById('previewModal');
    const previewClose = document.getElementById('previewClose');
    const previewName = document.getElementById('previewName');
    const previewRelation = document.getElementById('previewRelation');
    const previewMessage = document.getElementById('previewMessage');
    const previewMemory = document.getElementById('previewMemory');
    const confirmSubmit = document.getElementById('confirmSubmit');
    const editMessage = document.getElementById('editMessage');
    const messagesList = document.getElementById('messagesList');
    const totalMessagesSpan = document.getElementById('totalMessagesCount');
    const uniquePersonsSpan = document.getElementById('uniquePersonsCount');
    const paginationDiv = document.getElementById('pagination');

    // ==================== ÉTAT DE L'APPLICATION ====================
    let messages = [];             // Tous les messages
    let currentFilter = 'all';     // Filtre actif
    let currentPage = 1;          // Page courante
    const messagesPerPage = 5;    // Messages par page

    // ==================== DONNÉES PAR DÉFAUT ====================
    const defaultMessages = [
        {
            id: 'msg1',
            name: 'Samuel EMBOLO',
            relation: 'famille',
            location: 'Douala, Cameroun',
            message: 'Mon père était plus qu\'un parent pour moi, c\'était mon guide, mon mentor et mon meilleur ami. Chaque leçon de vie qu\'il m\'a donnée résonne encore dans mon cœur.',
            memory: 'Je me souviens quand il m\'apprenait à pêcher au bord du fleuve. Il disait toujours : "La patience est la clé, mon fils. Dans la vie comme dans la pêche, il faut savoir attendre le bon moment."',
            date: new Date(Date.now() - 2 * 86400000).toISOString(),
            likes: 12,
            comments: []
        },
        {
            id: 'msg2',
            name: 'Jean-Paul Mbarga',
            relation: 'ami',
            location: 'Edea, Cameroun',
            message: 'EMBOLO était l\'ami sur lequel on pouvait toujours compter. Depuis notre enfance à Edea jusqu\'à nos années d\'âge adulte, il n\'a jamais changé : toujours prêt à aider, à écouter, à soutenir.',
            memory: '',
            date: new Date(Date.now() - 3 * 86400000).toISOString(),
            likes: 8,
            comments: []
        },
        {
            id: 'msg3',
            name: 'Martine Ngalle',
            relation: 'collegue',
            location: 'Douala, Cameroun',
            message: 'Travailler avec EMBOLO a été un véritable honneur. Son intégrité, son professionnalisme et sa bienveillance en faisaient un leader exceptionnel.',
            memory: 'Je me souviens quand il a organisé une collecte pour aider la famille d\'un employé en difficulté. Sans qu\'on le lui demande, il a pris les devants.',
            date: new Date(Date.now() - 4 * 86400000).toISOString(),
            likes: 15,
            comments: []
        },
        {
            id: 'msg4',
            name: 'Chef Nkodo',
            relation: 'communauté',
            location: 'Ndom, Cameroun',
            message: 'EMBOLO était un pilier de notre communauté Bassaa. Il a toujours œuvré pour la préservation de nos traditions et la transmission de notre culture aux jeunes générations.',
            memory: '',
            date: new Date(Date.now() - 5 * 86400000).toISOString(),
            likes: 22,
            comments: []
        },
        {
            id: 'msg5',
            name: 'Marie EMBOLO',
            relation: 'famille',
            location: 'Douala, Cameroun',
            message: 'Mon cher EMBOLO, 35 années de mariage pleines d\'amour, de rires et de projets communs. Tu as été le compagnon le plus merveilleux que je pouvais rêver.',
            memory: 'Notre premier voyage à Limbé, quand nous avons regardé le coucher de soleil sur la plage. Tu m\'as dit : "Regarde, chaque fin est le début de quelque chose de nouveau."',
            date: new Date(Date.now() - 7 * 86400000).toISOString(),
            likes: 45,
            comments: []
        }
    ];

    // ==================== INITIALISATION ====================
    function init() {
        // Charger les messages depuis localStorage ou utiliser les défauts
        loadMessages();
        // Afficher les messages
        renderMessages();
        // Mettre à jour les compteurs
        updateStats();
        // Générer la pagination
        renderPagination();
        // Attacher les écouteurs d'événements
        attachEventListeners();
    }

    // ==================== GESTION DU LOCALSTORAGE ====================
    function loadMessages() {
        const stored = localStorage.getItem('condoleances_messages');
        if (stored) {
            try {
                messages = JSON.parse(stored);
                // S'assurer que chaque message a un tableau comments et un compteur likes
                messages.forEach(msg => {
                    if (!msg.comments) msg.comments = [];
                    if (!msg.likes) msg.likes = 0;
                    if (!msg.id) msg.id = generateId();
                });
            } catch (e) {
                messages = [...defaultMessages];
            }
        } else {
            messages = [...defaultMessages];
        }
        saveMessages();
    }

    function saveMessages() {
        localStorage.setItem('condoleances_messages', JSON.stringify(messages));
    }

    function generateId() {
        return Date.now() + '-' + Math.random().toString(36).substr(2, 9);
    }

    // ==================== RENDU DES MESSAGES ====================
    function renderMessages() {
        // Filtrer les messages selon le filtre actuel
        let filtered = filterMessages(messages, currentFilter);
        
        // Trier : si filtre "recent", on trie par date décroissante
        if (currentFilter === 'recent') {
            filtered = [...filtered].sort((a, b) => new Date(b.date) - new Date(a.date));
        } else {
            // Par défaut, du plus récent au plus ancien
            filtered = [...filtered].sort((a, b) => new Date(b.date) - new Date(a.date));
        }

        // Pagination
        const start = (currentPage - 1) * messagesPerPage;
        const paginated = filtered.slice(start, start + messagesPerPage);

        // Générer le HTML
        messagesList.innerHTML = paginated.map(msg => createMessageHTML(msg)).join('');

        // Attacher les écouteurs pour les boutons dynamiques (likes, commentaires)
        attachDynamicListeners();
    }

    function createMessageHTML(msg) {
        const relationText = getRelationText(msg.relation);
        const locationText = msg.location ? ` • ${msg.location}` : '';
        const memoryHtml = msg.memory ? `<div class="message-memory"><strong>Souvenir :</strong> ${escapeHTML(msg.memory)}</div>` : '';
        
        // Générer les commentaires
        const commentsHtml = msg.comments && msg.comments.length > 0 
            ? msg.comments.map(c => `
                <div class="comment">
                    <div class="comment-author">${escapeHTML(c.author)}</div>
                    <div class="comment-date">${formatDate(c.date)}</div>
                    <div class="comment-text">${escapeHTML(c.text)}</div>
                </div>
            `).join('')
            : '';

        return `
            <div class="message-card" data-id="${msg.id}" data-relation="${msg.relation}">
                <div class="message-header">
                    <div class="message-author">
                        <div class="author-avatar"><i class="fas fa-user"></i></div>
                        <div class="author-info">
                            <h4>${escapeHTML(msg.name)}</h4>
                            <p class="author-relation">${relationText}${locationText}</p>
                        </div>
                    </div>
                    <div class="message-date">
                        <i class="far fa-clock"></i>
                        ${formatDate(msg.date)}
                    </div>
                </div>
                <div class="message-content">
                    <p>${escapeHTML(msg.message)}</p>
                    ${memoryHtml}
                </div>
                <div class="message-footer">
                    <button class="reaction-btn" data-id="${msg.id}">
                        <i class="fas fa-heart"></i>
                        <span>${msg.likes || 0}</span>
                    </button>
                    <button class="reply-btn" data-id="${msg.id}">
                        <i class="fas fa-reply"></i>
                        Répondre
                    </button>
                </div>
                <div class="comments-section" id="comments-${msg.id}">
                    ${commentsHtml}
                    <div class="add-comment" id="add-comment-${msg.id}" style="display: none;">
                        <input type="text" placeholder="Votre commentaire..." id="comment-input-${msg.id}">
                        <button class="submit-comment" data-id="${msg.id}">Envoyer</button>
                    </div>
                </div>
            </div>
        `;
    }

    // ==================== FONCTIONS UTILITAIRES ====================
    function getRelationText(value) {
        const relations = {
            'famille': 'Membre de la famille',
            'ami': 'Ami(e)',
            'collegue': 'Collègue',
            'voisin': 'Voisin',
            'communauté': 'Membre de la communauté Bassaa',
            'autre': 'Proche'
        };
        return relations[value] || 'Relation';
    }

    function formatDate(dateString) {
        const date = new Date(dateString);
        const now = new Date();
        const diff = now - date;
        const seconds = Math.floor(diff / 1000);
        const minutes = Math.floor(seconds / 60);
        const hours = Math.floor(minutes / 60);
        const days = Math.floor(hours / 24);

        if (days > 30) return `Il y a ${Math.floor(days/30)} mois`;
        if (days > 0) return `Il y a ${days} jour${days > 1 ? 's' : ''}`;
        if (hours > 0) return `Il y a ${hours} heure${hours > 1 ? 's' : ''}`;
        if (minutes > 0) return `Il y a ${minutes} minute${minutes > 1 ? 's' : ''}`;
        return "À l'instant";
    }

    function escapeHTML(str) {
        if (!str) return '';
        return String(str)
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#039;');
    }

    // ==================== FILTRES ====================
    function filterMessages(msgArray, filter) {
        if (filter === 'all' || filter === 'recent') return msgArray;
        return msgArray.filter(msg => msg.relation === filter);
    }

    // ==================== STATISTIQUES ====================
    function updateStats() {
        totalMessagesSpan.textContent = messages.length;
        const uniquePersons = new Set(messages.map(msg => msg.name)).size;
        uniquePersonsSpan.textContent = uniquePersons;
    }

    // ==================== PAGINATION ====================
    function renderPagination() {
        const filtered = filterMessages(messages, currentFilter);
        const totalPages = Math.ceil(filtered.length / messagesPerPage);
        if (totalPages <= 1) {
            paginationDiv.innerHTML = '';
            return;
        }

        let html = '';
        for (let i = 1; i <= totalPages; i++) {
            html += `<button class="pagination-btn ${i === currentPage ? 'active' : ''}" data-page="${i}">${i}</button>`;
        }
        html += `<button class="pagination-btn next" data-page="next"><i class="fas fa-chevron-right"></i></button>`;
        paginationDiv.innerHTML = html;

        // Écouteurs sur les boutons de pagination
        paginationDiv.querySelectorAll('.pagination-btn').forEach(btn => {
            btn.addEventListener('click', function(e) {
                e.preventDefault();
                let page = this.dataset.page;
                if (page === 'next') {
                    page = currentPage + 1;
                    if (page > totalPages) page = totalPages;
                } else {
                    page = parseInt(page);
                }
                if (page !== currentPage) {
                    currentPage = page;
                    renderMessages();
                    renderPagination();
                }
            });
        });
    }

    // ==================== LIKES ====================
    function handleLike(messageId, btnElement) {
        const message = messages.find(m => m.id === messageId);
        if (message) {
            message.likes = (message.likes || 0) + 1;
            saveMessages();
            // Mettre à jour l'affichage
            const span = btnElement.querySelector('span');
            span.textContent = message.likes;
            // Animation
            btnElement.style.transform = 'scale(1.2)';
            setTimeout(() => btnElement.style.transform = 'scale(1)', 200);
        }
    }

    // ==================== COMMENTAIRES ====================
    function toggleCommentBox(messageId) {
        const commentBox = document.getElementById(`add-comment-${messageId}`);
        if (commentBox) {
            commentBox.style.display = commentBox.style.display === 'none' ? 'flex' : 'none';
        }
    }

    function addComment(messageId, commentText) {
        if (!commentText.trim()) return;
        const message = messages.find(m => m.id === messageId);
        if (message) {
            if (!message.comments) message.comments = [];
            message.comments.push({
                author: 'Visiteur', // On pourrait demander le nom, mais on simplifie
                text: commentText.trim(),
                date: new Date().toISOString()
            });
            saveMessages();
            // Re-rendre les messages pour afficher le nouveau commentaire
            renderMessages();
            renderPagination();
        }
    }

    // ==================== AJOUT D'UN NOUVEAU MESSAGE ====================
    function addNewMessage(formData) {
        const newMessage = {
            id: generateId(),
            name: formData.name,
            relation: formData.relation || 'autre',
            location: formData.location || '',
            message: formData.message,
            memory: formData.memory || '',
            date: new Date().toISOString(),
            likes: 0,
            comments: []
        };
        messages.unshift(newMessage); // Ajouter au début
        saveMessages();
        renderMessages();
        renderPagination();
        updateStats();
        // Revenir à la première page
        currentPage = 1;
        renderPagination();
        // Scroll en haut de la liste
        document.querySelector('.condoleances-messages').scrollIntoView({ behavior: 'smooth' });
    }

    // ==================== ÉCOUTEURS DYNAMIQUES ====================
    function attachDynamicListeners() {
        // Likes
        document.querySelectorAll('.reaction-btn').forEach(btn => {
            btn.removeEventListener('click', reactionHandler);
            btn.addEventListener('click', reactionHandler);
        });

        // Répondre (afficher/cacher le champ commentaire)
        document.querySelectorAll('.reply-btn').forEach(btn => {
            btn.removeEventListener('click', replyHandler);
            btn.addEventListener('click', replyHandler);
        });

        // Soumettre un commentaire
        document.querySelectorAll('.submit-comment').forEach(btn => {
            btn.removeEventListener('click', submitCommentHandler);
            btn.addEventListener('click', submitCommentHandler);
        });
    }

    function reactionHandler(e) {
        e.preventDefault();
        const btn = e.currentTarget;
        const messageId = btn.dataset.id;
        handleLike(messageId, btn);
    }

    function replyHandler(e) {
        e.preventDefault();
        const btn = e.currentTarget;
        const messageId = btn.dataset.id;
        toggleCommentBox(messageId);
    }

    function submitCommentHandler(e) {
        e.preventDefault();
        const btn = e.currentTarget;
        const messageId = btn.dataset.id;
        const input = document.getElementById(`comment-input-${messageId}`);
        if (input) {
            addComment(messageId, input.value);
            input.value = '';
        }
    }

    // ==================== ÉCOUTEURS STATIQUES ====================
    function attachEventListeners() {
        // Compteur de caractères
        messageTextarea.addEventListener('input', function() {
            const length = this.value.length;
            charCountSpan.textContent = length;
            if (length > 1000) charCountSpan.style.color = 'var(--color-error)';
            else if (length > 800) charCountSpan.style.color = 'var(--color-warning)';
            else charCountSpan.style.color = 'var(--color-earth)';
        });

        // Prévisualisation
        previewBtn.addEventListener('click', function(e) {
            e.preventDefault();
            if (!validateForm()) return;
            fillPreview();
            previewModal.style.display = 'block';
            document.body.style.overflow = 'hidden';
        });

        // Fermer la modale
        previewClose.addEventListener('click', closeModal);
        previewModal.addEventListener('click', function(e) {
            if (e.target === previewModal) closeModal();
        });
        document.addEventListener('keydown', function(e) {
            if (e.key === 'Escape' && previewModal.style.display === 'block') closeModal();
        });

        // Confirmer l'envoi depuis la modale
        confirmSubmit.addEventListener('click', function(e) {
            e.preventDefault();
            if (!validateForm()) return;
            const formData = getFormData();
            addNewMessage(formData);
            closeModal();
            form.reset();
            charCountSpan.textContent = '0';
            showAlert('Votre message a été publié avec succès. Merci pour votre partage.', 'success');
        });

        // Modifier (retour au formulaire)
        editMessage.addEventListener('click', closeModal);

        // Soumission directe du formulaire
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            if (validateForm()) {
                // Simule la prévisualisation puis envoi
                fillPreview();
                previewModal.style.display = 'block';
            }
        });

        // Filtres
        document.querySelectorAll('.filter-btn').forEach(btn => {
            btn.addEventListener('click', function(e) {
                e.preventDefault();
                document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
                this.classList.add('active');
                currentFilter = this.dataset.filter;
                currentPage = 1;
                renderMessages();
                renderPagination();
            });
        });

        // Menu hamburger
        const hamburger = document.querySelector('.hamburger');
        const navMenu = document.querySelector('.nav-menu');
        if (hamburger) {
            hamburger.addEventListener('click', function() {
                hamburger.classList.toggle('active');
                navMenu.classList.toggle('active');
            });
        }
        // Fermer le menu quand on clique sur un lien
        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', () => {
                hamburger?.classList.remove('active');
                navMenu?.classList.remove('active');
            });
        });
    }

    // ==================== VALIDATION / PRÉVISUALISATION ====================
    function validateForm() {
        const name = document.getElementById('name').value.trim();
        const message = document.getElementById('message').value.trim();
        if (!name) { showAlert('Veuillez entrer votre nom', 'error'); return false; }
        if (name.length < 2) { showAlert('Le nom doit contenir au moins 2 caractères', 'error'); return false; }
        if (!message) { showAlert('Veuillez écrire un message', 'error'); return false; }
        if (message.length > 1000) { showAlert('Le message ne doit pas dépasser 1000 caractères', 'error'); return false; }
        return true;
    }

    function getFormData() {
        return {
            name: document.getElementById('name').value.trim(),
            relation: document.getElementById('relation').value,
            location: document.getElementById('location').value.trim(),
            message: document.getElementById('message').value.trim(),
            memory: document.getElementById('memory').value.trim()
        };
    }

    function fillPreview() {
        const data = getFormData();
        previewName.textContent = data.name || 'Votre nom';
        let relationText = getRelationText(data.relation);
        if (data.location) relationText += ` • ${data.location}`;
        previewRelation.textContent = relationText;
        previewMessage.textContent = data.message;
        if (data.memory) {
            previewMemory.innerHTML = `<strong>Souvenir :</strong> ${escapeHTML(data.memory)}`;
            previewMemory.style.display = 'block';
        } else {
            previewMemory.style.display = 'none';
        }
    }

    function closeModal() {
        previewModal.style.display = 'none';
        document.body.style.overflow = 'auto';
    }

    // ==================== ALERTES ====================
    function showAlert(message, type) {
        const alertDiv = document.createElement('div');
        alertDiv.className = `alert alert-${type}`;
        alertDiv.innerHTML = `
            <i class="fas fa-${type === 'error' ? 'exclamation-circle' : 'check-circle'}"></i>
            <span>${escapeHTML(message)}</span>
            <button class="alert-close"><i class="fas fa-times"></i></button>
        `;
        const formIntro = document.querySelector('.formulaire-intro');
        formIntro.parentNode.insertBefore(alertDiv, formIntro.nextSibling);
        alertDiv.querySelector('.alert-close').addEventListener('click', () => alertDiv.remove());
        setTimeout(() => alertDiv.remove(), 5000);
    }

    // ==================== LANCEMENT ====================
    init();
});