// ================================
// HealthGuard.ai Main Script
// ================================


// ------------------------------
// Theme Toggle
// ------------------------------
const themeToggle = document.getElementById("theme-toggle");
const body = document.body;

const currentTheme = localStorage.getItem("theme") || "light";
body.classList.add(currentTheme);

updateThemeButton();

if (themeToggle) {
    themeToggle.addEventListener("click", () => {

        if (body.classList.contains("light")) {
            body.classList.replace("light", "dark");
            localStorage.setItem("theme", "dark");
        } else {
            body.classList.replace("dark", "light");
            localStorage.setItem("theme", "light");
        }

        updateThemeButton();
    });
}

function updateThemeButton() {
    if (!themeToggle) return;

    if (body.classList.contains("dark")) {
        themeToggle.textContent = "☀️";
    } else {
        themeToggle.textContent = "🌙";
    }
}


// ------------------------------
// Language Selection
// ------------------------------
const languageButtons = document.querySelectorAll(".language-btn");
const languageOverlay = document.getElementById("language-overlay");

function setLanguage(lang) {

localStorage.setItem("language", lang);

document.querySelectorAll("[data-i18n]").forEach(element => {

const key = element.getAttribute("data-i18n");

if(translations[lang][key]){
element.textContent = translations[lang][key];
}

});

}

languageButtons.forEach(button => {

button.addEventListener("click", () => {

const lang = button.getAttribute("data-lang");

setLanguage(lang);

languageOverlay.style.display = "none";

});

});

window.addEventListener("DOMContentLoaded", () => {

const savedLang = localStorage.getItem("language") || "en";

setLanguage(savedLang);

});

// ------------------------------
// Smooth Scrolling
// ------------------------------
document.querySelectorAll('a[href^="#"]').forEach(anchor => {

    anchor.addEventListener("click", function (e) {

        e.preventDefault();

        const target = document.querySelector(this.getAttribute("href"));

        if (target) {
            target.scrollIntoView({
                behavior: "smooth"
            });
        }

    });

});


// ------------------------------
// Scroll Animation
// ------------------------------
const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.style.opacity = "1";
            entry.target.style.transform = "translateY(0)";

        }

    });

}, { threshold: 0.1 });


document.querySelectorAll(".feature-card").forEach(card => {

    card.style.opacity = "0";
    card.style.transform = "translateY(20px)";
    card.style.transition = "0.6s";

    observer.observe(card);

});


// ------------------------------
// Emergency Button
// ------------------------------
function showEmergency() {

    alert("🚑 Emergency Contacted!\nNearest Hospital: City General Hospital (2.3 km)");

}


// ------------------------------
// AI Placeholder Functions
// ------------------------------
function analyzeSymptoms(symptoms) {

    const diseases = ["Common Cold", "Flu", "Allergy"];

    return diseases[Math.floor(Math.random() * diseases.length)];

}


function predictRisk(data) {

    return Math.random() > 0.5 ? "Low Risk" : "Medium Risk";

}


function analyzeWound(image) {

    return {
        severity: "Moderate",
        suggestion: "Clean wound and apply antiseptic."
    };

}


// Export
window.HealthGuard = {

    showEmergency,
    analyzeSymptoms,
    predictRisk,
    analyzeWound

};


// ------------------------------
// Counter Animation
// ------------------------------
function animateCounters() {

    const counters = document.querySelectorAll(".highlight-number");

    counters.forEach(counter => {

        const target = parseInt(counter.dataset.target);
        let current = 0;

        const update = () => {

            current += target / 200;

            if (current < target) {

                counter.textContent = Math.floor(current);

                requestAnimationFrame(update);

            } else {

                counter.textContent = target;

            }

        };

        const obs = new IntersectionObserver(entries => {

            if (entries[0].isIntersecting) {

                update();
                obs.disconnect();

            }

        });

        obs.observe(counter);

    });

}

document.addEventListener("DOMContentLoaded", animateCounters);


// ------------------------------
// Hospital Finder
// ------------------------------
function initializeHospitalFinder() {

    const stateSelect = document.getElementById("state-select");
    const districtSelect = document.getElementById("district-select");
    const hospitalSelect = document.getElementById("hospital-select");
    const specializationSelect = document.getElementById("specialization-select");
    const searchBtn = document.getElementById("search-btn");
    const currentLocationBtn = document.getElementById("current-location-btn");
    const clearFiltersBtn = document.getElementById("clear-filters-btn");
    const sortSelect = document.getElementById("sort-select");
    const resultsSection = document.getElementById("results-section");
    const loadingIndicator = document.getElementById("loading-indicator");
    const noResults = document.getElementById("no-results");
    const resultsCount = document.getElementById("results-count");

    let hospitalsData = [];
    let filteredHospitals = [];

    if (!stateSelect) return;

    // Initialize data
    const hospitalData = getHospitalData();

    // Populate state dropdown
    populateStateSelect(stateSelect, hospitalData);

    // Event listeners
    stateSelect.addEventListener("change", () => {
        const selectedState = stateSelect.value;
        populateDistrictSelect(districtSelect, hospitalData, selectedState);
        hospitalSelect.disabled = true;
        hospitalSelect.innerHTML = '<option value="">Select Hospital</option>';
        checkAndPerformAutoSearch();
    });

    districtSelect.addEventListener("change", () => {
        const selectedState = stateSelect.value;
        const selectedDistrict = districtSelect.value;
        populateHospitalSelect(hospitalSelect, hospitalData, selectedState, selectedDistrict);
        checkAndPerformAutoSearch();
    });

    specializationSelect.addEventListener("change", () => {
        checkAndPerformAutoSearch();
    });

    searchBtn.addEventListener("click", () => {
        performSearch();
    });

    currentLocationBtn.addEventListener("click", () => {
        useCurrentLocation();
    });

    clearFiltersBtn.addEventListener("click", () => {
        clearAllFilters();
    });

    sortSelect.addEventListener("change", () => {
        sortAndDisplayHospitals(filteredHospitals);
    });

    function checkAndPerformAutoSearch() {
        const selectedState = stateSelect.value;
        const selectedDistrict = districtSelect.value;
        const selectedSpecialization = specializationSelect.value;

        // Auto-search when state, district, and specialization are all selected
        if (selectedState && selectedDistrict && selectedSpecialization) {
            performSearch();
        }
    }

    function populateStateSelect(select, data) {
        select.innerHTML = '<option value="">Select State</option>';
        Object.keys(data.states).forEach(state => {
            const option = document.createElement("option");
            option.value = state;
            option.textContent = state;
            select.appendChild(option);
        });
    }

    function populateDistrictSelect(select, data, state) {
        select.innerHTML = '<option value="">Select District/City</option>';
        if (state && data.states[state]) {
            select.disabled = false;
            data.states[state].forEach(district => {
                const option = document.createElement("option");
                option.value = district;
                option.textContent = district;
                select.appendChild(option);
            });
        } else {
            select.disabled = true;
        }
    }

    function populateHospitalSelect(select, data, state, district) {
        select.innerHTML = '<option value="">Select Hospital</option>';
        if (state && district && data.hospitals[district]) {
            select.disabled = false;
            data.hospitals[district].forEach(hospital => {
                const option = document.createElement("option");
                option.value = hospital.name;
                option.textContent = hospital.name;
                select.appendChild(option);
            });
        } else {
            select.disabled = true;
        }
    }

    function performSearch() {
        const selectedState = stateSelect.value;
        const selectedDistrict = districtSelect.value;
        const selectedHospital = hospitalSelect.value;
        const selectedSpecialization = specializationSelect.value;

        // Show loading
        loadingIndicator.style.display = "block";
        resultsSection.style.display = "none";
        noResults.style.display = "none";

        // Simulate API call delay
        setTimeout(() => {
            filteredHospitals = filterHospitals(hospitalData, selectedState, selectedDistrict, selectedHospital, selectedSpecialization);
            sortAndDisplayHospitals(filteredHospitals);

            loadingIndicator.style.display = "none";

            if (filteredHospitals.length > 0) {
                resultsSection.style.display = "block";
            } else {
                noResults.style.display = "block";
            }
        }, 1000);
    }

    function filterHospitals(data, state, district, hospital, specialization) {
        let filtered = [];

        // If no filters selected, show all hospitals
        if (!state && !district && !hospital && !specialization) {
            Object.values(data.hospitals).forEach(districtHospitals => {
                filtered = filtered.concat(districtHospitals);
            });
            return filtered;
        }

        // Filter by state and district
        if (state && district && data.hospitals[district]) {
            filtered = data.hospitals[district].filter(h => {
                if (hospital && h.name !== hospital) return false;
                if (specialization && !h.specializations.includes(specialization)) return false;
                return true;
            });
        } else if (state) {
            // Filter by state only
            data.states[state].forEach(dist => {
                if (data.hospitals[dist]) {
                    data.hospitals[dist].forEach(h => {
                        if (!hospital || h.name === hospital) {
                            if (!specialization || h.specializations.includes(specialization)) {
                                filtered.push(h);
                            }
                        }
                    });
                }
            });
        } else if (specialization) {
            // Filter by specialization only
            Object.values(data.hospitals).forEach(districtHospitals => {
                districtHospitals.forEach(h => {
                    if (h.specializations.includes(specialization)) {
                        filtered.push(h);
                    }
                });
            });
        }

        return filtered;
    }

    function sortAndDisplayHospitals(hospitals) {
        const sortBy = sortSelect.value;
        const sorted = [...hospitals].sort((a, b) => {
            switch (sortBy) {
                case "distance":
                    return a.distance - b.distance;
                case "rating":
                    return b.rating - a.rating;
                case "name":
                    return a.name.localeCompare(b.name);
                default:
                    return 0;
            }
        });

        displayHospitals(sorted);
        resultsCount.textContent = sorted.length;
    }

    function useCurrentLocation() {
        if (navigator.geolocation) {
            currentLocationBtn.textContent = "📍 Getting Location...";
            currentLocationBtn.disabled = true;

            navigator.geolocation.getCurrentPosition(
                (position) => {
                    // Simulate finding nearby hospitals based on location
                    performSearch();
                    currentLocationBtn.textContent = "📍 Use Current Location";
                    currentLocationBtn.disabled = false;
                },
                (error) => {
                    alert("Unable to get your location. Please select location manually.");
                    currentLocationBtn.textContent = "📍 Use Current Location";
                    currentLocationBtn.disabled = false;
                }
            );
        } else {
            alert("Geolocation is not supported by this browser.");
        }
    }

    function clearAllFilters() {
        stateSelect.value = "";
        districtSelect.value = "";
        districtSelect.disabled = true;
        hospitalSelect.value = "";
        hospitalSelect.disabled = true;
        specializationSelect.value = "";
        sortSelect.value = "distance";
        resultsSection.style.display = "none";
        noResults.style.display = "none";
    }
}


// ------------------------------
// Generate Fake Hospitals
// ------------------------------
function generateHospitals() {

    const hospitals = [];

    for (let i = 0; i < 6; i++) {

        hospitals.push({

            name: getRandomHospitalName(),
            address: getRandomAddress(),
            phone: getRandomPhone(),
            rating: (Math.random() * 2 + 3).toFixed(1),
            distance: (Math.random() * 10).toFixed(1)

        });

    }

    return hospitals;

}


// ------------------------------
// Display Hospitals
// ------------------------------
function displayHospitals(hospitals) {

    const container = document.getElementById("hospitals-list");

    if (!container) return;

    container.innerHTML = "";

    hospitals.forEach(h => {

        const div = document.createElement("div");

        div.className = "hospital-card";

        const specializationsText = h.specializations.slice(0, 3).join(", ") + (h.specializations.length > 3 ? "..." : "");

        div.innerHTML = `
            <div class="hospital-header">
                <div class="hospital-name">${h.name}</div>
                <div class="hospital-rating">⭐ ${h.rating}</div>
            </div>
            <div class="hospital-info">
                <p>📍 ${h.address}</p>
                <p>📏 ${h.distance} km away</p>
                <p>📞 ${h.phone}</p>
                <p>🏥 ${h.type}</p>
            </div>
            <div class="hospital-specializations">
                <strong>Specializations:</strong> ${specializationsText}
            </div>
            <div class="hospital-actions">
                <button class="btn secondary" onclick="viewHospitalDetails('${h.name}')">View Details</button>
                <button class="btn primary" onclick="getDirections('${h.name}')">Get Directions</button>
                <button class="btn outline" onclick="bookAppointment('${h.name}')">Book Appointment</button>
            </div>
        `;

        container.appendChild(div);

    });

}


// ------------------------------
// Hospital Data
// ------------------------------
function getHospitalData() {
    return {
        states: {
            'Maharashtra': ['Mumbai', 'Pune', 'Nagpur', 'Thane'],
            'Karnataka': ['Bangalore', 'Mysore', 'Mangalore', 'Hubli'],
            'Tamil Nadu': ['Chennai', 'Coimbatore', 'Madurai', 'Tiruchirappalli'],
            'Delhi': ['New Delhi', 'North Delhi', 'South Delhi', 'East Delhi'],
            'Uttar Pradesh': ['Lucknow', 'Kanpur', 'Agra', 'Varanasi'],
            'Andhra Pradesh': ['Hyderabad', 'Vijayawada', 'Visakhapatnam'],
            'Kerala': ['Thiruvananthapuram', 'Kochi', 'Kozhikode'],
            'Telangana': ['Hyderabad', 'Warangal', 'Karimnagar'],
            'Gujarat': ['Ahmedabad', 'Surat', 'Vadodara'],
            'Rajasthan': ['Jaipur', 'Jodhpur', 'Udaipur'],
            'Punjab': ['Chandigarh', 'Ludhiana', 'Amritsar'],
            'Haryana': ['Gurugram', 'Faridabad', 'Panipat'],
            'Madhya Pradesh': ['Bhopal', 'Indore', 'Jabalpur'],
            'West Bengal': ['Kolkata', 'Howrah', 'Durgapur']
        },
        hospitals: {
            'Mumbai': [
                {
                    name: 'Lilavati Hospital',
                    address: 'Bandra West, Mumbai, Maharashtra 400050',
                    phone: '+91-22-2675-1000',
                    rating: 4.5,
                    distance: 2.3,
                    type: 'Multi-Specialty Hospital',
                    specializations: ['cardiology', 'neurology', 'orthopedics', 'oncology', 'gynecology']
                },
                {
                    name: 'Kokilaben Dhirubhai Ambani Hospital',
                    address: 'Rao Saheb Acharya Rd, Mumbai, Maharashtra 400053',
                    phone: '+91-22-3099-9999',
                    rating: 4.7,
                    distance: 4.1,
                    type: 'Super Specialty Hospital',
                    specializations: ['oncology', 'cardiology', 'neurology', 'orthopedics', 'urology']
                },
                {
                    name: 'Jaslok Hospital',
                    address: '15, Dr G Deshmukh Marg, Mumbai, Maharashtra 400026',
                    phone: '+91-22-6657-3010',
                    rating: 4.4,
                    distance: 3.8,
                    type: 'Multi-Specialty Hospital',
                    specializations: ['cardiology', 'neurology', 'orthopedics', 'dermatology', 'psychiatry']
                }
            ],
            'Pune': [
                {
                    name: 'Ruby Hall Clinic',
                    address: '40, Sasoon Road, Pune, Maharashtra 411001',
                    phone: '+91-20-2616-0101',
                    rating: 4.3,
                    distance: 1.5,
                    type: 'Multi-Specialty Hospital',
                    specializations: ['cardiology', 'neurology', 'orthopedics', 'endocrinology', 'ophthalmology']
                },
                {
                    name: 'Sahyadri Hospital',
                    address: 'Plot No. 30-C, Erandwane, Pune, Maharashtra 411004',
                    phone: '+91-20-6721-3000',
                    rating: 4.2,
                    distance: 2.7,
                    type: 'Super Specialty Hospital',
                    specializations: ['cardiology', 'neurology', 'orthopedics', 'oncology', 'urology']
                },
                {
                    name: 'Deenanath Mangeshkar Hospital',
                    address: 'Near Mhatre Bridge, Erandwane, Pune, Maharashtra 411004',
                    phone: '+91-20-4910-7100',
                    rating: 4.1,
                    distance: 3.2,
                    type: 'Multi-Specialty Hospital',
                    specializations: ['cardiology', 'neurology', 'orthopedics', 'nephrology', 'pulmonology']
                }
            ],
            'Bangalore': [
                {
                    name: 'Manipal Hospital',
                    address: '98, HAL Airport Rd, Bangalore, Karnataka 560017',
                    phone: '+91-80-2502-4444',
                    rating: 4.6,
                    distance: 5.2,
                    type: 'Multi-Specialty Hospital',
                    specializations: ['cardiology', 'neurology', 'orthopedics', 'oncology', 'gynecology']
                },
                {
                    name: 'Apollo Hospital',
                    address: '154/11, Bannerghatta Road, Bangalore, Karnataka 560076',
                    phone: '+91-80-2630-4050',
                    rating: 4.4,
                    distance: 8.1,
                    type: 'Super Specialty Hospital',
                    specializations: ['cardiology', 'neurology', 'orthopedics', 'urology', 'dermatology']
                },
                {
                    name: 'Fortis Hospital',
                    address: '14, Cunningham Road, Bangalore, Karnataka 560052',
                    phone: '+91-80-4199-4444',
                    rating: 4.3,
                    distance: 6.8,
                    type: 'Multi-Specialty Hospital',
                    specializations: ['cardiology', 'neurology', 'orthopedics', 'psychiatry', 'endocrinology']
                }
            ],
            'Chennai': [
                {
                    name: 'Apollo Hospitals',
                    address: '21, Greams Lane, Chennai, Tamil Nadu 600006',
                    phone: '+91-44-2829-3333',
                    rating: 4.5,
                    distance: 3.4,
                    type: 'Super Specialty Hospital',
                    specializations: ['cardiology', 'neurology', 'orthopedics', 'oncology', 'urology']
                },
                {
                    name: 'Global Health City',
                    address: '439, Cheran Nagar, Chennai, Tamil Nadu 600100',
                    phone: '+91-44-4477-7000',
                    rating: 4.4,
                    distance: 12.7,
                    type: 'Multi-Specialty Hospital',
                    specializations: ['cardiology', 'neurology', 'orthopedics', 'gynecology', 'dermatology']
                },
                {
                    name: 'MIOT International',
                    address: '4/112, Mount Poonamalle Road, Chennai, Tamil Nadu 600089',
                    phone: '+91-44-4200-2288',
                    rating: 4.3,
                    distance: 9.2,
                    type: 'Super Specialty Hospital',
                    specializations: ['cardiology', 'neurology', 'orthopedics', 'nephrology', 'pulmonology']
                }
            ],
            'New Delhi': [
                {
                    name: 'All India Institute of Medical Sciences',
                    address: 'Ansari Nagar, New Delhi, Delhi 110029',
                    phone: '+91-11-2658-8500',
                    rating: 4.8,
                    distance: 7.3,
                    type: 'Super Specialty Hospital',
                    specializations: ['cardiology', 'neurology', 'orthopedics', 'oncology', 'nephrology']
                },
                {
                    name: 'Max Super Speciality Hospital',
                    address: '1,2, Press Enclave Road, Saket, New Delhi, Delhi 110017',
                    phone: '+91-11-2651-5050',
                    rating: 4.5,
                    distance: 8.9,
                    type: 'Super Specialty Hospital',
                    specializations: ['cardiology', 'neurology', 'orthopedics', 'urology', 'dermatology']
                },
                {
                    name: 'Fortis Escorts Heart Institute',
                    address: 'Okhla Road, New Delhi, Delhi 110025',
                    phone: '+91-11-4713-5000',
                    rating: 4.6,
                    distance: 6.1,
                    type: 'Heart Hospital',
                    specializations: ['cardiology', 'cardiac-surgery', 'vascular-surgery']
                }
            ]
            // Add more cities and hospitals as needed
        }
    };
}


// ------------------------------
// Hospital Actions
// ------------------------------
function viewHospitalDetails(hospitalName) {
    alert(`🏥 ${hospitalName}\n\nDetailed information about ${hospitalName} would be displayed here, including:\n• Full list of specializations\n• Doctor profiles\n• Facilities and services\n• Patient reviews\n• Operating hours`);
}

function getDirections(hospitalName) {
    alert(`🗺️ Getting directions to ${hospitalName}\n\nThis would open Google Maps or your preferred navigation app with directions to the hospital.`);
}

function bookAppointment(hospitalName) {
    // Redirect to appointment page with hospital pre-selected
    window.location.href = `appointment.html?hospital=${encodeURIComponent(hospitalName)}`;
}


// Start hospital finder
document.addEventListener("DOMContentLoaded", () => {

    initializeHospitalFinder();

});