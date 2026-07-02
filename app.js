// AI Travel Planner (India) - Interactive Client-Side Logic

// Mock Realistic Database for Indian Destinations
const destinationsDb = {
    "Munnar": {
        state: "Kerala",
        description: "Breathtaking hill station famous for its lush green tea plantations, misty valleys, and winding trails.",
        imageUrl: "https://images.unsplash.com/photo-1593693397690-362cb9666fc2?auto=format&fit=crop&w=800&q=80",
        latitude: 10.0889, longitude: 77.0595,
        avgCostPerDay: 3500,
        weather: "20°C - Misty",
        hotels: [
            { id: 1, name: "Munnar Tea Country Resort", rating: 4.8, price: 5800, amenities: "Spa, Tea Tasting, Free WiFi, Kids Play Area", distance: 3.2, imageUrl: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=600&q=80" },
            { id: 2, name: "Elixir Hills Suites & Resort", rating: 4.9, price: 9200, amenities: "Infinity Pool, Luxury Suites, Gym, In-house Cafe", distance: 5.0, imageUrl: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=600&q=80" },
            { id: 3, name: "Green Valley Cottages", rating: 4.2, price: 2200, amenities: "Campfire, Family Rooms, Mountain View, Restaurant", distance: 1.5, imageUrl: "https://images.unsplash.com/photo-1584132967334-10e028bd69f7?auto=format&fit=crop&w=600&q=80" }
        ],
        attractions: [
            { id: 1, name: "Eravikulam National Park", description: "Home to the endangered Nilgiri Tahr and stunning view of tea hills.", fee: 200, timings: "07:30 - 16:00", category: "Wildlife & Nature" },
            { id: 2, name: "Mattupetty Dam & Lake", description: "Beautiful reservoir offering speed boating and elephant sightings.", fee: 50, timings: "09:00 - 17:30", category: "Adventure" },
            { id: 3, name: "Tata Tea Museum", description: "Learn about the history and production process of Munnar's iconic tea.", fee: 150, timings: "09:00 - 17:00", category: "Heritage" }
        ],
        itineraryTemplates: {
            morning: ["Trek to Anamudi Peak", "Eravikulam National Park Safari", "Scenic Drive to Lockhart Gap"],
            afternoon: ["Tata Tea Museum Guided Tour", "Lakkam Waterfalls picnic", "Spice Plantation Walk"],
            evening: ["Boating at Mattupetty Lake", "Sunset View at Top Station", "Shopping for fresh spices & tea in Munnar Town"],
            restaurants: ["Rapsy Restaurant (Traditional Kerala Feast)", "Saravana Bhavan (Pure Veg South Indian)", "The Silver Spoon Cafe"]
        }
    },
    "Coorg": {
        state: "Karnataka",
        description: "Known as the Scotland of India, Coorg is famous for its coffee estates, misty hills, and rich Kodava culture.",
        imageUrl: "https://images.unsplash.com/photo-1628155930542-3c7a64e2c833?auto=format&fit=crop&w=800&q=80",
        latitude: 12.4244, longitude: 75.7382,
        avgCostPerDay: 4000,
        weather: "22°C - Pleasant Rain",
        hotels: [
            { id: 4, name: "The Tamara Coorg", rating: 4.9, price: 14500, amenities: "Luxury Cottages, Coffee Plantation Tour, Spa, Bar", distance: 8.5, imageUrl: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=600&q=80" },
            { id: 5, name: "Coorg Cliff Resort", rating: 4.5, price: 6200, amenities: "Infinity Pool, Plantation Walk, Indoor Games, WiFi", distance: 4.1, imageUrl: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=600&q=80" },
            { id: 6, name: "Madikeri Homestay Inn", rating: 4.1, price: 1800, amenities: "Home Cooked Food, Guided Treks, Parking, Hot Water", distance: 1.0, imageUrl: "https://images.unsplash.com/photo-1584132967334-10e028bd69f7?auto=format&fit=crop&w=600&q=80" }
        ],
        attractions: [
            { id: 4, name: "Abbey Falls", description: "Spectacular waterfall nestled within spice plantations.", fee: 30, timings: "09:00 - 17:00", category: "Nature" },
            { id: 5, name: "Namdroling Monastery (Golden Temple)", description: "Stunning Tibetan monastery with massive golden Buddha statues.", fee: 0, timings: "09:00 - 18:00", category: "Spiritual" },
            { id: 6, name: "Raja's Seat", description: "Scenic viewpoint historically frequented by the kings of Coorg.", fee: 10, timings: "05:30 - 20:00", category: "Heritage" }
        ],
        itineraryTemplates: {
            morning: ["Visit Abbey Falls", "Trek to Tadiandamol Peak", "Spice plantation walking tour"],
            afternoon: ["Golden Temple Monastery Visit", "Dubare Elephant Camp interaction", "Nisargadhama Bamboo Forest walk"],
            evening: ["Sunset view at Raja's Seat", "Traditional Kodava dinner", "Coffee shop hopping in Madikeri Market"],
            restaurants: ["Coorg Food Cuisine (Kodava Pandi Curry)", "Tiger Tiger Restaurant", "Raintree Restaurant"]
        }
    },
    "Goa": {
        state: "Goa",
        description: "The ultimate beach destination of India, blending Portuguese heritage, golden sand beaches, and vibrant shacks.",
        imageUrl: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80",
        latitude: 15.2993, longitude: 74.1240,
        avgCostPerDay: 5000,
        weather: "29°C - Sunny Coast",
        hotels: [
            { id: 7, name: "Cidade de Goa (IHCL SeleQtions)", rating: 4.7, price: 8500, amenities: "Private Beach, Outdoor Pools, Multi-cuisine Restaurant, Spa", distance: 6.0, imageUrl: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=600&q=80" },
            { id: 8, name: "Caravela Beach Resort", rating: 4.8, price: 11000, amenities: "Golf Course, Sea Facing Rooms, Ayurvedic Spa, Pool Bar", distance: 15.0, imageUrl: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=600&q=80" },
            { id: 9, name: "Calangute Beach Hostel", rating: 4.3, price: 1500, amenities: "Social Lounge, Free WiFi, Bicycle Rentals, Roof Deck Cafe", distance: 0.2, imageUrl: "https://images.unsplash.com/photo-1584132967334-10e028bd69f7?auto=format&fit=crop&w=600&q=80" }
        ],
        attractions: [
            { id: 7, name: "Basilica of Bom Jesus", description: "UNESCO World Heritage site containing the relics of St. Francis Xavier.", fee: 0, timings: "09:00 - 18:30", category: "Heritage" },
            { id: 8, name: "Dudhsagar Waterfalls", description: "Four-tiered waterfall on the Mandovi River, accessible via jeep safaris.", fee: 400, timings: "09:00 - 15:30", category: "Adventure" },
            { id: 9, name: "Fort Aguada", description: "17th-century Portuguese lighthouse and fort overlooking the Arabian Sea.", fee: 50, timings: "09:30 - 18:00", category: "Heritage" }
        ],
        itineraryTemplates: {
            morning: ["Dolphin watching at Sinquerim Beach", "Dudhsagar Waterfalls jeep safari", "Trek to Fort Cabo de Rama"],
            afternoon: ["Explore Basilica of Bom Jesus", "Spicy Goan Seafood lunch", "Anjuna Flea Market shopping"],
            evening: ["Sunset cruise on Mandovi River", "Beach Shack dining at Calangute", "Nightlife lounge experience at Baga"],
            restaurants: ["Fisherman's Wharf (Authentic Goan Seafood)", "Gunpowder (South Indian Fusion)", "Curlies Beach Shack"]
        }
    },
    "Udaipur": {
        state: "Rajasthan",
        description: "The City of Lakes, Udaipur is celebrated for its majestic palaces, historic forts, and romantic boat rides.",
        imageUrl: "https://images.unsplash.com/photo-1602643163983-ed0babc39797?auto=format&fit=crop&w=800&q=80",
        latitude: 24.5854, longitude: 73.7125,
        avgCostPerDay: 4500,
        weather: "26°C - Sunny & Warm",
        hotels: [
            { id: 10, name: "Taj Lake Palace", rating: 5.0, price: 32000, amenities: "Lake View, Royal Butler Service, Swimming Pool, Luxury Spa", distance: 0.1, imageUrl: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=600&q=80" },
            { id: 11, name: "Amet Haveli", rating: 4.6, price: 7800, amenities: "Heritage Architecture, Lake-side Restaurant, WiFi, Pool", distance: 0.8, imageUrl: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=600&q=80" },
            { id: 12, name: "Lakeview Haveli Hostel", rating: 4.2, price: 1200, amenities: "Rooftop Restaurant, Common Lounge, Free WiFi, Locker", distance: 0.4, imageUrl: "https://images.unsplash.com/photo-1584132967334-10e028bd69f7?auto=format&fit=crop&w=600&q=80" }
        ],
        attractions: [
            { id: 10, name: "Udaipur City Palace", description: "Monumental palace complex showcasing Rajasthani architecture.", fee: 250, timings: "09:30 - 17:30", category: "Heritage" },
            { id: 11, name: "Lake Pichola Boat Ride", description: "Romantic boat ride featuring views of Lake Palace and Jag Mandir.", fee: 400, timings: "10:00 - 17:00", category: "Adventure" },
            { id: 12, name: "Sajjangarh Monsoon Palace", description: "Hilltop palace offering panoramic sunset views over the lakes.", fee: 150, timings: "09:00 - 18:00", category: "Heritage" }
        ],
        itineraryTemplates: {
            morning: ["Explore City Palace Museum", "Visit Jagdish Temple", "Walk around Gangaur Ghat"],
            afternoon: ["Boat ride on Lake Pichola", "Lunch at a lake-facing haveli", "Visit Vintage Car Museum"],
            evening: ["Sunset view at Monsoon Palace", "Cultural folk dance show at Bagore Ki Haveli", "Street food at Sukhadia Circle"],
            restaurants: ["Ambrai Restaurant (Lake-side Rajasthani)", "Millets of Mewar (Healthy Traditional)", "Natural View Restaurant"]
        }
    }
};

// Global App State
let state = {
    currentUser: {
        id: "usr-0938",
        name: "Aarav Sharma",
        email: "aarav.sharma@domain.in",
        role: "Traveler", // "Traveler" or "Admin"
        profilePic: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80"
    },
    trips: [
        {
            id: "trip-7842",
            sourceCity: "Bengaluru",
            destinationName: "Munnar",
            startDate: "12/10/2026",
            endDate: "15/10/2026",
            budget: 25000,
            travelers: 2,
            travelStyle: "Relaxed",
            interests: ["Nature", "Hill Stations", "Food"],
            expenses: [
                { id: "exp-1", amount: 11600, category: "Hotel", date: "12/10/2026", description: "2 Nights at Tea Country Resort" },
                { id: "exp-2", amount: 2400, category: "Food", date: "12/10/2026", description: "Traditional Sadhya & Dinners" },
                { id: "exp-3", amount: 3500, category: "Transport", date: "13/10/2026", description: "Car Rental from Kochi Airport" },
                { id: "exp-4", amount: 800, category: "Activities", date: "14/10/2026", description: "National Park tickets + Boating" }
            ],
            journalEntries: [
                { id: "j-1", notes: "Absolutely breathtaking views of the tea gardens. Waking up to the morning mist was magical!", rating: 5, imageUrl: "https://images.unsplash.com/photo-1593693397690-362cb9666fc2?auto=format&fit=crop&w=400&q=80" }
            ],
            status: "Upcoming"
        },
        {
            id: "trip-1102",
            sourceCity: "Mumbai",
            destinationName: "Goa",
            startDate: "01/05/2026",
            endDate: "05/05/2026",
            budget: 35000,
            travelers: 3,
            travelStyle: "Adventure",
            interests: ["Beaches", "Food", "Adventure"],
            expenses: [
                { id: "exp-5", amount: 9000, category: "Hotel", date: "01/05/2026", description: "Cidade de Goa Accommodation" },
                { id: "exp-6", amount: 6500, category: "Food", date: "02/05/2026", description: "Beach shack food & drinks" },
                { id: "exp-7", amount: 4500, category: "Transport", date: "01/05/2026", description: "Scooter rental and petrol" },
                { id: "exp-8", amount: 5000, category: "Shopping", date: "03/05/2026", description: "Spices & souvenirs from market" }
            ],
            journalEntries: [
                { id: "j-2", notes: "Dudhsagar falls was adventurous, loved the jeep ride!", rating: 4, imageUrl: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=400&q=80" }
            ],
            status: "Completed"
        }
    ],
    favorites: [
        { type: "Hotel", name: "Taj Lake Palace", targetId: "10", detail: "Udaipur, Rajasthan" },
        { type: "Attraction", name: "Namdroling Monastery", targetId: "5", detail: "Bylakuppe, Coorg" }
    ],
    selectedDestination: "Munnar", // Default view data loaded
    currentWizardStep: 1,
    tempWizardData: {
        sourceCity: "",
        destination: "Munnar",
        startDate: "",
        endDate: "",
        budget: 20000,
        travelers: 1,
        travelStyle: "Balanced",
        interests: []
    }
};

// Main Routing and View Initialization
document.addEventListener("DOMContentLoaded", () => {
    initApp();
    setupEventListeners();
    renderDashboard();
    renderTripsList();
    renderFavorites();
});

function initApp() {
    // Check dark mode preference
    if (localStorage.getItem("theme") === "dark") {
        document.body.setAttribute("data-theme", "dark");
        const themeBtn = document.getElementById("theme-toggle");
        if (themeBtn) themeBtn.textContent = "☀️ Light Mode";
    }

    // Set default user role display
    const userRoleEl = document.getElementById("current-user-role");
    if (userRoleEl) userRoleEl.textContent = state.currentUser.role;
    const userNameEl = document.getElementById("current-user-name");
    if (userNameEl) userNameEl.textContent = state.currentUser.name;
}

// Simple Router
function navigateTo(sectionId) {
    // Hide all view sections
    document.querySelectorAll(".view-section").forEach(sec => {
        sec.classList.remove("active");
    });
    
    // Deactivate all sidebar items
    document.querySelectorAll(".nav-item").forEach(item => {
        item.classList.remove("active");
    });

    // Show active section
    const activeSection = document.getElementById(sectionId);
    if (activeSection) {
        activeSection.classList.add("active");
    }

    // Highlight active sidebar menu
    const activeNav = document.getElementById(`nav-${sectionId}`);
    if (activeNav) {
        activeNav.classList.add("active");
    }

    // Dynamic setups per screen
    if (sectionId === "dashboard") {
        renderDashboard();
    } else if (sectionId === "hotels") {
        renderHotelsList();
    } else if (sectionId === "attractions") {
        renderAttractionsList();
    } else if (sectionId === "expense") {
        renderExpenseTracker();
    } else if (sectionId === "journal") {
        renderJournal();
    } else if (sectionId === "admin") {
        renderAdminPanel();
    }
}

// Render Traveler Dashboard
function renderDashboard() {
    // Active trip dashboard overview
    const activeTrip = state.trips.find(t => t.status === "Upcoming") || state.trips[0];
    
    if (activeTrip) {
        // Set metrics
        document.getElementById("dash-trip-dest").textContent = activeTrip.destinationName;
        document.getElementById("dash-trip-dates").textContent = `${activeTrip.startDate} - ${activeTrip.endDate}`;
        document.getElementById("dash-total-budget").textContent = `₹${activeTrip.budget.toLocaleString('en-IN')}`;
        
        // Calculate expenses
        const totalExpenses = activeTrip.expenses.reduce((sum, exp) => sum + exp.amount, 0);
        document.getElementById("dash-total-spent").textContent = `₹${totalExpenses.toLocaleString('en-IN')}`;
        
        const remaining = activeTrip.budget - totalExpenses;
        const remainingEl = document.getElementById("dash-remaining-budget");
        remainingEl.textContent = `₹${remaining.toLocaleString('en-IN')}`;
        if (remaining < 0) {
            remainingEl.style.color = "var(--danger)";
        } else {
            remainingEl.style.color = "var(--success)";
        }

        // Stats card computations
        const totalTripsCount = state.trips.length;
        document.getElementById("stat-total-trips").textContent = totalTripsCount;
        
        const allSpent = state.trips.reduce((acc, t) => {
            return acc + t.expenses.reduce((sum, exp) => sum + exp.amount, 0);
        }, 0);
        document.getElementById("stat-all-expenses").textContent = `₹${allSpent.toLocaleString('en-IN')}`;
        
        // Render mini itineraries
        const destInfo = destinationsDb[activeTrip.destinationName];
        const miniItineraryContainer = document.getElementById("dash-mini-itinerary");
        if (miniItineraryContainer && destInfo) {
            miniItineraryContainer.innerHTML = `
                <div class="list-group">
                    <div class="list-group-item">
                        <div>
                            <strong>Morning Activity</strong>
                            <div style="font-size:13px; color:var(--text-secondary);">${destInfo.itineraryTemplates.morning[0]}</div>
                        </div>
                        <span class="badge badge-info">09:00 AM</span>
                    </div>
                    <div class="list-group-item">
                        <div>
                            <strong>Afternoon Recommendation</strong>
                            <div style="font-size:13px; color:var(--text-secondary);">${destInfo.itineraryTemplates.afternoon[0]}</div>
                        </div>
                        <span class="badge badge-info">01:30 PM</span>
                    </div>
                    <div class="list-group-item">
                        <div>
                            <strong>Dining Recommendation</strong>
                            <div style="font-size:13px; color:var(--text-secondary);">${destInfo.itineraryTemplates.restaurants[0]}</div>
                        </div>
                        <span class="badge badge-warning">Lunch/Dinner</span>
                    </div>
                </div>
            `;
        }

        // Render mini expenses list on dashboard
        const miniExpContainer = document.getElementById("dash-recent-expenses");
        if (miniExpContainer) {
            const recent = activeTrip.expenses.slice(-3).reverse();
            miniExpContainer.innerHTML = recent.map(exp => `
                <div class="list-group-item">
                    <div>
                        <strong>${exp.description}</strong>
                        <div style="font-size: 11px; color: var(--text-muted);">${exp.date} (${exp.category})</div>
                    </div>
                    <span style="font-weight:600; color:var(--danger)">-₹${exp.amount}</span>
                </div>
            `).join('') || `<div style="text-align:center; padding:16px; color:var(--text-muted);">No expenses recorded yet.</div>`;
        }

        // Set weather widget
        if (destInfo) {
            document.getElementById("dash-weather-city").textContent = activeTrip.destinationName;
            document.getElementById("dash-weather-temp").textContent = destInfo.weather;
        }
    }
}

// Setup Event Listeners
function setupEventListeners() {
    // Navigation items
    document.querySelectorAll(".nav-item a").forEach(link => {
        link.addEventListener("click", (e) => {
            e.preventDefault();
            const section = link.getAttribute("data-section");
            navigateTo(section);
        });
    });

    // Theme Toggle
    const themeBtn = document.getElementById("theme-toggle");
    if (themeBtn) {
        themeBtn.addEventListener("click", () => {
            const currentTheme = document.body.getAttribute("data-theme");
            if (currentTheme === "dark") {
                document.body.removeAttribute("data-theme");
                localStorage.setItem("theme", "light");
                themeBtn.textContent = "🌙 Dark Mode";
            } else {
                document.body.setAttribute("data-theme", "dark");
                localStorage.setItem("theme", "dark");
                themeBtn.textContent = "☀️ Light Mode";
            }
        });
    }

    // Role Switcher
    const roleToggleBtn = document.getElementById("role-toggle-btn");
    if (roleToggleBtn) {
        roleToggleBtn.addEventListener("click", () => {
            if (state.currentUser.role === "Traveler") {
                state.currentUser.role = "Admin";
                document.getElementById("nav-admin").style.display = "block";
                document.getElementById("role-toggle-btn").textContent = "👩‍💼 Switch to Traveler";
                navigateTo("admin");
            } else {
                state.currentUser.role = "Traveler";
                document.getElementById("nav-admin").style.display = "none";
                document.getElementById("role-toggle-btn").textContent = "🛠️ Switch to Admin";
                navigateTo("dashboard");
            }
            initApp();
        });
    }

    // Wizard Step Navigations
    const wizardForm = document.getElementById("wizard-form");
    if (wizardForm) {
        wizardForm.addEventListener("submit", (e) => {
            e.preventDefault();
            generateItineraryFromWizard();
        });
    }

    // Add Expense Form
    const expenseForm = document.getElementById("add-expense-form");
    if (expenseForm) {
        expenseForm.addEventListener("submit", (e) => {
            e.preventDefault();
            addNewExpense();
        });
    }

    // Add Journal Entry Form
    const journalForm = document.getElementById("add-journal-form");
    if (journalForm) {
        journalForm.addEventListener("submit", (e) => {
            e.preventDefault();
            addJournalEntry();
        });
    }

    // Admin Forms
    const addDestForm = document.getElementById("admin-add-dest-form");
    if (addDestForm) {
        addDestForm.addEventListener("submit", (e) => {
            e.preventDefault();
            adminAddDestination();
        });
    }
}

// Step-wise wizard navigations
function nextWizardStep(stepNum) {
    // Simple verification
    if (stepNum === 2) {
        const source = document.getElementById("wiz-source").value;
        const dest = document.getElementById("wiz-dest").value;
        if (!source || !dest) {
            alert("Please specify both Source City and Destination.");
            return;
        }
        state.tempWizardData.sourceCity = source;
        state.tempWizardData.destination = dest;
    } else if (stepNum === 3) {
        const sDate = document.getElementById("wiz-start").value;
        const eDate = document.getElementById("wiz-end").value;
        const budget = parseInt(document.getElementById("wiz-budget").value) || 20000;
        const travelers = parseInt(document.getElementById("wiz-travelers").value) || 1;
        
        if (!sDate || !eDate) {
            alert("Please select your travel dates.");
            return;
        }
        
        state.tempWizardData.startDate = formatDate(sDate);
        state.tempWizardData.endDate = formatDate(eDate);
        state.tempWizardData.budget = budget;
        state.tempWizardData.travelers = travelers;
    }

    // Update active UI step container
    document.querySelectorAll(".wizard-step-container").forEach(c => c.style.display = "none");
    document.getElementById(`wizard-step-${stepNum}`).style.display = "block";

    // Update badges
    document.querySelectorAll(".wizard-step").forEach((b, idx) => {
        b.classList.remove("active", "completed");
        if (idx + 1 < stepNum) b.classList.add("completed");
        if (idx + 1 === stepNum) b.classList.add("active");
    });
}

function prevWizardStep(stepNum) {
    document.querySelectorAll(".wizard-step-container").forEach(c => c.style.display = "none");
    document.getElementById(`wizard-step-${stepNum}`).style.display = "block";

    document.querySelectorAll(".wizard-step").forEach((b, idx) => {
        b.classList.remove("active", "completed");
        if (idx + 1 < stepNum) b.classList.add("completed");
        if (idx + 1 === stepNum) b.classList.add("active");
    });
}

// Convert native YYYY-MM-DD input date to Indian format DD/MM/YYYY
function formatDate(dateStr) {
    if (!dateStr) return "";
    const parts = dateStr.split('-');
    if (parts.length === 3) {
        return `${parts[2]}/${parts[1]}/${parts[0]}`;
    }
    return dateStr;
}

// Itinerary Generator
function generateItineraryFromWizard() {
    // Collect checkboxes
    const checkedInterests = [];
    document.querySelectorAll("input[name='interests']:checked").forEach(cb => {
        checkedInterests.push(cb.value);
    });

    const styleVal = document.querySelector("input[name='style']:checked")?.value || "Balanced";
    state.tempWizardData.travelStyle = styleVal;
    state.tempWizardData.interests = checkedInterests;

    // Create dynamic new trip in state
    const newTripId = "trip-" + Math.floor(1000 + Math.random() * 9000);
    const newTrip = {
        id: newTripId,
        sourceCity: state.tempWizardData.sourceCity,
        destinationName: state.tempWizardData.destination,
        startDate: state.tempWizardData.startDate,
        endDate: state.tempWizardData.endDate,
        budget: state.tempWizardData.budget,
        travelers: state.tempWizardData.travelers,
        travelStyle: state.tempWizardData.travelStyle,
        interests: state.tempWizardData.interests,
        expenses: [],
        journalEntries: [],
        status: "Upcoming"
    };

    // Auto seed one basic accommodation cost to expenses
    const destDetails = destinationsDb[newTrip.destinationName];
    if (destDetails && destDetails.hotels.length > 0) {
        const mockHotel = destDetails.hotels[0];
        newTrip.expenses.push({
            id: "exp-hotel-auto",
            amount: mockHotel.price * 2,
            category: "Hotel",
            date: newTrip.startDate,
            description: `Auto-recommended: 2 nights stay at ${mockHotel.name}`
        });
    }

    // Push trip
    state.trips.unshift(newTrip);
    state.selectedDestination = newTrip.destinationName;

    // Clear planner wizard form fields
    document.getElementById("wizard-form").reset();
    nextWizardStep(1); // reset step counters to 1 internally

    // Render Itinerary Page
    renderSmartItinerary(newTrip);
    renderTripsList();
    navigateTo("itinerary");
}

function renderSmartItinerary(trip) {
    const dest = trip.destinationName;
    const data = destinationsDb[dest];

    // Set page headings
    document.getElementById("itinerary-title-heading").textContent = `Itinerary: ${trip.sourceCity} to ${dest}`;
    document.getElementById("itinerary-meta-details").textContent = `Dates: ${trip.startDate} - ${trip.endDate} | ${trip.travelers} Traveler(s) | Style: ${trip.travelStyle}`;
    
    // Budget card
    document.getElementById("itinerary-card-budget").textContent = `₹${trip.budget.toLocaleString('en-IN')}`;
    const totalEstCost = trip.expenses.reduce((sum, e) => sum + e.amount, 0) + (data.avgCostPerDay * 3);
    document.getElementById("itinerary-card-est").textContent = `₹${totalEstCost.toLocaleString('en-IN')}`;

    // Fill days
    const daysContainer = document.getElementById("itinerary-days-container");
    daysContainer.innerHTML = "";

    // Parse dates to mock three days
    const days = 3; 
    for (let d = 1; d <= days; d++) {
        const morningAct = data.itineraryTemplates.morning[(d - 1) % data.itineraryTemplates.morning.length];
        const afternoonAct = data.itineraryTemplates.afternoon[(d - 1) % data.itineraryTemplates.afternoon.length];
        const eveningAct = data.itineraryTemplates.evening[(d - 1) % data.itineraryTemplates.evening.length];
        const diningSpot = data.itineraryTemplates.restaurants[(d - 1) % data.itineraryTemplates.restaurants.length];
        
        const dayDiv = document.createElement("div");
        dayDiv.className = "timeline-day";
        dayDiv.innerHTML = `
            <div class="timeline-badge"></div>
            <div class="timeline-day-title">Day ${d} - Exploring ${dest}</div>
            
            <div class="glass-panel activity-card">
                <div class="activity-header">
                    <span class="activity-time">🌅 Morning (09:00 AM)</span>
                    <span class="activity-cost">Est. Cost: ₹250</span>
                </div>
                <h3>${morningAct}</h3>
                <p style="font-size:13px; color:var(--text-secondary); margin-top:4px;">Experience the crisp fresh morning breeze and scenic view landscapes.</p>
                <div style="font-size:12px; color:var(--text-muted); margin-top:8px;">🚗 Travel time: 25 mins from center</div>
            </div>

            <div class="glass-panel activity-card">
                <div class="activity-header">
                    <span class="activity-time">☀️ Afternoon (02:00 PM)</span>
                    <span class="activity-cost">Est. Cost: ₹150</span>
                </div>
                <h3>${afternoonAct}</h3>
                <p style="font-size:13px; color:var(--text-secondary); margin-top:4px;">Guided spice strolls or cultural insight tours showcasing local crafts.</p>
                <div style="font-size:12px; color:var(--text-muted); margin-top:8px;">🚗 Travel time: 15 mins from previous point</div>
            </div>

            <div class="glass-panel activity-card">
                <div class="activity-header">
                    <span class="activity-time">🌇 Evening (06:00 PM)</span>
                    <span class="activity-cost">Est. Cost: Free</span>
                </div>
                <h3>${eveningAct}</h3>
                <p style="font-size:13px; color:var(--text-secondary); margin-top:4px;">Relax and take in a stunning panoramic sunset or local market strolls.</p>
                <div style="font-size:12px; color:var(--text-muted); margin-top:8px;">🍲 Suggested dining: <strong>${diningSpot}</strong></div>
            </div>
        `;
        daysContainer.appendChild(dayDiv);
    }

    // Render interactive map markers
    renderMockMap(dest);
}

// Render interactive maps
function renderMockMap(dest) {
    const mapCanvas = document.getElementById("itinerary-map");
    const data = destinationsDb[dest];
    if (!mapCanvas || !data) return;

    // Reset markers
    mapCanvas.innerHTML = `
        <div style="position:absolute; top:12px; right:12px; background:rgba(0,0,0,0.7); color:white; padding:6px 12px; border-radius:4px; font-size:11px; font-weight:600;">
            📍 Route: ${dest} Active Loop
        </div>
        <div id="map-popup" class="map-card-popup glass-panel">
            <h4 id="popup-title" style="font-size:14px; margin-bottom:4px;">Title</h4>
            <p id="popup-desc" style="font-size:12px; color:var(--text-secondary);">Desc</p>
        </div>
    `;

    // Draw mock markers based on coordinates
    const positions = [
        { top: "30%", left: "40%", title: "Hotel Spot", desc: data.hotels[0].name },
        { top: "55%", left: "25%", title: "Attraction A", desc: data.attractions[0].name },
        { top: "45%", left: "65%", title: "Attraction B", desc: data.attractions[1].name },
        { top: "70%", left: "50%", title: "Recommended Food", desc: data.itineraryTemplates.restaurants[0] }
    ];

    positions.forEach(pos => {
        const marker = document.createElement("div");
        marker.className = "map-marker";
        marker.style.top = pos.top;
        marker.style.left = pos.left;

        marker.addEventListener("click", (e) => {
            const popup = document.getElementById("map-popup");
            document.getElementById("popup-title").textContent = pos.title;
            document.getElementById("popup-desc").textContent = pos.desc;
            popup.style.display = "block";
            popup.style.top = `calc(${pos.top} - 80px)`;
            popup.style.left = `calc(${pos.left} - 100px)`;
            e.stopPropagation();
        });

        mapCanvas.appendChild(marker);
    });

    // Close popup clicking anywhere else
    mapCanvas.addEventListener("click", () => {
        const popup = document.getElementById("map-popup");
        if (popup) popup.style.display = "none";
    });
}

// Render Hotels Recommendation view
function renderHotelsList(filterType = "All") {
    const dest = state.selectedDestination || "Munnar";
    const data = destinationsDb[dest];
    const grid = document.getElementById("hotels-grid");
    if (!grid || !data) return;

    // Filter labels
    document.querySelectorAll(".hotels-filters .filter-btn").forEach(btn => {
        btn.classList.remove("active");
        if (btn.getAttribute("data-filter") === filterType) {
            btn.classList.add("active");
        }
    });

    let filteredHotels = data.hotels;
    if (filterType === "Luxury") {
        filteredHotels = data.hotels.filter(h => h.price > 8000);
    } else if (filterType === "Budget") {
        filteredHotels = data.hotels.filter(h => h.price <= 3000);
    } else if (filterType === "Family") {
        filteredHotels = data.hotels.filter(h => h.amenities.toLowerCase().includes("kids") || h.amenities.toLowerCase().includes("family"));
    }

    grid.innerHTML = filteredHotels.map(h => `
        <div class="glass-panel item-card">
            <div class="item-image-wrapper">
                <img class="item-image" src="${h.imageUrl}" alt="${h.name}">
                <span class="item-tag">${h.rating} ★ Rating</span>
            </div>
            <div class="item-body">
                <h3 class="item-title">${h.name}</h3>
                <div class="item-meta">📍 ${h.distance} km from center</div>
                <div style="font-size: 12px; color: var(--text-secondary); margin-top:4px;">
                    <strong>Amenities:</strong> ${h.amenities}
                </div>
                <div class="item-price">
                    <div>
                        <span style="font-size: 13px; color: var(--text-muted); font-weight: normal;">per night</span>
                        <br>₹${h.price.toLocaleString('en-IN')}
                    </div>
                    <button class="btn btn-primary" onclick="saveToFavorites('Hotel', '${h.id}', '${h.name}')">🤍 Favorite</button>
                </div>
            </div>
        </div>
    `).join('') || `<div style="grid-column: 1/-1; text-align:center; padding:48px; color:var(--text-muted);">No hotels match this filter.</div>`;
}

// Render Attractions
function renderAttractionsList() {
    const dest = state.selectedDestination || "Munnar";
    const data = destinationsDb[dest];
    const grid = document.getElementById("attractions-grid");
    if (!grid || !data) return;

    grid.innerHTML = data.attractions.map(att => `
        <div class="glass-panel item-card" style="padding: 24px;">
            <div style="display:flex; justify-content:space-between; align-items:flex-start; margin-bottom:12px;">
                <span class="badge badge-info">${att.category}</span>
                <span style="font-weight:600; font-size:13px; color:var(--accent);">⏱️ ${att.timings}</span>
            </div>
            <h3 class="item-title" style="font-size:18px; margin-bottom:8px;">${att.name}</h3>
            <p style="font-size: 13px; color: var(--text-secondary); flex-grow:1;">${att.description}</p>
            <div style="display:flex; justify-content:space-between; align-items:center; margin-top:20px; border-top:1px solid var(--glass-border); padding-top:12px;">
                <div>
                    <span style="font-size:11px; color:var(--text-muted);">Entry Fee</span>
                    <div style="font-weight:700; font-size:15px; color:var(--text-primary);">${att.fee === 0 ? "Free Entry" : "₹" + att.fee}</div>
                </div>
                <button class="btn btn-secondary" style="padding:6px 12px; font-size:12px;" onclick="saveToFavorites('Attraction', '${att.id}', '${att.name}')">🤍 Save</button>
            </div>
        </div>
    `).join('');
}

// Favorites management
window.saveToFavorites = function(type, id, name) {
    // Check if already in favorites
    const exists = state.favorites.some(fav => fav.type === type && fav.targetId === id);
    if (exists) {
        alert(`${name} is already saved in your favorites!`);
        return;
    }

    state.favorites.push({
        type: type,
        name: name,
        targetId: id,
        detail: `${state.selectedDestination}, India`
    });

    renderFavorites();
    alert(`Successfully added ${name} to favorites!`);
};

function renderFavorites() {
    const container = document.getElementById("favorites-container");
    if (!container) return;

    container.innerHTML = state.favorites.map(fav => `
        <div class="glass-panel list-group-item" style="padding: 20px;">
            <div>
                <span class="badge ${fav.type === 'Hotel' ? 'badge-info' : 'badge-warning'}" style="margin-bottom:6px;">${fav.type}</span>
                <h4 style="font-family:var(--font-heading); font-size:16px;">${fav.name}</h4>
                <div style="font-size: 12px; color: var(--text-muted); margin-top:2px;">${fav.detail}</div>
            </div>
            <button class="btn btn-danger" style="padding:6px 12px; font-size:12px;" onclick="removeFromFavorites('${fav.type}', '${fav.targetId}')">Remove</button>
        </div>
    `).join('') || `<div style="grid-column: 1/-1; text-align:center; padding:32px; color:var(--text-muted);">No favorites saved yet. Find hotels and attractions to save!</div>`;
}

window.removeFromFavorites = function(type, id) {
    state.favorites = state.favorites.filter(fav => !(fav.type === type && fav.targetId === id));
    renderFavorites();
};

// Expense Tracker Operations
function renderExpenseTracker() {
    const activeTrip = state.trips.find(t => t.status === "Upcoming") || state.trips[0];
    if (!activeTrip) return;

    document.getElementById("expense-trip-title").textContent = `Trip to ${activeTrip.destinationName}`;
    document.getElementById("expense-trip-dates").textContent = `${activeTrip.startDate} - ${activeTrip.endDate}`;
    
    // Calculations
    const totalBudget = activeTrip.budget;
    const totalSpent = activeTrip.expenses.reduce((sum, exp) => sum + exp.amount, 0);
    const remaining = totalBudget - totalSpent;

    document.getElementById("exp-budget-value").textContent = `₹${totalBudget.toLocaleString('en-IN')}`;
    document.getElementById("exp-spent-value").textContent = `₹${totalSpent.toLocaleString('en-IN')}`;
    
    const remainingEl = document.getElementById("exp-remaining-value");
    remainingEl.textContent = `₹${remaining.toLocaleString('en-IN')}`;
    if (remaining < 0) {
        remainingEl.style.color = "var(--danger)";
    } else {
        remainingEl.style.color = "var(--success)";
    }

    // Update circular progress gauge (SVG)
    const strokeDashOffset = document.getElementById("gauge-circle");
    if (strokeDashOffset) {
        const percent = Math.min(Math.round((totalSpent / totalBudget) * 100), 100);
        document.getElementById("gauge-percentage").textContent = `${percent}%`;
        
        // Circumference is 2 * pi * r = 2 * 3.14159 * 70 = 439.8
        const circumference = 440;
        const offset = circumference - (percent / 100) * circumference;
        strokeDashOffset.style.strokeDasharray = `${circumference} ${circumference}`;
        strokeDashOffset.style.strokeDashoffset = offset;
        
        // Dynamically color warning levels
        if (percent > 90) {
            strokeDashOffset.style.stroke = "var(--danger)";
        } else if (percent > 70) {
            strokeDashOffset.style.stroke = "var(--warning)";
        } else {
            strokeDashOffset.style.stroke = "var(--primary)";
        }
    }

    // Render detailed transaction logs
    const logsContainer = document.getElementById("expense-logs");
    if (logsContainer) {
        logsContainer.innerHTML = activeTrip.expenses.map(exp => {
            let col = "var(--primary)";
            if (exp.category === "Food") col = "var(--accent)";
            else if (exp.category === "Transport") col = "#10B981";
            else if (exp.category === "Shopping") col = "#8B5CF6";
            
            return `
                <div class="expense-item">
                    <div class="expense-item-meta">
                        <div class="expense-category-indicator" style="background-color: ${col}"></div>
                        <div>
                            <strong>${exp.description}</strong>
                            <div style="font-size:11px; color:var(--text-muted);">${exp.date} &bull; ${exp.category}</div>
                        </div>
                    </div>
                    <span style="font-weight:700; color:var(--text-primary);">₹${exp.amount.toLocaleString('en-IN')}</span>
                </div>
            `;
        }).join('') || `<div style="text-align:center; padding:32px; color:var(--text-muted);">No expenses recorded yet. Adding expenses helps keep track!</div>`;
    }

    // Render Dynamic SVG Bar Chart
    renderExpenseChart(activeTrip.expenses);
}

function renderExpenseChart(expenses) {
    const chartContainer = document.getElementById("expense-bar-chart");
    if (!chartContainer) return;

    // Categories accumulation
    const categoryTotals = {
        "Hotel": 0, "Food": 0, "Transport": 0, "Shopping": 0, "Activities": 0
    };

    expenses.forEach(exp => {
        if (categoryTotals[exp.category] !== undefined) {
            categoryTotals[exp.category] += exp.amount;
        } else {
            categoryTotals["Activities"] += exp.amount; // fallback
        }
    });

    const maxAmt = Math.max(...Object.values(categoryTotals), 1000);

    chartContainer.innerHTML = Object.entries(categoryTotals).map(([cat, amt]) => {
        const heightPercent = Math.min((amt / maxAmt) * 100, 100);
        return `
            <div class="chart-bar-wrapper">
                <div class="chart-bar" style="height: ${heightPercent}%;" data-tooltip="${cat}: ₹${amt.toLocaleString('en-IN')}"></div>
                <div class="chart-label">${cat}</div>
            </div>
        `;
    }).join('');
}

function addNewExpense() {
    const desc = document.getElementById("exp-desc").value;
    const amt = parseInt(document.getElementById("exp-amount").value);
    const cat = document.getElementById("exp-cat").value;
    const date = document.getElementById("exp-date").value;

    if (!desc || !amt || !date) {
        alert("Please complete all expense fields.");
        return;
    }

    const activeTrip = state.trips.find(t => t.status === "Upcoming") || state.trips[0];
    if (activeTrip) {
        activeTrip.expenses.push({
            id: "exp-" + Date.now(),
            amount: amt,
            category: cat,
            date: formatDate(date),
            description: desc
        });

        // Reset
        document.getElementById("add-expense-form").reset();
        
        // Refresh Expense Tracker and Dashboard
        renderExpenseTracker();
        renderDashboard();
    }
}

// Travel Journal Operations
function renderJournal() {
    const activeTrip = state.trips.find(t => t.status === "Upcoming") || state.trips[0];
    const journalWall = document.getElementById("journal-photo-wall");
    const textLogs = document.getElementById("journal-notes-logs");
    
    if (!activeTrip || !journalWall || !textLogs) return;

    // Photos
    journalWall.innerHTML = activeTrip.journalEntries.map(j => `
        <div class="journal-photo-card glass-panel">
            <img src="${j.imageUrl}" alt="Journal Image">
            <div class="journal-photo-overlay">Rating: ${j.rating}/5</div>
        </div>
    `).join('') || `<div style="text-align:center; padding:16px; color:var(--text-muted);">No images uploaded yet. Upload memories below!</div>`;

    // Notes
    textLogs.innerHTML = activeTrip.journalEntries.map(j => `
        <div class="glass-panel" style="padding:16px; margin-bottom:12px; background:rgba(255,255,255,0.4);">
            <div style="font-size:11px; color:var(--text-muted); display:flex; justify-content:space-between; margin-bottom:6px;">
                <span>📅 Memory Log</span>
                <span>Rating: ${'★'.repeat(j.rating)}</span>
            </div>
            <p style="font-size:13px; color:var(--text-secondary); font-style:italic;">"${j.notes}"</p>
        </div>
    `).join('') || `<div style="text-align:center; padding:16px; color:var(--text-muted);">No notes recorded. Write down your memories below!</div>`;
}

function addJournalEntry() {
    const notes = document.getElementById("jou-notes").value;
    const rating = parseInt(document.getElementById("jou-rating").value) || 5;
    const photo = document.getElementById("jou-photo").value || "https://images.unsplash.com/photo-1593693397690-362cb9666fc2?auto=format&fit=crop&w=400&q=80";

    if (!notes) {
        alert("Please write down some thoughts first!");
        return;
    }

    const activeTrip = state.trips.find(t => t.status === "Upcoming") || state.trips[0];
    if (activeTrip) {
        activeTrip.journalEntries.push({
            id: "j-" + Date.now(),
            notes: notes,
            rating: rating,
            imageUrl: photo
        });

        // Reset
        document.getElementById("add-journal-form").reset();
        
        // Refresh journal view
        renderJournal();
    }
}

// Render Trips Directory (History & Upcoming list)
function renderTripsList() {
    const container = document.getElementById("trips-list-container");
    if (!container) return;

    container.innerHTML = state.trips.map(trip => `
        <div class="glass-panel" style="padding:24px; margin-bottom:16px;">
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:12px;">
                <div>
                    <span class="badge ${trip.status === 'Upcoming' ? 'badge-success' : 'badge-info'}">${trip.status}</span>
                    <h3 style="font-family:var(--font-heading); margin-top:4px;">${trip.sourceCity} to ${trip.destinationName}</h3>
                </div>
                <button class="btn btn-secondary" onclick="viewTripItinerary('${trip.id}')">View Details</button>
            </div>
            <div style="display:grid; grid-template-columns: repeat(3, 1fr); gap:12px; font-size:13px; color:var(--text-secondary);">
                <div>📅 <strong>Dates:</strong> ${trip.startDate} - ${trip.endDate}</div>
                <div>💼 <strong>Style:</strong> ${trip.travelStyle}</div>
                <div>₹ <strong>Budget:</strong> ₹${trip.budget.toLocaleString('en-IN')}</div>
            </div>
        </div>
    `).join('');
}

window.viewTripItinerary = function(tripId) {
    const trip = state.trips.find(t => t.id === tripId);
    if (trip) {
        state.selectedDestination = trip.destinationName;
        renderSmartItinerary(trip);
        navigateTo("itinerary");
    }
};

// Admin Operations
function renderAdminPanel() {
    // Render destinations table
    const destBody = document.getElementById("admin-dest-table-body");
    if (destBody) {
        destBody.innerHTML = Object.entries(destioListMock()).map(([name, data]) => `
            <tr>
                <td><strong>${name}</strong></td>
                <td>${data.state}</td>
                <td>₹${data.avgCostPerDay}/day</td>
                <td>${data.hotelsCount} Hotels</td>
                <td>${data.attractionsCount} Attractions</td>
                <td>
                    <button class="btn btn-secondary" style="padding:4px 8px; font-size:11px;" onclick="adminEditDest('${name}')">Edit</button>
                </td>
            </tr>
        `).join('');
    }

    // Seeder Metrics Chart using pure SVG
    const reportsGrid = document.getElementById("admin-reports-summary");
    if (reportsGrid) {
        reportsGrid.innerHTML = `
            <div class="glass-panel" style="padding:16px;">
                <h4 style="font-size:14px; margin-bottom:8px;">Booking Analytics</h4>
                <div style="height:120px; display:flex; align-items:flex-end; gap:8px;">
                    <div style="flex-grow:1; background:var(--primary); height:85%; border-radius:3px; text-align:center; color:white; font-size:10px; padding-top:4px;">Goa (85)</div>
                    <div style="flex-grow:1; background:var(--primary); height:60%; border-radius:3px; text-align:center; color:white; font-size:10px; padding-top:4px;">Munnar (60)</div>
                    <div style="flex-grow:1; background:var(--primary); height:45%; border-radius:3px; text-align:center; color:white; font-size:10px; padding-top:4px;">Coorg (45)</div>
                    <div style="flex-grow:1; background:var(--primary); height:30%; border-radius:3px; text-align:center; color:white; font-size:10px; padding-top:4px;">Udaipur (30)</div>
                </div>
            </div>
        `;
    }
}

function destioListMock() {
    const list = {};
    Object.entries(destinationsDb).forEach(([name, data]) => {
        list[name] = {
            state: data.state,
            avgCostPerDay: data.avgCostPerDay,
            hotelsCount: data.hotels.length,
            attractionsCount: data.attractions.length
        };
    });
    return list;
}

function adminAddDestination() {
    const name = document.getElementById("adm-dest-name").value;
    const stateVal = document.getElementById("adm-dest-state").value;
    const desc = document.getElementById("adm-dest-desc").value;
    const cost = parseInt(document.getElementById("adm-dest-cost").value) || 3000;

    if (!name || !stateVal || !desc) {
        alert("Please complete destination name, state, and description.");
        return;
    }

    if (destinationsDb[name]) {
        alert("Destination already exists.");
        return;
    }

    // Seed destination structure
    destinationsDb[name] = {
        state: stateVal,
        description: desc,
        imageUrl: "https://images.unsplash.com/photo-1593693397690-362cb9666fc2?auto=format&fit=crop&w=800&q=80",
        latitude: 15.0, longitude: 75.0,
        avgCostPerDay: cost,
        weather: "25°C - Sunny",
        hotels: [
            { id: Date.now(), name: `${name} Gateway Resort`, rating: 4.5, price: 4500, amenities: "WiFi, Breakfast, Parking", distance: 2.0, imageUrl: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=600&q=80" }
        ],
        attractions: [
            { id: Date.now() + 1, name: `Scenic Spot in ${name}`, description: "Fabulous viewpoint beloved by visitors.", fee: 50, timings: "08:00 - 18:00", category: "Nature" }
        ],
        itineraryTemplates: {
            morning: [`Morning stroll around ${name}`],
            afternoon: [`Sightseeing tour in ${name} central gardens`],
            evening: [`Sunset views and dining in ${name} village`],
            restaurants: [`Local heritage diner`]
        }
    };

    // Reset admin form
    document.getElementById("admin-add-dest-form").reset();

    // Re-render
    renderAdminPanel();
    alert(`Successfully added ${name} to Database.`);
}

window.adminEditDest = function(name) {
    const d = destinationsDb[name];
    if (d) {
        document.getElementById("adm-dest-name").value = name;
        document.getElementById("adm-dest-state").value = d.state;
        document.getElementById("adm-dest-desc").value = d.description;
        document.getElementById("adm-dest-cost").value = d.avgCostPerDay;
        alert(`Loaded details of ${name}. Edit fields and submit to save updates.`);
    }
};
