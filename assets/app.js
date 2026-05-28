/* ==========================================================================
   BHUSHAN LAB - COMPREHENSIVE CORE LOGIC & STATE ENGINE
   ========================================================================== */

// --------------------------------------------------------------------------
// 1. DEFAULT GLOBAL STATE SEEDS (MOCK DATABASE)
// --------------------------------------------------------------------------
const INITIAL_TESTS = [
    {
        id: "T-01",
        name: "Complete Blood Count (CBC)",
        category: "Popular Tests",
        price: 299,
        discountPrice: 249,
        tat: "12 Hours",
        parametersCount: 18,
        prep: "No fasting required. Collect any time."
    },
    {
        id: "T-02",
        name: "Diabetes Care Profile (HbA1c + Sugar)",
        category: "Diabetes Care",
        price: 599,
        discountPrice: 399,
        tat: "8 Hours",
        parametersCount: 2,
        prep: "10-12 hours fasting required before collection."
    },
    {
        id: "T-03",
        name: "Lipid Profile (Cholesterol Panel)",
        category: "Heart Health",
        price: 699,
        discountPrice: 499,
        tat: "12 Hours",
        parametersCount: 5,
        prep: "12 hours fasting required. Water is allowed."
    },
    {
        id: "T-04",
        name: "Thyroid Profile (T3, T4, TSH)",
        category: "Popular Tests",
        price: 499,
        discountPrice: 349,
        tat: "12 Hours",
        parametersCount: 3,
        prep: "Fasting recommended but not mandatory."
    },
    {
        id: "T-05",
        name: "Comprehensive Full Body Checkup",
        category: "Full Body Packages",
        price: 1999,
        discountPrice: 999,
        tat: "24 Hours",
        parametersCount: 64,
        prep: "12 hours overnight fasting is highly mandatory."
    },
    {
        id: "T-06",
        name: "Cardiac Screen (ECG + Lipids)",
        category: "Heart Health",
        price: 1199,
        discountPrice: 899,
        tat: "12 Hours",
        parametersCount: 8,
        prep: "Fasting required. Rest 15 mins before ECG."
    },
    {
        id: "T-07",
        name: "Vitamin D & B12 Combo",
        category: "General Diagnostics",
        price: 1499,
        discountPrice: 799,
        tat: "24 Hours",
        parametersCount: 2,
        prep: "No special dietary instructions needed."
    },
    {
        id: "T-08",
        name: "COVID-19 RT-PCR Test",
        category: "General Diagnostics",
        price: 699,
        discountPrice: 499,
        tat: "12 Hours",
        parametersCount: 1,
        prep: "Refrain from eating/drinking 30 mins before swab."
    }
];

const INITIAL_COUPONS = [
    {
        code: "BHUSHAN50",
        discountPercent: 50,
        expiry: "2026-12-31",
        description: "Grand Inaugural Coupon! Flat 50% Off on everything."
    },
    {
        code: "WELCOME20",
        discountPercent: 20,
        expiry: "2026-08-31",
        description: "New Patient onboarding. 20% discount on all checks."
    },
    {
        code: "HEALTHY30",
        discountPercent: 30,
        expiry: "2026-06-30",
        description: "Seasonal wellness coupon. 30% reduction on checkout."
    }
];

// Initial bookings database contains historical records for patient "Adhav Sharma" (9876543210)
// to demonstrate the trend tracker charts and reporting right off the bat!
const INITIAL_BOOKINGS = [
    {
        id: "BL-1000",
        patientName: "Adhav Sharma",
        age: 25,
        gender: "Male",
        mobile: "9876543210",
        email: "adhav@example.com",
        collectionType: "Home Collection",
        address: "123 Green Avenue, Sector 5",
        date: "2026-03-10",
        slot: "08:00 AM - 10:00 AM",
        tests: ["Diabetes Care Profile (HbA1c + Sugar)", "Thyroid Profile (T3, T4, TSH)"],
        subtotal: 1098,
        discount: 329,
        total: 769,
        couponCode: "HEALTHY30",
        status: "completed",
        reportsReleased: true,
        reportValues: {
            "Fasting Blood Sugar": { val: 108, unit: "mg/dL", min: 70, max: 100, status: "high" },
            "HbA1c": { val: 6.2, unit: "%", min: 4.0, max: 5.6, status: "high" },
            "T3": { val: 1.2, unit: "ng/mL", min: 0.8, max: 2.0, status: "normal" },
            "T4": { val: 7.5, unit: "ug/dL", min: 4.8, max: 12.0, status: "normal" },
            "TSH": { val: 5.2, unit: "uIU/mL", min: 0.45, max: 4.5, status: "high" }
        }
    },
    {
        id: "BL-1001",
        patientName: "Adhav Sharma",
        age: 25,
        gender: "Male",
        mobile: "9876543210",
        email: "adhav@example.com",
        collectionType: "Home Collection",
        address: "123 Green Avenue, Sector 5",
        date: "2026-05-24", // Yesterday
        slot: "09:00 AM - 11:00 AM",
        tests: ["Complete Blood Count (CBC)", "Diabetes Care Profile (HbA1c + Sugar)", "Thyroid Profile (T3, T4, TSH)"],
        subtotal: 1397,
        discount: 209, // 15% Combo Discount automatically applied
        total: 1188,
        couponCode: "COMBO15",
        status: "completed",
        reportsReleased: true,
        reportValues: {
            "Hemoglobin": { val: 14.2, unit: "g/dL", min: 13.5, max: 17.5, status: "normal" },
            "White Blood Cells": { val: 7200, unit: "/cumm", min: 4000, max: 11000, status: "normal" },
            "Platelets": { val: 245000, unit: "/cumm", min: 150000, max: 450000, status: "normal" },
            "Fasting Blood Sugar": { val: 94, unit: "mg/dL", min: 70, max: 100, status: "normal" },
            "HbA1c": { val: 5.5, unit: "%", min: 4.0, max: 5.6, status: "normal" },
            "T3": { val: 1.1, unit: "ng/mL", min: 0.8, max: 2.0, status: "normal" },
            "T4": { val: 6.9, unit: "ug/dL", min: 4.8, max: 12.0, status: "normal" },
            "TSH": { val: 3.8, unit: "uIU/mL", min: 0.45, max: 4.5, status: "normal" }
        }
    }
];

// --------------------------------------------------------------------------
// 2. STATE MANAGER (LOCALSTORAGE WRAPPER)
// --------------------------------------------------------------------------
class AppState {
    constructor() {
        this.tests = [];
        this.coupons = [];
        this.bookings = [];
        this.cart = [];
        this.activeUser = null; // Session details for portal
        this.loadState();
    }

    loadState() {
        const stored = localStorage.getItem("BHUSHAN_LAB_STATE");
        if (stored) {
            try {
                const parsed = JSON.parse(stored);
                this.tests = parsed.tests || INITIAL_TESTS;
                this.coupons = parsed.coupons || INITIAL_COUPONS;
                this.bookings = parsed.bookings || INITIAL_BOOKINGS;
            } catch (e) {
                console.error("Failed to parse LocalStorage state, re-seeding.", e);
                this.seedDefaults();
            }
        } else {
            this.seedDefaults();
        }
        this.cart = [];
    }

    seedDefaults() {
        this.tests = [...INITIAL_TESTS];
        this.coupons = [...INITIAL_COUPONS];
        this.bookings = [...INITIAL_BOOKINGS];
        this.saveState();
    }

    saveState() {
        const payload = {
            tests: this.tests,
            coupons: this.coupons,
            bookings: this.bookings
        };
        localStorage.setItem("BHUSHAN_LAB_STATE", JSON.stringify(payload));
    }
}

const State = new AppState();

// --------------------------------------------------------------------------
// 3. SPA ROUTER & NAVIGATION
// --------------------------------------------------------------------------
function navigate(viewId) {
    // Hide all view panels
    const views = document.querySelectorAll(".app-view");
    views.forEach(v => v.classList.remove("active"));
    
    // De-activate all nav items
    const navItems = document.querySelectorAll(".nav-item, .mobile-nav-item");
    navItems.forEach(n => n.classList.remove("active"));

    // Activate target view
    const targetView = document.getElementById(`${viewId}-view`);
    if (targetView) {
        targetView.classList.add("active");
    }

    // Mark navigation bar links as active
    const links = document.querySelectorAll(`[data-target="${viewId}"]`);
    links.forEach(l => l.classList.add("active"));

    // Scroll to top of content
    window.scrollTo({ top: 0, behavior: "smooth" });

    // Custom view trigger handlers
    if (viewId === 'tests') {
        renderCatalog();
        updateCartUI();
    } else if (viewId === 'offers') {
        renderOffers();
    } else if (viewId === 'portal') {
        renderPortal();
    } else if (viewId === 'admin') {
        renderAdmin();
    }
}

// Intercept clicks on links/hashes
window.addEventListener("hashchange", () => {
    const hash = window.location.hash.substring(1) || "home";
    const validViews = ["home", "tests", "offers", "portal", "admin"];
    if (validViews.includes(hash)) {
        navigate(hash);
    }
});

// --------------------------------------------------------------------------
// 4. INTERACTIVE PROMO CAROUSEL / SLIDER
// --------------------------------------------------------------------------
let sliderIndex = 0;
const promoSlider = document.getElementById("promo-slider");
const sliderPrev = document.getElementById("slider-prev-btn");
const sliderNext = document.getElementById("slider-next-btn");

if (sliderPrev && sliderNext && promoSlider) {
    sliderNext.addEventListener("click", () => {
        const cardsCount = promoSlider.children.length;
        if (sliderIndex < cardsCount - 1) {
            sliderIndex++;
            updateSliderPosition();
        } else {
            sliderIndex = 0; // Wrap around
            updateSliderPosition();
        }
    });

    sliderPrev.addEventListener("click", () => {
        const cardsCount = promoSlider.children.length;
        if (sliderIndex > 0) {
            sliderIndex--;
            updateSliderPosition();
        } else {
            sliderIndex = cardsCount - 1; // Wrap to end
            updateSliderPosition();
        }
    });

    // Auto scroll every 6 seconds
    setInterval(() => {
        if (promoSlider) {
            const cardsCount = promoSlider.children.length;
            sliderIndex = (sliderIndex + 1) % cardsCount;
            updateSliderPosition();
        }
    }, 6000);
}

function updateSliderPosition() {
    if (!promoSlider || promoSlider.children.length === 0) return;
    const firstCard = promoSlider.children[0];
    const cardWidth = firstCard.offsetWidth + 24; // Dynamic card width + gap 24px
    promoSlider.style.transform = `translateX(-${sliderIndex * cardWidth}px)`;
    promoSlider.style.transition = "transform 0.5s cubic-bezier(0.4, 0, 0.2, 1)";
}

// Ensure carousel layout updates on screen resize/orientation change
window.addEventListener("resize", () => {
    updateSliderPosition();
});

// --------------------------------------------------------------------------
// 5. THEME SWITCHING (LIGHT & DARK INTERACTIVE CONTROLS)
// --------------------------------------------------------------------------
const themeToggleBtn = document.getElementById("theme-toggle-btn");
if (themeToggleBtn) {
    themeToggleBtn.addEventListener("click", () => {
        const html = document.documentElement;
        const currentTheme = html.getAttribute("data-theme") || "light";
        const newTheme = currentTheme === "light" ? "dark" : "light";
        html.setAttribute("data-theme", newTheme);
        localStorage.setItem("BHUSHAN_THEME", newTheme);
        showToast("Theme Updated", `Switched to ${newTheme === 'light' ? 'Light Mode' : 'Dark Mode'}.`);
    });
}

// Load persisted theme preference
document.addEventListener("DOMContentLoaded", () => {
    const savedTheme = localStorage.getItem("BHUSHAN_THEME") || "light";
    document.documentElement.setAttribute("data-theme", savedTheme);

    // Parse URL on refresh to route to correct hash
    const currentHash = window.location.hash.substring(1) || "home";
    navigate(currentHash);
});

// Mobile hamburger toggle
function toggleMobileMenu() {
    const nav = document.getElementById("mobile-nav");
    const menuBtn = document.querySelector(".hamburger-menu");
    if (nav) {
        nav.classList.toggle("open");
    }
    if (menuBtn) {
        menuBtn.classList.toggle("active");
    }
}

function toggleFaq(faqElement) {
    // Close other FAQs
    const faqItems = document.querySelectorAll(".faq-item");
    faqItems.forEach(item => {
        if (item !== faqElement) {
            item.classList.remove("open");
        }
    });
    // Toggle active one
    faqElement.classList.toggle("open");
}

// --------------------------------------------------------------------------
// 6. HEALTH TEST CATALOG DIRECTORY HANDLERS
// --------------------------------------------------------------------------
let activeCatalogCategory = "All";

function renderCatalog() {
    const grid = document.getElementById("tests-display-grid");
    const filtersContainer = document.getElementById("catalog-category-filters");
    if (!grid) return;

    // 1. Gather all unique categories
    const categories = ["All", ...new Set(State.tests.map(t => t.category))];
    
    // 2. Render category filters
    filtersContainer.innerHTML = categories.map(cat => `
        <button class="filter-chip ${activeCatalogCategory === cat ? 'active' : ''}" 
                onclick="setCatalogCategory('${cat}')">${cat}</button>
    `).join('');

    // 3. Render filtered list of test cards
    const query = (document.getElementById("test-search-input")?.value || "").toLowerCase();
    
    const filtered = State.tests.filter(test => {
        const matchesCategory = activeCatalogCategory === "All" || test.category === activeCatalogCategory;
        const matchesSearch = test.name.toLowerCase().includes(query) || 
                              test.category.toLowerCase().includes(query) ||
                              (test.prep && test.prep.toLowerCase().includes(query));
        return matchesCategory && matchesSearch;
    });

    if (filtered.length === 0) {
        grid.innerHTML = `
            <div class="glass-card text-center" style="grid-column: 1 / -1; padding: 40px;">
                <h4>No health panels found matching your search.</h4>
                <p class="small-text">Try searching for other markers or reset category filters.</p>
            </div>
        `;
        return;
    }

    grid.innerHTML = filtered.map(test => {
        const savingPercent = Math.round(((test.price - test.discountPrice) / test.price) * 100);
        const inCart = State.cart.some(item => item.id === test.id);
        
        return `
            <div class="test-card">
                ${savingPercent > 0 ? `<span class="discount-badge">${savingPercent}% OFF</span>` : ''}
                <span class="test-card-cat">${test.category}</span>
                <h4>${test.name}</h4>
                <div class="test-meta-info">
                    <span>${test.parametersCount} Parameters</span>
                    <span>TAT: ${test.tat}</span>
                </div>
                <div class="test-card-prep">
                    <svg viewBox="0 0 24 24" width="14" height="14" style="flex-shrink: 0;"><path fill="currentColor" d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z"/></svg>
                    <span>${test.prep}</span>
                </div>
                <div class="test-card-footer">
                    <div class="price-tag">
                        <span class="discounted">₹${test.discountPrice}</span>
                        ${test.price > test.discountPrice ? `<span class="original">₹${test.price}</span>` : ''}
                    </div>
                    <button class="btn btn-sm ${inCart ? 'btn-secondary' : 'btn-primary'}" 
                            onclick="handleCartAction('${test.id}')">
                        ${inCart ? 'Remove' : 'Add to Cart'}
                    </button>
                </div>
            </div>
        `;
    }).join('');
}

function setCatalogCategory(cat) {
    activeCatalogCategory = cat;
    renderCatalog();
}

function filterTests() {
    renderCatalog();
}

// --------------------------------------------------------------------------
// 7. INTERACTIVE SHOPPING CART ENGINE
// --------------------------------------------------------------------------
function handleCartAction(testId) {
    const test = State.tests.find(t => t.id === testId);
    if (!test) return;

    const cartIndex = State.cart.findIndex(item => item.id === testId);
    if (cartIndex > -1) {
        // Remove
        State.cart.splice(cartIndex, 1);
        showToast("Cart Updated", `${test.name} removed from your list.`);
    } else {
        // Add
        State.cart.push(test);
        showToast("Cart Updated", `${test.name} added to booking list.`);
    }

    renderCatalog();
    updateCartUI();
    updateComboTracker();
}

function addComboToCart(packageName) {
    const test = State.tests.find(t => t.name === packageName);
    if (test) {
        const inCart = State.cart.some(item => item.id === test.id);
        if (!inCart) {
            State.cart.push(test);
            showToast("Promo Added", `${packageName} added to cart.`);
            updateCartUI();
            updateComboTracker();
        } else {
            showToast("Already in Cart", `${packageName} is already selected.`);
        }
        navigate('tests');
    }
}

function toggleCartDrawer() {
    const drawer = document.getElementById("cart-drawer");
    if (drawer) {
        drawer.classList.toggle("open");
    }
}

function updateCartUI() {
    const cartCountEl = document.getElementById("cart-count");
    const drawerCountEl = document.getElementById("cart-drawer-count");
    const container = document.getElementById("cart-items-container");
    const subtotalEl = document.getElementById("cart-subtotal-val");
    const totalEl = document.getElementById("cart-total-val");
    const checkoutBtn = document.getElementById("proceed-checkout-btn");

    if (cartCountEl) cartCountEl.innerText = State.cart.length;
    if (drawerCountEl) drawerCountEl.innerText = State.cart.length;

    if (!container) return;

    if (State.cart.length === 0) {
        container.innerHTML = `
            <div class="text-center" style="padding: 30px 10px;">
                <p class="small-text">Your health cart is empty.</p>
                <button class="btn btn-sm btn-primary m-t-20" onclick="toggleCartDrawer()">Explore Catalog</button>
            </div>
        `;
        if (subtotalEl) subtotalEl.innerText = "₹0";
        if (totalEl) totalEl.innerText = "₹0";
        if (checkoutBtn) checkoutBtn.disabled = true;
        return;
    }

    container.innerHTML = State.cart.map(item => `
        <div class="cart-item">
            <div class="cart-item-info">
                <h5>${item.name}</h5>
                <span>₹${item.discountPrice}</span>
            </div>
            <button class="cart-item-remove-btn" onclick="handleCartAction('${item.id}')">&times;</button>
        </div>
    `).join('');

    // Totals calculations
    const subtotal = State.cart.reduce((acc, item) => acc + item.discountPrice, 0);
    
    // Check custom bundle combo threshold (3 or more items gets extra 15% discount!)
    let comboDiscount = 0;
    const comboRow = document.querySelector(".cart-subtotal-row.discount-row");
    const comboVal = document.getElementById("cart-discount-val");
    
    if (State.cart.length >= 3) {
        comboDiscount = Math.round(subtotal * 0.15);
        if (comboRow && comboVal) {
            comboRow.style.display = "flex";
            comboVal.innerText = `-₹${comboDiscount}`;
        }
    } else {
        if (comboRow) comboRow.style.display = "none";
    }

    const grandTotal = subtotal - comboDiscount;

    if (subtotalEl) subtotalEl.innerText = `₹${subtotal}`;
    if (totalEl) totalEl.innerText = `₹${grandTotal}`;
    if (checkoutBtn) checkoutBtn.disabled = false;
}

// Offers combo visual progress tracker update
function updateComboTracker() {
    const itemsCount = State.cart.length;
    const step1 = document.getElementById("combo-st-1");
    const step2 = document.getElementById("combo-st-2");
    const step3 = document.getElementById("combo-st-3");
    const label = document.getElementById("combo-savings-text");

    if (!step1 || !step2 || !step3 || !label) return;

    // Reset steps
    step1.classList.remove("active");
    step2.classList.remove("active");
    step3.classList.remove("active");

    if (itemsCount === 0) {
        step1.classList.add("active");
        label.innerText = "Add 3 items to unlock 15% Combo savings!";
    } else if (itemsCount === 1) {
        step1.classList.add("active");
        step1.querySelector(".combo-step-circle").innerText = "✔";
        step2.classList.add("active");
        label.innerText = "1 test selected. Add 2 more to save!";
    } else if (itemsCount === 2) {
        step1.classList.add("active");
        step1.querySelector(".combo-step-circle").innerText = "✔";
        step2.classList.add("active");
        step2.querySelector(".combo-step-circle").innerText = "✔";
        step3.classList.add("active");
        label.innerText = "2 tests selected. Add just 1 more for 15% OFF combo!";
    } else {
        step1.classList.add("active");
        step1.querySelector(".combo-step-circle").innerText = "✔";
        step2.classList.add("active");
        step2.querySelector(".combo-step-circle").innerText = "✔";
        step3.classList.add("active");
        step3.querySelector(".combo-step-circle").innerText = "✔";
        label.innerHTML = `<span class="green-text">🎉 Success! 15% Combo Discount unlocked in cart!</span>`;
    }
}

// --------------------------------------------------------------------------
// 8. INTERACTIVE BOOKING WIZARD FLOW
// --------------------------------------------------------------------------
let activeWizardStep = 1;
let activeWizardPromo = null;

function openBookingWizard() {
    if (State.cart.length === 0) {
        showToast("Cart Empty", "Please select at least 1 diagnostic test to book.");
        return;
    }
    
    // Close mobile cart drawer if open
    const drawer = document.getElementById("cart-drawer");
    if (drawer) drawer.classList.remove("open");

    // Initialize/Reset wizard steps
    activeWizardStep = 1;
    activeWizardPromo = null;
    
    // Reset wizard input fields
    document.getElementById("wizard-promo-input").value = "";
    document.getElementById("wizard-promo-status").innerText = "";
    document.getElementById("wiz-combo-row").style.display = "none";
    document.getElementById("wiz-coupon-row").style.display = "none";

    // Seed demographic forms if session is active
    if (State.activeUser) {
        const bookings = State.bookings.filter(b => b.mobile === State.activeUser.mobile);
        if (bookings.length > 0) {
            const last = bookings[bookings.length - 1];
            document.getElementById("book-patient-name").value = last.patientName;
            document.getElementById("book-patient-age").value = last.age;
            document.getElementById("book-patient-gender").value = last.gender;
            document.getElementById("book-patient-mobile").value = last.mobile;
            document.getElementById("book-patient-email").value = last.email;
            document.getElementById("book-patient-address").value = last.address || "";
        }
    }

    // Set appointment date minimum to Today
    const dateInput = document.getElementById("book-appointment-date");
    if (dateInput) {
        const today = new Date().toISOString().split('T')[0];
        dateInput.min = today;
        dateInput.value = today;
        generateTimeSlots();
    }

    renderWizardStep();
    
    const modal = document.getElementById("booking-modal-overlay");
    if (modal) modal.classList.add("active");
}

function closeBookingWizard() {
    const modal = document.getElementById("booking-modal-overlay");
    if (modal) modal.classList.remove("active");
}

function renderWizardStep() {
    // Toggle active panel views
    for (let i = 1; i <= 4; i++) {
        const dot = document.getElementById(`wizard-s-${i}`);
        const panel = document.getElementById(`wizard-panel-${i}`);
        
        if (dot) {
            dot.classList.toggle("active", i <= activeWizardStep);
        }
        if (panel) {
            panel.classList.toggle("active", i === activeWizardStep);
        }
    }

    // Toggle Back button visibility
    const backBtn = document.getElementById("wiz-back-btn");
    if (backBtn) {
        backBtn.style.visibility = (activeWizardStep === 1 || activeWizardStep === 4) ? "hidden" : "visible";
    }

    // Update Action button text
    const nextBtn = document.getElementById("wiz-next-btn");
    if (nextBtn) {
        if (activeWizardStep === 3) {
            nextBtn.innerText = "Confirm & Book";
        } else if (activeWizardStep === 4) {
            nextBtn.innerText = "Finish";
        } else {
            nextBtn.innerText = "Continue";
        }
    }

    // Handle invoice computations on step 2
    if (activeWizardStep === 2) {
        renderWizardInvoice();
    }
}

function wizardGoBack() {
    if (activeWizardStep > 1) {
        activeWizardStep--;
        renderWizardStep();
    }
}

function wizardGoNext() {
    if (activeWizardStep === 1) {
        // Validate Step 1 Demographic details
        const name = document.getElementById("book-patient-name").value.trim();
        const age = document.getElementById("book-patient-age").value;
        const gender = document.getElementById("book-patient-gender").value;
        const mobile = document.getElementById("book-patient-mobile").value.trim();
        const email = document.getElementById("book-patient-email").value.trim();
        const collection = document.getElementById("book-collection-type").value;
        const address = document.getElementById("book-patient-address").value.trim();
        const pincode = document.getElementById("book-patient-pincode") ? document.getElementById("book-patient-pincode").value.trim() : "";
        const landmark = document.getElementById("book-patient-landmark") ? document.getElementById("book-patient-landmark").value.trim() : "";

        if (!name || !age || !gender || !mobile || (collection === 'Home Collection' && (!address || !pincode))) {
            showToast("Missing Fields", "Please complete all patient demographic data points.");
            return;
        }

        activeWizardStep++;
        renderWizardStep();
    } 
    else if (activeWizardStep === 2) {
        activeWizardStep++;
        renderWizardStep();
    } 
    else if (activeWizardStep === 3) {
        // Confirm booking action
        submitAppointmentBooking();
    } 
    else if (activeWizardStep === 4) {
        // Exit wizard
        closeBookingWizard();
        // Clear cart
        State.cart = [];
        updateCartUI();
        updateComboTracker();
        navigate('portal'); // Take them to patient portal to see progress!
    }
}

function toggleAddressField() {
    const val = document.getElementById("book-collection-type").value;
    const grp = document.getElementById("address-field-group");
    if (grp) {
        grp.style.display = val === "Home Collection" ? "block" : "none";
    }
}

// Wizard invoices & coupon stacking logic
function renderWizardInvoice() {
    const previewContainer = document.getElementById("wizard-cart-items-preview");
    const subtotalEl = document.getElementById("wiz-subtotal-val");
    const comboRow = document.getElementById("wiz-combo-row");
    const comboVal = document.getElementById("wiz-combo-val");
    const couponRow = document.getElementById("wiz-coupon-row");
    const couponVal = document.getElementById("wiz-coupon-val");
    const grandTotalEl = document.getElementById("wiz-grand-total-val");

    if (!previewContainer) return;

    // Review items
    previewContainer.innerHTML = State.cart.map(item => `
        <div class="checkout-item-preview">
            <span>${item.name}</span>
            <span>₹${item.discountPrice}</span>
        </div>
    `).join('');

    const subtotal = State.cart.reduce((acc, item) => acc + item.discountPrice, 0);
    
    // Bundle combo logic (15% off)
    let comboDiscount = 0;
    if (State.cart.length >= 3) {
        comboDiscount = Math.round(subtotal * 0.15);
        comboRow.style.display = "flex";
        comboVal.innerText = `-₹${comboDiscount}`;
    } else {
        comboRow.style.display = "none";
    }

    // Coupon discount logic
    let couponDiscount = 0;
    if (activeWizardPromo) {
        const remaining = subtotal - comboDiscount;
        couponDiscount = Math.round(remaining * (activeWizardPromo.discountPercent / 100));
        couponRow.style.display = "flex";
        couponVal.innerText = `-₹${couponDiscount} (${activeWizardPromo.discountPercent}% Off)`;
    } else {
        couponRow.style.display = "none";
    }

    const finalAmount = subtotal - comboDiscount - couponDiscount;

    subtotalEl.innerText = `₹${subtotal}`;
    grandTotalEl.innerText = `₹${finalAmount}`;
}

function applyWizardCoupon() {
    const inputCode = document.getElementById("wizard-promo-input").value.trim().toUpperCase();
    const statusToast = document.getElementById("wizard-promo-status");

    if (!inputCode) {
        statusToast.innerHTML = `<span style="color: var(--danger)">Please enter a coupon code first.</span>`;
        return;
    }

    // Lookup active promotions in State
    const coupon = State.coupons.find(c => c.code === inputCode);
    
    if (!coupon) {
        statusToast.innerHTML = `<span style="color: var(--danger)">Coupon "${inputCode}" is invalid.</span>`;
        activeWizardPromo = null;
        renderWizardInvoice();
        return;
    }

    // Expiry verification
    const today = new Date().toISOString().split('T')[0];
    if (coupon.expiry < today) {
        statusToast.innerHTML = `<span style="color: var(--danger)">Coupon "${inputCode}" expired on ${coupon.expiry}.</span>`;
        activeWizardPromo = null;
        renderWizardInvoice();
        return;
    }

    // Valid
    activeWizardPromo = coupon;
    statusToast.innerHTML = `<span class="green-text">🎉 Coupon "${inputCode}" successfully applied! ${coupon.discountPercent}% Off saved!</span>`;
    renderWizardInvoice();
}

// Slots scheduler generator
let selectedTimeSlotStr = null;

function generateTimeSlots() {
    const container = document.getElementById("wizard-time-slots-container");
    if (!container) return;

    selectedTimeSlotStr = null;

    const slots = [
        "07:00 AM - 09:00 AM",
        "09:00 AM - 11:00 AM",
        "11:00 AM - 01:00 PM",
        "01:00 PM - 03:00 PM",
        "03:00 PM - 05:00 PM",
        "05:00 PM - 07:00 PM"
    ];

    container.innerHTML = slots.map(s => `
        <div class="slot-btn" onclick="selectTimeSlot(this, '${s}')">${s}</div>
    `).join('');
}

function selectTimeSlot(btnElement, slotStr) {
    // Un-highlight other buttons
    const btns = document.querySelectorAll(".slot-btn");
    btns.forEach(b => b.classList.remove("active"));
    
    btnElement.classList.add("active");
    selectedTimeSlotStr = slotStr;
}

// CREATE NEW APPOINTMENT IN STATE
function submitAppointmentBooking() {
    const name = document.getElementById("book-patient-name").value.trim();
    const age = parseInt(document.getElementById("book-patient-age").value);
    const gender = document.getElementById("book-patient-gender").value;
    const mobile = document.getElementById("book-patient-mobile").value.trim();
    const email = document.getElementById("book-patient-email").value.trim();
    const collection = document.getElementById("book-collection-type").value;
    const address = document.getElementById("book-patient-address").value.trim();
    const pincode = document.getElementById("book-patient-pincode") ? document.getElementById("book-patient-pincode").value.trim() : "";
    const landmark = document.getElementById("book-patient-landmark") ? document.getElementById("book-patient-landmark").value.trim() : "";
    const date = document.getElementById("book-appointment-date").value;

    if (!selectedTimeSlotStr) {
        showToast("Choose Time Slot", "Please select a preferred visual calendar time slot.");
        return;
    }

    const fullAddress = address + (landmark ? `, Landmark: ${landmark}` : "") + (pincode ? `, Pincode: ${pincode}` : "");

    // Final calculations
    const subtotal = State.cart.reduce((acc, item) => acc + item.discountPrice, 0);
    let comboDiscount = State.cart.length >= 3 ? Math.round(subtotal * 0.15) : 0;
    let couponDiscount = activeWizardPromo ? Math.round((subtotal - comboDiscount) * (activeWizardPromo.discountPercent / 100)) : 0;
    const total = subtotal - comboDiscount - couponDiscount;

    // Create unique ID
    const nextIdNum = State.bookings.length > 0 ? 
        Math.max(...State.bookings.map(b => parseInt(b.id.split('-')[1]))) + 1 : 1000;
    const bookingId = `BL-${nextIdNum}`;

    const newBookingObj = {
        id: bookingId,
        patientName: name,
        age: age,
        gender: gender,
        mobile: mobile,
        email: email,
        collectionType: collection,
        address: collection === "Home Collection" ? fullAddress : "",
        date: date,
        slot: selectedTimeSlotStr,
        tests: State.cart.map(c => c.name),
        subtotal: subtotal,
        discount: comboDiscount + couponDiscount,
        total: total,
        couponCode: activeWizardPromo ? activeWizardPromo.code : (comboDiscount > 0 ? "COMBO15" : "NONE"),
        status: "scheduled",
        reportsReleased: false,
        reportValues: {}
    };

    // Save to State Database
    State.bookings.push(newBookingObj);
    State.saveState();

    // Auto-login patient immediately to their new session for seamless testing!
    State.activeUser = {
        mobile: mobile,
        name: name
    };

    // Populate Receipt Details
    document.getElementById("rec-ref-id").innerText = bookingId;
    document.getElementById("rec-pat-name").innerText = name;
    document.getElementById("rec-pat-mobile").innerText = mobile;
    document.getElementById("rec-sched-slot").innerText = `${formatDate(date)} at ${selectedTimeSlotStr}`;
    document.getElementById("rec-panels-list").innerText = State.cart.map(c => c.name).join(", ");
    document.getElementById("rec-paid-amt").innerText = `₹${total}`;

    // Fill demographic helper in Patient portal as feedback
    document.getElementById("demo-mob").innerText = mobile;
    document.getElementById("demo-bid").innerText = bookingId;

    // Advance Wizard to Receipt
    activeWizardStep = 4;
    renderWizardStep();
    showToast("Booking Success", `Appointment ID ${bookingId} has been scheduled.`);
}

// Helper formatting functions
function formatDate(dateStr) {
    if (!dateStr) return '';
    const dateObj = new Date(dateStr);
    const months = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
    return `${dateObj.getDate()}-${months[dateObj.getMonth()]}-${dateObj.getFullYear()}`;
}

// --------------------------------------------------------------------------
// 9. PATIENT REPORTS & WELLNESS PORTAL LOGIC
// --------------------------------------------------------------------------
function renderOffers() {
    const container = document.getElementById("offers-coupons-display");
    if (!container) return;

    container.innerHTML = State.coupons.map(coupon => `
        <div class="coupon-offer-card">
            <span class="coupon-badge-top">ACTIVE CAMPAIGN</span>
            <h3>SAVE ${coupon.discountPercent}%</h3>
            <p>${coupon.description}</p>
            <div class="coupon-pill">
                <code>${coupon.code}</code>
                <button class="copy-coupon-btn" onclick="copyCouponText('${coupon.code}')">COPY</button>
            </div>
            <p class="small-text m-t-20" style="margin-bottom:0;">Expires on: ${formatDate(coupon.expiry)}</p>
        </div>
    `).join('');
}

function copyCouponText(codeStr) {
    navigator.clipboard.writeText(codeStr).then(() => {
        showToast("Coupon Copied", `Promo code "${codeStr}" copied to clipboard! Apply at checkout.`);
    });
}

function renderPortal() {
    const loginCard = document.getElementById("portal-login-card");
    const dashboard = document.getElementById("portal-dashboard");

    if (!loginCard || !dashboard) return;

    if (State.activeUser) {
        loginCard.style.display = "none";
        dashboard.style.display = "block";
        
        // Load patient bookings list
        renderPatientDashboard();
    } else {
        loginCard.style.display = "block";
        dashboard.style.display = "none";
    }
}

function handlePortalLogin(e) {
    e.preventDefault();
    const mobile = document.getElementById("login-mobile").value.trim();
    const bookingId = document.getElementById("login-id").value.trim().toUpperCase();

    // Verify booking in database
    const booking = State.bookings.find(b => b.mobile === mobile && b.id === bookingId);
    
    if (!booking) {
        showToast("Access Denied", "No matching diagnostic records found for those credentials.", "danger");
        return;
    }

    // Success Authentication
    State.activeUser = {
        mobile: mobile,
        name: booking.patientName
    };

    showToast("Portal Access", `Welcome back, ${booking.patientName}. Loading your files.`);
    renderPortal();
}

function handlePortalLogout() {
    State.activeUser = null;
    showToast("Portal Terminated", "Logged out from patient portal records successfully.");
    renderPortal();
}

function renderPatientDashboard() {
    const nameDisplay = document.getElementById("patient-name-display");
    const mobileDisplay = document.getElementById("patient-mobile-display");
    const container = document.getElementById("bookings-history-container");

    if (!nameDisplay || !container) return;

    nameDisplay.innerText = State.activeUser.name;
    mobileDisplay.innerText = State.activeUser.mobile;

    // Filter user bookings from database
    const patientBookings = State.bookings
        .filter(b => b.mobile === State.activeUser.mobile)
        .sort((a, b) => new Date(b.date) - new Date(a.date)); // Sort newest first

    if (patientBookings.length === 0) {
        container.innerHTML = `<p>No diagnostic booking panels listed under this profile.</p>`;
        return;
    }

    container.innerHTML = patientBookings.map(b => {
        let actionBtnHTML = '';
        if (b.status === "completed" && b.reportsReleased) {
            actionBtnHTML = `
                <button class="btn btn-sm btn-primary w-full" onclick="openReportViewer('${b.id}')">
                    <svg viewBox="0 0 24 24" width="14" height="14" style="margin-right: 4px;"><path fill="currentColor" d="M19 9h-4V3H9v6H5l7 7 7-7zM5 18v2h14v-2H5z"/></svg>
                    View Observed Report
                </button>
            `;
        } else {
            actionBtnHTML = `
                <div class="test-card-prep" style="margin-bottom: 0; background-color: var(--primary-teal-light); color: var(--primary-teal-dark);">
                    <span>🔬 Clinical status: processing is currently active. Check back shortly.</span>
                </div>
            `;
        }

        return `
            <div class="booking-history-card">
                <div class="booking-history-card-header">
                    <strong>ID: ${b.id}</strong>
                    <span class="status-pill ${b.status}">${b.status}</span>
                </div>
                <div class="booking-history-card-body">
                    <div><span>Scheduled Date:</span> <strong>${formatDate(b.date)} (${b.slot})</strong></div>
                    <div><span>Collection Mode:</span> <strong>${b.collectionType}</strong></div>
                    <div><span>Booked Panels:</span> <strong>${b.tests.join(", ")}</strong></div>
                    <div><span>Total Paid:</span> <strong>₹${b.total}</strong></div>
                </div>
                ${actionBtnHTML}
            </div>
        `;
    }).join('');

    // Load trend charts
    updateTrendChart();
}

// --------------------------------------------------------------------------
// 10. HIGH FIDELITY BIOMARKER TRENDS SVG PLOT ENGINE
// --------------------------------------------------------------------------
function updateTrendChart() {
    const svg = document.getElementById("portal-trend-chart-svg");
    const parameter = document.getElementById("trend-parameter-select").value;
    const summaryBox = document.getElementById("trend-summary-feedback");

    if (!svg || !State.activeUser) return;

    // Filter patient completed bookings containing reports values
    const bookingsWithReports = State.bookings
        .filter(b => b.mobile === State.activeUser.mobile && b.status === "completed" && b.reportsReleased)
        .sort((a, b) => new Date(a.date) - new Date(b.date)); // Sort chronological oldest first

    // Parameter config dictionary mappings
    const config = {
        hemoglobin: { name: "Hemoglobin", key: "Hemoglobin", minVal: 8, maxVal: 20, minRef: 13.5, maxRef: 17.5, unit: "g/dL" },
        blood_sugar: { name: "Fasting Blood Sugar", key: "Fasting Blood Sugar", minVal: 50, maxVal: 180, minRef: 70, maxRef: 100, unit: "mg/dL" },
        cholesterol: { name: "Total Cholesterol", key: "Total Cholesterol", minVal: 100, maxVal: 300, minRef: 120, maxRef: 200, unit: "mg/dL" },
        tsh: { name: "TSH", key: "TSH", minVal: 0.1, maxVal: 10, minRef: 0.45, maxRef: 4.5, unit: "uIU/mL" }
    }[parameter];

    // Gather coordinates data
    const plotData = [];
    bookingsWithReports.forEach(b => {
        if (b.reportValues && b.reportValues[config.key]) {
            plotData.push({
                date: formatDate(b.date),
                val: b.reportValues[config.key].val,
                status: b.reportValues[config.key].status
            });
        }
    });

    if (plotData.length === 0) {
        svg.innerHTML = `
            <text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" fill="var(--text-secondary)" font-size="14">
                No historical reports contain ${config.name} biomarker data.
            </text>
        `;
        if (summaryBox) {
            summaryBox.innerText = `To generate a health trends profile, log into the Admin portal and compile numerical observed parameters for ${config.name} on patient files.`;
        }
        return;
    }

    // Chart constants for scaling onto a 400x200 canvas
    const paddingX = 40;
    const paddingY = 30;
    const width = 400;
    const height = 200;
    const plotW = width - (paddingX * 2);
    const plotH = height - (paddingY * 2);

    const valSpan = config.maxVal - config.minVal;

    // Coordinate mapping helper
    function getX(index) {
        if (plotData.length <= 1) return paddingX + (plotW / 2);
        return paddingX + (index * (plotW / (plotData.length - 1)));
    }

    function getY(val) {
        const percentage = (val - config.minVal) / valSpan;
        const clampedPercentage = Math.max(0, Math.min(1, percentage));
        return paddingY + plotH - (clampedPercentage * plotH);
    }

    // Build Reference Normal Range Box
    const boxY1 = getY(config.maxRef);
    const boxY2 = getY(config.minRef);
    const boxHeight = boxY2 - boxY1;

    let svgContent = `
        <!-- Normal range bounding shading -->
        <rect x="${paddingX}" y="${boxY1}" width="${plotW}" height="${boxHeight}" 
              fill="var(--primary-teal-light)" opacity="0.45" rx="4"/>
        
        <!-- Normal Range Boundaries lines -->
        <line x1="${paddingX}" y1="${boxY1}" x2="${width - paddingX}" y2="${boxY1}" stroke="var(--primary-teal)" stroke-dasharray="3" opacity="0.5"/>
        <line x1="${paddingX}" y1="${boxY2}" x2="${width - paddingX}" y2="${boxY2}" stroke="var(--primary-teal)" stroke-dasharray="3" opacity="0.5"/>
        
        <!-- Y-Axis References -->
        <text x="${paddingX - 8}" y="${boxY1 + 4}" text-anchor="end" fill="var(--text-secondary)" font-size="8" font-weight="700">${config.maxRef}</text>
        <text x="${paddingX - 8}" y="${boxY2 + 4}" text-anchor="end" fill="var(--text-secondary)" font-size="8" font-weight="700">${config.minRef}</text>
        <text x="${paddingX - 8}" y="${paddingY + plotH + 4}" text-anchor="end" fill="var(--text-secondary)" font-size="8">${config.minVal}</text>
        <text x="${paddingX - 8}" y="${paddingY + 4}" text-anchor="end" fill="var(--text-secondary)" font-size="8">${config.maxVal}</text>
    `;

    // Plot Points and Lines
    let linePathPoints = [];
    plotData.forEach((pt, idx) => {
        const x = getX(idx);
        const y = getY(pt.val);
        linePathPoints.push(`${x},${y}`);
    });

    // Draw main trend path line
    svgContent += `
        <path d="M ${linePathPoints.join(' L ')}" fill="none" stroke="var(--text-primary)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
    `;

    // Draw coordinate circle nodes & text labels
    plotData.forEach((pt, idx) => {
        const x = getX(idx);
        const y = getY(pt.val);
        
        let colorClass = "var(--primary-teal)";
        if (pt.status === "high") colorClass = "var(--danger)";
        if (pt.status === "low") colorClass = "var(--accent-amber)";

        svgContent += `
            <g class="chart-point-group">
                <circle cx="${x}" cy="${y}" r="5" fill="${colorClass}" stroke="var(--bg-card)" stroke-width="2"/>
                <text x="${x}" y="${y - 10}" text-anchor="middle" font-size="9" font-weight="800" fill="var(--text-primary)">${pt.val}</text>
                <text x="${x}" y="${height - paddingY + 12}" text-anchor="middle" font-size="7.5" font-weight="600" fill="var(--text-secondary)">${pt.date}</text>
            </g>
        `;
    });

    svg.innerHTML = svgContent;

    // Trend summary text analysis
    if (summaryBox) {
        const latest = plotData[plotData.length - 1];
        const statusText = latest.status === 'normal' ? 'is securely within the normal therapeutic range' : `reads as clinically ${latest.status.toUpperCase()}`;
        
        let directionInsight = '';
        if (plotData.length > 1) {
            const prev = plotData[plotData.length - 2];
            const change = (latest.val - prev.val).toFixed(1);
            if (parseFloat(change) > 0) {
                directionInsight = ` showing an upward delta trajectory of +${change} ${config.unit} from your previous diagnostics.`;
            } else if (parseFloat(change) < 0) {
                directionInsight = ` showing a downward health recovery curve of ${change} ${config.unit} compared to last screenings.`;
            } else {
                directionInsight = ` indicating fully stable biomarker values across checks.`;
            }
        }

        summaryBox.innerHTML = `<strong>Insight:</strong> Your latest observed ${config.name} value of <strong>${latest.val} ${config.unit}</strong> ${statusText},${directionInsight} Consult with your primary physician for customized medical guidance.`;
    }
}

// --------------------------------------------------------------------------
// 11. HIGH FIDELITY PRINTABLE REPORT VIEW DRAWER (LIGHTBOX)
// --------------------------------------------------------------------------
function openReportViewer(bookingId) {
    const booking = State.bookings.find(b => b.id === bookingId);
    if (!booking) return;

    // Fill PDF Header
    document.getElementById("pdf-booking-id").innerText = booking.id;
    document.getElementById("pdf-date-collected").innerText = formatDate(booking.date);
    document.getElementById("pdf-date-reported").innerText = formatDate(booking.date);
    document.getElementById("pdf-patient-name").innerText = booking.patientName;
    document.getElementById("pdf-patient-age-gender").innerText = `${booking.age} Years / ${booking.gender}`;
    document.getElementById("pdf-patient-mobile").innerText = booking.mobile;

    // Populate parameters values
    const container = document.getElementById("pdf-metrics-table-body");
    if (!container) return;

    if (!booking.reportValues || Object.keys(booking.reportValues).length === 0) {
        container.innerHTML = `<tr><td colspan="4" class="text-center">No reports metrics compiled.</td></tr>`;
    } else {
        container.innerHTML = Object.entries(booking.reportValues).map(([paramName, ref]) => `
            <tr>
                <td><strong>${paramName}</strong></td>
                <td><strong>${ref.val} ${ref.unit}</strong></td>
                <td>${ref.min} - ${ref.max} ${ref.unit}</td>
                <td><span class="biomarker-range-tag ${ref.status}">${ref.status}</span></td>
            </tr>
        `).join('');
    }

    const overlay = document.getElementById("report-modal-overlay");
    if (overlay) overlay.classList.add("active");
}

function closeReportViewer() {
    const overlay = document.getElementById("report-modal-overlay");
    if (overlay) overlay.classList.remove("active");
}

function printReportLayout() {
    window.print();
}

// --------------------------------------------------------------------------
// 12. LAB OPERATOR / ADMIN MANAGEMENT HANDLERS
// --------------------------------------------------------------------------
let activeAdminTab = "bookings";

function switchAdminTab(tabName) {
    activeAdminTab = tabName;
    
    // Toggle active classes on tab headers
    const tabBtns = document.querySelectorAll(".admin-tab-btn");
    tabBtns.forEach(btn => btn.classList.remove("active"));
    
    const clickedBtn = Array.from(tabBtns).find(b => b.innerText.toLowerCase().includes(tabName.substring(0, 4)));
    if (clickedBtn) clickedBtn.classList.add("active");

    // Toggle active view panel
    const panels = document.querySelectorAll(".admin-tab-content");
    panels.forEach(p => p.classList.remove("active"));

    const targetPanel = document.getElementById(`admin-tab-${tabName}`);
    if (targetPanel) targetPanel.classList.add("active");

    // Initialize content based on tab
    if (tabName === 'bookings') {
        renderAdminBookings();
    } else if (tabName === 'coupons') {
        renderAdminCoupons();
    } else if (tabName === 'catalog') {
        renderAdminCatalog();
    }
}

function renderAdmin() {
    switchAdminTab(activeAdminTab);
}

// RENDER ALL BOOKINGS FOR LAB ADMIN MANAGER
function renderAdminBookings() {
    const container = document.getElementById("admin-bookings-table-body");
    if (!container) return;

    const query = (document.getElementById("admin-booking-search")?.value || "").toLowerCase();

    const filtered = State.bookings.filter(b => 
        b.id.toLowerCase().includes(query) || 
        b.patientName.toLowerCase().includes(query) ||
        b.mobile.includes(query)
    ).sort((x, y) => new Date(y.date) - new Date(x.date));

    if (filtered.length === 0) {
        container.innerHTML = `<tr><td colspan="6" class="text-center">No lab bookings found.</td></tr>`;
        return;
    }

    container.innerHTML = filtered.map(b => {
        let actionsRowHTML = '';
        if (b.status === "completed" && b.reportsReleased) {
            actionsRowHTML = `
                <div class="admin-action-btn-row">
                    <button class="btn btn-sm btn-secondary" onclick="openReportViewer('${b.id}')">View Report</button>
                    <button class="btn btn-sm btn-secondary" onclick="openEditReportModal('${b.id}')">Edit Values</button>
                </div>
            `;
        } else {
            actionsRowHTML = `
                <div class="admin-action-btn-row">
                    <button class="btn btn-sm btn-primary" onclick="openEditReportModal('${b.id}')">Compile Results</button>
                </div>
            `;
        }

        return `
            <tr>
                <td><strong>${b.id}</strong></td>
                <td>
                    <strong>${b.patientName}</strong> (${b.age}/${b.gender})
                    <div class="small-text">${b.mobile} | ${b.email}</div>
                    ${b.collectionType === 'Home Collection' ? `<div class="small-text" style="color: var(--primary-teal-dark)">🏡 Address: ${b.address}</div>` : '<div class="small-text">🚶 Lab Walk-in</div>'}
                </td>
                <td>
                    <div style="max-width: 250px; font-weight:600;">${b.tests.join(", ")}</div>
                    <div class="small-text">Slot: ${formatDate(b.date)} (${b.slot})</div>
                </td>
                <td><strong>₹${b.total}</strong><br><span class="small-text">Saved: ₹${b.discount} (${b.couponCode})</span></td>
                <td>
                    <select class="status-pill ${b.status}" onchange="changeBookingStatus('${b.id}', this.value)" style="border:none; font-weight:700; cursor:pointer;">
                        <option value="scheduled" ${b.status === 'scheduled' ? 'selected' : ''}>Scheduled</option>
                        <option value="collected" ${b.status === 'collected' ? 'selected' : ''}>Sample Collected</option>
                        <option value="processing" ${b.status === 'processing' ? 'selected' : ''}>Processing</option>
                        <option value="completed" ${b.status === 'completed' ? 'selected' : ''}>Completed</option>
                    </select>
                </td>
                <td>${actionsRowHTML}</td>
            </tr>
        `;
    }).join('');
}

function filterAdminBookings() {
    renderAdminBookings();
}

function changeBookingStatus(bookingId, newStatus) {
    const booking = State.bookings.find(b => b.id === bookingId);
    if (!booking) return;

    booking.status = newStatus;
    
    // If transitioning to completed but no report values compiled, alert them to enter results
    if (newStatus === "completed" && (!booking.reportValues || Object.keys(booking.reportValues).length === 0)) {
        showToast("Results Required", `Booking ${bookingId} marked completed. Please compiler actual biomarker readings!`, "warning");
        openEditReportModal(bookingId);
    } else {
        State.saveState();
        showToast("Status Updated", `Booking ${bookingId} transitioned to ${newStatus}.`);
        renderAdminBookings();
    }
}

// --------------------------------------------------------------------------
// 13. COMPILED RESULTS EDITOR MODAL FOR ADMIN
// --------------------------------------------------------------------------
let activeEditingBookingId = null;

function openEditReportModal(bookingId) {
    const booking = State.bookings.find(b => b.id === bookingId);
    if (!booking) return;

    activeEditingBookingId = bookingId;

    document.getElementById("edit-val-booking-id").innerText = booking.id;
    document.getElementById("edit-val-patient-name").innerText = booking.patientName;

    const container = document.getElementById("edit-parameters-inputs-container");
    if (!container) return;

    // Map which parameters belong to this booking tests
    // Check keyword matching on tests selected
    let inputsHTML = '';

    const testNamesStr = booking.tests.join(" ").toLowerCase();

    if (testNamesStr.includes("complete blood count") || testNamesStr.includes("cbc")) {
        inputsHTML += `
            <h5 style="color: var(--primary-teal); margin-top: 8px;">CBC Parameters</h5>
            <div class="edit-param-row">
                <label>Hemoglobin (Hb)</label>
                <input type="number" step="0.1" id="val-hemoglobin" value="${booking.reportValues["Hemoglobin"]?.val || 14.0}">
                <span class="small-text">Ref: 13.5 - 17.5 g/dL</span>
            </div>
            <div class="edit-param-row">
                <label>White Blood Cells</label>
                <input type="number" id="val-wbc" value="${booking.reportValues["White Blood Cells"]?.val || 7000}">
                <span class="small-text">Ref: 4000 - 11000 /cumm</span>
            </div>
            <div class="edit-param-row">
                <label>Platelets</label>
                <input type="number" id="val-platelets" value="${booking.reportValues["Platelets"]?.val || 250000}">
                <span class="small-text">Ref: 150000 - 450000 /cumm</span>
            </div>
        `;
    }

    if (testNamesStr.includes("diabetes") || testNamesStr.includes("sugar") || testNamesStr.includes("full body")) {
        inputsHTML += `
            <h5 style="color: var(--primary-teal); margin-top: 12px;">Glucose Markers</h5>
            <div class="edit-param-row">
                <label>Fasting Blood Sugar</label>
                <input type="number" id="val-sugar" value="${booking.reportValues["Fasting Blood Sugar"]?.val || 90}">
                <span class="small-text">Ref: 70 - 100 mg/dL</span>
            </div>
            <div class="edit-param-row">
                <label>HbA1c Level</label>
                <input type="number" step="0.1" id="val-hba1c" value="${booking.reportValues["HbA1c"]?.val || 5.4}">
                <span class="small-text">Ref: 4.0 - 5.6 %</span>
            </div>
        `;
    }

    if (testNamesStr.includes("thyroid") || testNamesStr.includes("t3") || testNamesStr.includes("full body")) {
        inputsHTML += `
            <h5 style="color: var(--primary-teal); margin-top: 12px;">Thyroid Hormones</h5>
            <div class="edit-param-row">
                <label>Total Triiodothyronine (T3)</label>
                <input type="number" step="0.1" id="val-t3" value="${booking.reportValues["T3"]?.val || 1.2}">
                <span class="small-text">Ref: 0.8 - 2.0 ng/mL</span>
            </div>
            <div class="edit-param-row">
                <label>Thyroxine (T4)</label>
                <input type="number" step="0.1" id="val-t4" value="${booking.reportValues["T4"]?.val || 7.2}">
                <span class="small-text">Ref: 4.8 - 12.0 ug/dL</span>
            </div>
            <div class="edit-param-row">
                <label>TSH (Thyroid Stimulating Hormone)</label>
                <input type="number" step="0.1" id="val-tsh" value="${booking.reportValues["TSH"]?.val || 2.5}">
                <span class="small-text">Ref: 0.45 - 4.5 uIU/mL</span>
            </div>
        `;
    }

    if (testNamesStr.includes("lipid") || testNamesStr.includes("cardiac") || testNamesStr.includes("full body")) {
        inputsHTML += `
            <h5 style="color: var(--primary-teal); margin-top: 12px;">Lipid Profile Panels</h5>
            <div class="edit-param-row">
                <label>Total Cholesterol</label>
                <input type="number" id="val-cholesterol" value="${booking.reportValues["Total Cholesterol"]?.val || 175}">
                <span class="small-text">Ref: 120 - 200 mg/dL</span>
            </div>
        `;
    }

    // Default fallback parameter for generic inputs
    if (inputsHTML === '') {
        inputsHTML = `
            <h5 style="color: var(--primary-teal); margin-top: 8px;">Diagnostic Finding</h5>
            <div class="edit-param-row">
                <label>Clinical Observed Output</label>
                <input type="text" id="val-generic" value="${booking.reportValues["Observed Marker"]?.val || 'Negative / Normal'}">
                <span class="small-text">Ref: Negative / Positive</span>
            </div>
        `;
    }

    container.innerHTML = inputsHTML;

    const overlay = document.getElementById("edit-report-modal-overlay");
    if (overlay) overlay.classList.add("active");
}

function closeEditReportModal() {
    const overlay = document.getElementById("edit-report-modal-overlay");
    if (overlay) overlay.classList.remove("active");
}

function triggerSaveReportValues() {
    // Mimic form submission
    const event = { preventDefault: () => {} };
    saveEditedReportValues(event);
}

function saveEditedReportValues(e) {
    e.preventDefault();
    const booking = State.bookings.find(b => b.id === activeEditingBookingId);
    if (!booking) return;

    const reportValues = {};

    // Helper builder functions
    function statusCheck(val, min, max) {
        if (val < min) return 'low';
        if (val > max) return 'high';
        return 'normal';
    }

    // CBC
    const hemoglobinEl = document.getElementById("val-hemoglobin");
    if (hemoglobinEl) {
        const val = parseFloat(hemoglobinEl.value);
        reportValues["Hemoglobin"] = { val: val, unit: "g/dL", min: 13.5, max: 17.5, status: statusCheck(val, 13.5, 17.5) };
    }
    const wbcEl = document.getElementById("val-wbc");
    if (wbcEl) {
        const val = parseInt(wbcEl.value);
        reportValues["White Blood Cells"] = { val: val, unit: "/cumm", min: 4000, max: 11000, status: statusCheck(val, 4000, 11000) };
    }
    const plateletsEl = document.getElementById("val-platelets");
    if (plateletsEl) {
        const val = parseInt(plateletsEl.value);
        reportValues["Platelets"] = { val: val, unit: "/cumm", min: 150000, max: 450000, status: statusCheck(val, 150000, 450000) };
    }

    // Sugar
    const sugarEl = document.getElementById("val-sugar");
    if (sugarEl) {
        const val = parseInt(sugarEl.value);
        reportValues["Fasting Blood Sugar"] = { val: val, unit: "mg/dL", min: 70, max: 100, status: statusCheck(val, 70, 100) };
    }
    const hba1cEl = document.getElementById("val-hba1c");
    if (hba1cEl) {
        const val = parseFloat(hba1cEl.value);
        reportValues["HbA1c"] = { val: val, unit: "%", min: 4.0, max: 5.6, status: statusCheck(val, 4.0, 5.6) };
    }

    // Thyroid
    const t3El = document.getElementById("val-t3");
    if (t3El) {
        const val = parseFloat(t3El.value);
        reportValues["T3"] = { val: val, unit: "ng/mL", min: 0.8, max: 2.0, status: statusCheck(val, 0.8, 2.0) };
    }
    const t4El = document.getElementById("val-t4");
    if (t4El) {
        const val = parseFloat(t4El.value);
        reportValues["T4"] = { val: val, unit: "ug/dL", min: 4.8, max: 12.0, status: statusCheck(val, 4.8, 12.0) };
    }
    const tshEl = document.getElementById("val-tsh");
    if (tshEl) {
        const val = parseFloat(tshEl.value);
        reportValues["TSH"] = { val: val, unit: "uIU/mL", min: 0.45, max: 4.5, status: statusCheck(val, 0.45, 4.5) };
    }

    // Cholesterol
    const cholesterolEl = document.getElementById("val-cholesterol");
    if (cholesterolEl) {
        const val = parseInt(cholesterolEl.value);
        reportValues["Total Cholesterol"] = { val: val, unit: "mg/dL", min: 120, max: 200, status: statusCheck(val, 120, 200) };
    }

    // Generic
    const genericEl = document.getElementById("val-generic");
    if (genericEl) {
        const valStr = genericEl.value;
        const status = valStr.toLowerCase().includes("positive") || valStr.toLowerCase().includes("high") ? 'high' : 'normal';
        reportValues["Observed Marker"] = { val: valStr, unit: "Index", min: "Negative", max: "Negative", status: status };
    }

    // Update database
    booking.reportValues = reportValues;
    booking.status = "completed";
    booking.reportsReleased = true;

    State.saveState();
    closeEditReportModal();
    showToast("Reports Published", `Digital lab report values successfully saved for ID ${booking.id}.`);
    
    // Refresh Admin table
    renderAdminBookings();
}

// --------------------------------------------------------------------------
// 14. ADMIN CAMPAIGN COUPONS MANAGER
// --------------------------------------------------------------------------
function renderAdminCoupons() {
    const container = document.getElementById("admin-coupons-container");
    if (!container) return;

    container.innerHTML = State.coupons.map(c => `
        <div class="admin-coupon-row-item">
            <div>
                <strong>${c.code} (${c.discountPercent}% Off)</strong>
                <div class="small-text">${c.description}</div>
                <div class="small-text">Expiry: ${formatDate(c.expiry)}</div>
            </div>
            <button class="btn btn-sm btn-secondary" onclick="deleteCouponCode('${c.code}')">Delete</button>
        </div>
    `).join('');
}

function handleCreateCoupon(e) {
    e.preventDefault();
    const code = document.getElementById("new-coupon-code").value.trim().toUpperCase();
    const discount = parseInt(document.getElementById("new-coupon-discount").value);
    const expiry = document.getElementById("new-coupon-expiry").value;
    const desc = document.getElementById("new-coupon-desc").value.trim();

    // Check duplicate
    if (State.coupons.some(c => c.code === code)) {
        showToast("Duplicate Code", "A promotion campaign already exists for that code.", "danger");
        return;
    }

    const newCoupon = {
        code: code,
        discountPercent: discount,
        expiry: expiry,
        description: desc
    };

    State.coupons.push(newCoupon);
    State.saveState();

    document.getElementById("admin-new-coupon-form").reset();
    showToast("Coupon Published", `Promo code "${code}" is now live across the platform.`);
    renderAdminCoupons();
}

function deleteCouponCode(codeStr) {
    const idx = State.coupons.findIndex(c => c.code === codeStr);
    if (idx > -1) {
        State.coupons.splice(idx, 1);
        State.saveState();
        showToast("Coupon Deleted", `Promo code "${codeStr}" removed from campaigns.`);
        renderAdminCoupons();
    }
}

// --------------------------------------------------------------------------
// 15. ADMIN TEST CATALOG EDITOR DIRECTORY
// --------------------------------------------------------------------------
function renderAdminCatalog() {
    const container = document.getElementById("admin-catalog-table-body");
    if (!container) return;

    container.innerHTML = State.tests.map(test => `
        <tr>
            <td>
                <strong>${test.name}</strong>
                <div class="small-text">${test.category} | ${test.tat} | ${test.parametersCount} Params</div>
            </td>
            <td>
                <strong>₹${test.discountPrice}</strong> <span class="small-text" style="text-decoration: line-through;">₹${test.price}</span>
            </td>
            <td>
                <button class="btn btn-sm btn-secondary" onclick="deleteCatalogTest('${test.id}')">Remove</button>
            </td>
        </tr>
    `).join('');
}

function handleCreateTest(e) {
    e.preventDefault();
    const name = document.getElementById("new-test-name").value.trim();
    const category = document.getElementById("new-test-category").value;
    const price = parseInt(document.getElementById("new-test-price").value);
    const discountInput = document.getElementById("new-test-discount").value;
    const discountPrice = discountInput ? parseInt(discountInput) : price;
    const tat = document.getElementById("new-test-tat").value.trim();
    const params = parseInt(document.getElementById("new-test-params").value);
    const prep = document.getElementById("new-test-prep").value.trim();

    // Create unique ID
    const nextIdNum = Math.max(...State.tests.map(t => parseInt(t.id.split('-')[1]))) + 1;
    const testId = `T-${nextIdNum < 10 ? '0' + nextIdNum : nextIdNum}`;

    const newTest = {
        id: testId,
        name: name,
        category: category,
        price: price,
        discountPrice: discountPrice,
        tat: tat,
        parametersCount: params,
        prep: prep
    };

    State.tests.push(newTest);
    State.saveState();

    document.getElementById("admin-new-test-form").reset();
    showToast("Test Created", `Diagnostic panel "${name}" added to public catalog.`);
    renderAdminCatalog();
}

function deleteCatalogTest(testId) {
    const idx = State.tests.findIndex(t => t.id === testId);
    if (idx > -1) {
        const testName = State.tests[idx].name;
        State.tests.splice(idx, 1);
        State.saveState();
        showToast("Test Removed", `Diagnostic panel "${testName}" removed from catalog.`);
        renderAdminCatalog();
    }
}

// RESTORE MOCK DATABASES SEED DATA
function seedMockBookings() {
    State.seedDefaults();
    showToast("System Re-seeded", "Demo records restored to default baseline configurations.");
    
    // Logout session
    State.activeUser = null;

    // Refresh active panel
    if (activeAdminTab === 'bookings') renderAdminBookings();
    if (activeAdminTab === 'coupons') renderAdminCoupons();
    if (activeAdminTab === 'catalog') renderAdminCatalog();
}

// --------------------------------------------------------------------------
// 16. GLOBAL TOAST NOTIFICATION ENGINE
// --------------------------------------------------------------------------
function showToast(title, message, type = "success") {
    const container = document.getElementById("app-toast-container");
    if (!container) return;

    // Update border color based on status
    if (type === "danger") {
        container.style.borderLeftColor = "var(--danger)";
    } else if (type === "warning") {
        container.style.borderLeftColor = "var(--warning)";
    } else {
        container.style.borderLeftColor = "var(--primary-teal)";
    }

    container.innerHTML = `
        <div class="toast-title">${title}</div>
        <div class="toast-body">${message}</div>
    `;

    container.classList.add("active");

    // Clear previous timeout if exists
    if (window.toastTimeout) {
        clearTimeout(window.toastTimeout);
    }

    window.toastTimeout = setTimeout(() => {
        container.classList.remove("active");
    }, 4000);
}
