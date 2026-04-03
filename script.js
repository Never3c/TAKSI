let dynamicContent = "";

// CUSTOMER
if (currentRole === "customer") {
    if (id === "SCREEN_4") {
        dynamicContent = `
            <button onclick="createRide()" class="mt-4 px-6 py-3 bg-black text-white rounded-xl">
                ${LANG[currentLang].createRide}
            </button>
        `;
    }

    if (id === "SCREEN_90") {
        dynamicContent = `
            <button onclick="getRides()" class="mt-4 px-6 py-3 bg-black text-white rounded-xl">
                ${LANG[currentLang].fetchRides}
            </button>
        `;
    }
}

// DRIVER
if (currentRole === "driver") {
    dynamicContent = `
        <button onclick="getRides()" class="mt-4 px-6 py-3 bg-black text-white rounded-xl">
            See Available Rides
        </button>
        <button onclick="alert('Accept ride coming')" class="mt-2 px-6 py-3 bg-green-600 text-white rounded-xl">
            Accept Ride
        </button>
    `;
}

// ADMIN
if (currentRole === "admin") {
    dynamicContent = `
        <button onclick="getRides()" class="mt-4 px-6 py-3 bg-black text-white rounded-xl">
            View All Rides
        </button>
        <button onclick="console.log(DB)" class="mt-2 px-6 py-3 bg-blue-600 text-white rounded-xl">
            View Database
        </button>
    `;
}