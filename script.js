/* Κουμπιά αρχικής οθόνης */
const servicesBtn = document.getElementById("services-btn");
const supportBtn = document.getElementById("support-btn");
const locationsBtn = document.getElementById("locations-btn");

/* Μετάβαση στην οθόνη υπηρεσιών */
const homeScreen = document.querySelector(".home-screen");
const servicesScreen = document.getElementById("services-screen");

servicesBtn.addEventListener("click", function() {
    homeScreen.hidden = true;
    servicesScreen.hidden = false;
});

/* Επιστροφή στην αρχική οθόνη */
const backServices = document.getElementById("back-services");

backServices.addEventListener("click", function() {
    servicesScreen.hidden = true;
    homeScreen.hidden = false;
});

/* Μετάβαση στη φόρμα υποστήριξης */
const supportScreen = document.getElementById("support-screen");

supportBtn.addEventListener("click", function() {
    homeScreen.hidden = true;
    servicesScreen.hidden = true;
    supportScreen.hidden = false;

    window.scrollTo(0, 0);
});

/* Επιστροφή από τη φόρμα στην αρχική οθόνη */
const backSupport = document.getElementById("back-support");

backSupport.addEventListener("click", function() {
    supportScreen.hidden = true;
    homeScreen.hidden = false;

    window.scrollTo(0, 0);
});

/* Προσομοίωση υποβολής αιτήματος */
const supportForm = document.getElementById("support-form");
const successScreen = document.getElementById("success-screen");

supportForm.addEventListener("submit", function(event) {
    event.preventDefault();

    // Εμφάνιση οθόνης επιτυχίας
    supportScreen.hidden = true;
    successScreen.hidden = false;

    // Καθαρισμός της φόρμας
    supportForm.reset();

    // Επιστροφή στην κορυφή
    window.scrollTo(0, 0);
});

/* Επιστροφή από την επιτυχή υποβολή */
const backSuccess = document.getElementById("back-success");

backSuccess.addEventListener("click", function() {
    successScreen.hidden = true;
    homeScreen.hidden = false;

    window.scrollTo(0, 0);
});

/* Δημιουργία διαδραστικού χάρτη */
const map = L.map("map").setView([37.9838, 23.7275], 12);

/* Χάρτης OpenStreetMap μέσω OpenTopoMap */
L.tileLayer("https://{s}.tile.opentopomap.org/{z}/{x}/{y}.png", {
    attribution: '&copy; OpenStreetMap contributors, SRTM | OpenTopoMap',
    maxZoom: 17
}).addTo(map);

/* Πρώτο κέντρο τεχνικής εξυπηρέτησης */
const marker1 = L.marker([37.993541155685975, 23.76727096162557]).addTo(map);

marker1.bindPopup(`
    <strong>Κέντρο Τεχνικής Εξυπηρέτησης</strong>
    <p>Λεωφόρος Κηφισίας 100, Αθήνα</p>
    <button type="button" onclick="openSupportFromMap()">
        Αίτημα Υποστήριξης
    </button>
`);

/* Δεύτερο κέντρο τεχνικής εξυπηρέτησης */
const marker2 = L.marker([37.99507391518793, 23.698227951705306]).addTo(map);

marker2.bindPopup(`
    <strong>Κέντρο Τεχνικής Εξυπηρέτησης</strong>
    <p>Λεωφόρος Αθηνών 150, Αθήνα</p>
    <button type="button" onclick="openSupportFromMap()">
        Αίτημα Υποστήριξης
    </button>
`);

/* Αυτόματη εμφάνιση και των δύο κέντρων */
const markersGroup = L.featureGroup([marker1, marker2]);

/* Μετάβαση στα σημεία εξυπηρέτησης */
const locationsScreen = document.getElementById("locations-screen");

locationsBtn.addEventListener("click", function() {
    homeScreen.hidden = true;
    locationsScreen.hidden = false;

    window.scrollTo(0, 0);

    /* Ενημέρωση διαστάσεων χάρτη */
    map.invalidateSize();

    /* Εμφάνιση και των δύο δεικτών */
    map.fitBounds(markersGroup.getBounds(), {
        padding: [30, 30],
        maxZoom: 13
    });
});

/* Επιστροφή από τα σημεία εξυπηρέτησης */
const backLocations = document.getElementById("back-locations");

backLocations.addEventListener("click", function() {
    locationsScreen.hidden = true;
    homeScreen.hidden = false;

    window.scrollTo(0, 0);
});

/* Εμφάνιση πληροφοριών Προληπτικής Συντήρησης */
const preventiveBtn = document.getElementById("preventive-btn");
const preventiveInfo = document.getElementById("preventive-info");

preventiveBtn.addEventListener("click", function() {
    const wasHidden = preventiveInfo.hidden;

    preventiveInfo.hidden = true;
    repairsInfo.hidden = true;
    diagnosisInfo.hidden = true;

    preventiveInfo.hidden = !wasHidden;
});

/* Εμφάνιση πληροφοριών Επισκευών */
const repairsBtn = document.getElementById("repairs-btn");
const repairsInfo = document.getElementById("repairs-info");

/* Εμφάνιση Επισκευών και κλείσιμο άλλων υπηρεσιών */
repairsBtn.addEventListener("click", function() {
    const wasHidden = repairsInfo.hidden;

    preventiveInfo.hidden = true;
    repairsInfo.hidden = true;
    diagnosisInfo.hidden = true;

    repairsInfo.hidden = !wasHidden;
});

/* Εμφάνιση πληροφοριών Τεχνικής Διάγνωσης */
const diagnosisBtn = document.getElementById("diagnosis-btn");
const diagnosisInfo = document.getElementById("diagnosis-info");

/* Εμφάνιση Τεχνικής Διάγνωσης και κλείσιμο άλλων υπηρεσιών */
diagnosisBtn.addEventListener("click", function() {
    const wasHidden = diagnosisInfo.hidden;

    preventiveInfo.hidden = true;
    repairsInfo.hidden = true;
    diagnosisInfo.hidden = true;

    diagnosisInfo.hidden = !wasHidden;
});

/* Ενημέρωση της ένδειξης ανοιχτής υπηρεσίας */
document.querySelectorAll('.service-button').forEach(function(button) {
    button.addEventListener('click', function() {
        document.querySelectorAll('.service-button').forEach(function(item) {
            const panel = document.getElementById(item.getAttribute('aria-controls'));
            item.setAttribute('aria-expanded', String(!panel.hidden));
        });
    });
});

/* Μετάβαση από τον χάρτη στη φόρμα υποστήριξης */
function openSupportFromMap() {
    map.closePopup();
    locationsScreen.hidden = true;
    homeScreen.hidden = true;
    servicesScreen.hidden = true;
    supportScreen.hidden = false;

    window.scrollTo(0, 0);
}