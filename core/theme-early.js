/* Applique le thème mémorisé avant l'affichage (évite un flash clair en mode sombre) */
try { if (localStorage.getItem('gtaca.theme') === '"dark"') document.documentElement.classList.add('dark'); } catch (e) { }
