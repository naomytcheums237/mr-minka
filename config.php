<?php
// Configuration de la base de données
define('DB_HOST', 'localhost');
define('DB_NAME', 'funeral_db');
define('DB_USER', 'root'); // À modifier selon votre configuration
define('DB_PASS', 'Naomy'); // Votre mot de passe MySQL

// Configuration du site
define('SITE_NAME', 'Hommage Éternel');
define('SITE_URL', 'http://localhost/funeral');
define('SITE_LANG', 'fr');

// Mode débogage
define('DEBUG_MODE', true);

// Chemins
define('UPLOAD_PATH', 'assets/images/photos/visiteurs/');
define('MAX_UPLOAD_SIZE', 5242880); // 5MB

// Sécurité
define('SESSION_TIMEOUT', 3600); // 1 heure

// Initialiser la session
if (session_status() === PHP_SESSION_NONE) {
    session_start();
}

// Fonction de connexion à la base de données
function getDBConnection() {
    try {
        $pdo = new PDO(
            "mysql:host=" . DB_HOST . ";dbname=" . DB_NAME . ";charset=utf8mb4",
            DB_USER,
            DB_PASS,
            [
                PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
                PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
                PDO::ATTR_EMULATE_PREPARES => false
            ]
        );
        return $pdo;
    } catch (PDOException $e) {
        if (DEBUG_MODE) {
            die("Erreur de connexion à la base de données: " . $e->getMessage());
        } else {
            die("Erreur de connexion. Veuillez réessayer plus tard.");
        }
    }
}

// Fonction de nettoyage des inputs
function clean_input($data) {
    $data = trim($data);
    $data = stripslashes($data);
    $data = htmlspecialchars($data, ENT_QUOTES, 'UTF-8');
    return $data;
}

// Fonction pour générer un token CSRF
function generate_csrf_token() {
    if (empty($_SESSION['csrf_token'])) {
        $_SESSION['csrf_token'] = bin2hex(random_bytes(32));
    }
    return $_SESSION['csrf_token'];
}

// Vérifier le token CSRF
function verify_csrf_token($token) {
    return isset($_SESSION['csrf_token']) && hash_equals($_SESSION['csrf_token'], $token);
}
?>