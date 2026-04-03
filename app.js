// app.js

// =====================
// Language Support
// =====================
const LANG = {
    en: {
        systemActive: "System Active",
        welcome: "Welcome Screen",
        booking: "Booking",
        liveTracking: "Live Tracking",
        bankID: "BankID Login",
        wallet: "Wallet",
        history: "Ride History",
        dashboard: "Dashboard",
        createRide: "Book Taxi",
        fetchRides: "Fetch Rides",
        login: "Login (Fake BankID)",
        back: "Back",
    },
    sv: {
        systemActive: "System Aktivt",
        welcome: "Välkomstskärm",
        booking: "Bokning",
        liveTracking: "Live Spårning",
        bankID: "BankID Inloggning",
        wallet: "Plånbok",
        history: "Resehistorik",
        dashboard: "Dashboard",
        createRide: "Boka Taxi",
        fetchRides: "Hämta Rides",
        login: "Logga in (BankID Fusk)",
        back: "Tillbaka",
    }
};
let currentLang = "sv"; // default language

function switchLang(lang) {
    currentLang = lang;
    alert(`Language switched to ${lang === "sv" ? "Svenska" : "English"}`);
}

// =====================
// Local Storage Mock Backend
// =====================
const DB = {
    users: [],
    rides: [],
};

// Login simulation
function loginUser(name = "TestUser") {
    let user = DB.users.find(u => u.name === name);
    if (!user) {
        user = { _id: Date.now().toString(), name, role: "customer" };
        DB.users.push(user);
    }
    localStorage.setItem("currentUser", JSON.stringify(user));
    console.log("Logged in:", user);
    return user;
}

// Create ride simulation
function createRide(from = "Stockholm", to = "Arlanda") {
    let user = JSON.parse(localStorage.getItem("currentUser")) || loginUser();
    const ride = { _id: Date.now().toString(), customerId: user._id, from, to, status: "pending" };
    DB.rides.push(ride);
    alert(`${LANG[currentLang].createRide} from ${from} to ${to}`);
}

// Fetch rides
function getRides() {
    alert(`Rides:\n${DB.rides.map(r => r.from + " → " + r.to + " [" + r.status + "]").join("\n")}`);
    return DB.rides;
}

// Update ride
function updateRide(id, status) {
    const ride = DB.rides.find(r => r._id === id);
    if (ride) ride.status = status;
}

// =====================
// Screen Functions (keep design)
function openScreen(id, title, icon) {
    const viewer = document.getElementById('screenViewer');
    const content = document.getElementById('screenContent');

    let dynamicContent = "";

    if (id === "SCREEN_4") {
        dynamicContent = `<button onclick="createRide()" class="mt-4 px-6 py-3 bg-black text-white rounded-xl">${LANG[currentLang].createRide}</button>`;
    }
    if (id === "SCREEN_90") {
        dynamicContent = `<button onclick="getRides()" class="mt-4 px-6 py-3 bg-black text-white rounded-xl">${LANG[currentLang].fetchRides}</button>`;
    }
    if (id === "SCREEN_89") {
        dynamicContent = `<button onclick="getRides()" class="mt-4 px-6 py-3 bg-black text-white rounded-xl">${LANG[currentLang].fetchRides}</button>`;
    }

    content.innerHTML = `
    <div class="flex flex-col items-center justify-center h-full bg-background p-12 text-center">
        <div class="w-24 h-24 rounded-3xl bg-primary-container flex items-center justify-center mb-6">
            <span class="material-symbols-outlined text-5xl text-on-primary">${icon}</span>
        </div>
        <h3 class="font-headline text-3xl font-extrabold text-primary mb-2">${title}</h3>
        <p class="text-on-surface-variant mb-4">System ID: ${id}</p>
        ${dynamicContent}
        <button onclick="closeScreen()" class="mt-8 px-8 py-3 bg-primary text-on-primary rounded-full font-bold hover:bg-secondary transition-colors">
            ${LANG[currentLang].back}
        </button>
    </div>
    `;
    viewer.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function openBankIDScreen() {
    const viewer = document.getElementById('screenViewer');
    const content = document.getElementById('screenContent');

    content.innerHTML = `
    <div class="h-full w-full flex items-center justify-center">
        <button onclick="loginUser()" class="px-6 py-3 bg-black text-white rounded-xl">${LANG[currentLang].login}</button>
    </div>
    `;

    viewer.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeScreen() {
    document.getElementById('screenViewer').classList.remove('active');
    document.body.style.overflow = 'auto';
}