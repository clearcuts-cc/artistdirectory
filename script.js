let ARTISTS = [
    {
        id: 1,
        name: "Alex Thorne",
        role: "Photographer",
        experience: "8 Years",
        gender: "Male",
        age: 29,
        phone: "+1 (555) 123-4567",
        email: "alex.thorne@vault.com",
        address: "452 Sunset Blvd, Los Angeles, CA",
        education: "BFA in Photography, NYFA",
        payment: "$150/hr",
        special: "Urban Portraits",
        instagram: "alex_thorne_photo",
        facebook: "alexthorne.official",
        twitter: "thorne_lens",
        img: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=800"
    },
    {
        id: 2,
        name: "Elena Vance",
        role: "Musician",
        experience: "12 Years",
        gender: "Female",
        age: 31,
        phone: "+1 (555) 987-6543",
        email: "elena.v@sounds.com",
        address: "12 Music Row, Nashville, TN",
        education: "Master of Music, Berklee",
        payment: "$200/session",
        special: "Electric Cello",
        instagram: "elena_v_strings",
        facebook: "elenavance.music",
        twitter: "ev_cello",
        img: "https://images.unsplash.com/photo-1493225255756-d9584f8606e9?auto=format&fit=crop&q=80&w=800"
    },
    {
        id: 3,
        name: "Marcus Cole",
        role: "Filmmaker",
        experience: "6 Years",
        gender: "Male",
        age: 27,
        phone: "+1 (555) 444-2222",
        email: "m.cole@cinema.com",
        address: "88 Brooklyn Way, NY",
        education: "Film Studies, USC",
        payment: "$1200/day",
        special: "Cinematic Commercials",
        instagram: "marcus_frames",
        facebook: "marcuscole.film",
        twitter: "cole_director",
        img: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&q=80&w=800"
    },
    {
        id: 4,
        name: "Sasha Grey",
        role: "Visual Artist",
        experience: "5 Years",
        gender: "Female",
        age: 24,
        phone: "+1 (555) 000-1111",
        email: "sasha.g@canvas.com",
        address: "Art District Loft 4, Portland, OR",
        education: "Self-Taught / RISD Workshop",
        payment: "$500/piece",
        special: "Abstract Oil on Canvas",
        instagram: "sasha_paints",
        facebook: "sashagrey.art",
        twitter: "grey_palette",
        img: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=800"
    },
    {
        id: 5,
        name: "Julian Rossi",
        role: "Fashion Designer",
        experience: "10 Years",
        gender: "Male",
        age: 34,
        phone: "+1 (555) 777-8888",
        email: "j.rossi@couture.com",
        address: "Via della Moda 14, Milan / NY",
        education: "Fashion Design, Parsons",
        payment: "$300/consultation",
        special: "Sustainable Avant-Garde",
        instagram: "julian_rossi_design",
        facebook: "julianrossi.fashion",
        twitter: "rossi_threads",
        img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=800"
    },
    {
        id: 6,
        name: "Misty Chen",
        role: "Dancer",
        experience: "15 Years",
        gender: "Female",
        age: 28,
        phone: "+1 (555) 333-6666",
        email: "m.chen@motion.com",
        address: "22 Studio Lane, San Francisco, CA",
        education: "Classical Ballet, Juilliard",
        payment: "$100/hr",
        special: "Contemporary Fusion",
        instagram: "misty_moves",
        facebook: "mistychen.dance",
        twitter: "misty_dancer",
        img: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=800"
    },
    {
        id: 7,
        name: "David Park",
        role: "Photographer",
        experience: "4 Years",
        gender: "Male",
        age: 25,
        phone: "+1 (555) 111-9999",
        email: "david.p@lens.com",
        address: "505 Austin St, Austin, TX",
        education: "Digital Media, UT Austin",
        payment: "$80/hr",
        special: "Product & Still Life",
        instagram: "dp_stillness",
        facebook: "davidpark.photo",
        twitter: "dp_lensman",
        img: "https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?auto=format&fit=crop&q=80&w=800"
    },
    {
        id: 8,
        name: "Zara Ahmed",
        role: "Visual Artist",
        experience: "7 Years",
        gender: "Female",
        age: 30,
        phone: "+1 (555) 222-3333",
        email: "zara.a@gallery.com",
        address: "99 Shoreditch High, London, UK",
        education: "Fine Arts, Central Saint Martins",
        payment: "$1500/commission",
        special: "Digital Mural Art",
        instagram: "zara_draws_it",
        facebook: "zaraahmed.art",
        twitter: "zara_pixels",
        img: "https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?auto=format&fit=crop&q=80&w=800"
    }
];

// Selectors
const grid = document.getElementById('artist-grid');
const countDisplay = document.getElementById('artist-count');
const filterBtns = document.querySelectorAll('.filter-btn');
const modalOverlay = document.getElementById('modal-overlay');
const modalContent = document.getElementById('modal-content');
const closeModal = document.getElementById('close-modal');

// State
const MOCK_CREDENTIALS = { username: "admin", password: "password123" };
let isLoggedIn = false;
let currentUploadedPhoto = "";

/**
 * Renders the artist grid based on active filters and search/sort parameters.
 */
function renderArtists(roleFilter = "All") {
    if (!grid) return;
    grid.innerHTML = '';
    
    const searchTerm = document.getElementById('artist-search').value.toLowerCase();
    const sortBy = document.getElementById('sort-artists').value;
    
    let filtered = ARTISTS.filter(a => {
        const matchesRole = roleFilter === "All" || a.role === roleFilter;
        const matchesSearch = a.name.toLowerCase().includes(searchTerm) || a.special.toLowerCase().includes(searchTerm);
        return matchesRole && matchesSearch;
    });

    // Sorting
    if (sortBy === "name") {
        filtered.sort((a, b) => a.name.localeCompare(b.name));
    } else if (sortBy === "experience") {
        filtered.sort((a, b) => parseInt(b.experience) - parseInt(a.experience));
    } else if (sortBy === "age") {
        filtered.sort((a, b) => a.age - b.age);
    } else if (sortBy === "newest") {
        filtered.sort((a, b) => b.id - a.id);
    }
    
    countDisplay.innerText = `Showing ${filtered.length} Artist${filtered.length !== 1 ? 's' : ''}`;

    if (filtered.length === 0) {
        grid.innerHTML = `<div style="grid-column: 1/-1; text-align: center; padding: 50px; color: var(--muted);">No artists found matching your criteria.</div>`;
        return;
    }

    filtered.forEach((artist, index) => {
        const card = document.createElement('div');
        card.className = 'artist-card';
        card.style.animationDelay = `${index * 0.05}s`;
        card.innerHTML = `
            <div class="card-img-wrapper">
                <img src="${artist.img}" alt="${artist.name}" loading="lazy">
                <span class="role-badge">${artist.role}</span>
            </div>
            <div class="card-content">
                <h3>${artist.name}</h3>
                <span class="specialty">${artist.special}</span>
                <div class="card-meta">
                    <span><strong>Age</strong> ${artist.age}</span>
                    <span><strong>Exp</strong> ${artist.experience}</span>
                </div>
                <button class="view-btn" onclick="openPortfolio(${artist.id})">View Portfolio</button>
            </div>
        `;
        grid.appendChild(card);
        setTimeout(() => card.classList.add('visible', 'staggered-entry'), 10);
    });
}

/**
 * Opens the portfolio modal for a specific artist.
 */
function openPortfolio(id) {
    const artist = ARTISTS.find(a => a.id === id);
    if (!artist) return;

    modalContent.className = 'modal-content';
    modalContent.innerHTML = `
        <div class="modal-hero">
            <img src="${artist.img}" alt="${artist.name}" class="modal-avatar">
            <div class="modal-title-area">
                <div class="modal-badges">
                    <span class="badge" style="background: var(--bg); border-color: var(--orange-border);">${artist.role}</span>
                    <span class="badge" style="background: rgba(0,0,0,0.5);">${artist.experience} Exp</span>
                </div>
                <h2 class="bebas">${artist.name}</h2>
                <div class="stat-badges">
                    <div class="stat-item"><span>•</span> ${artist.gender}</div>
                    <div class="stat-item"><span>•</span> ${artist.age} Years Old</div>
                    <div class="stat-item"><span>•</span> ${artist.address.split(',').pop().trim()}</div>
                </div>
            </div>
        </div>
        <div class="modal-body">
            <div class="info-grid">
                <div class="info-section">
                    <h4>Professional Credentials</h4>
                    <div class="info-list">
                        <div class="info-item"><span class="info-label">Full Name</span><span class="info-value">${artist.name}</span></div>
                        <div class="info-item"><span class="info-label">Speciality</span><span class="info-value">${artist.special}</span></div>
                        <div class="info-item"><span class="info-label">Education</span><span class="info-value">${artist.education}</span></div>
                        <div class="info-item"><span class="info-label">Payment</span><span class="info-value">${artist.payment}</span></div>
                    </div>
                </div>
                <div class="info-section">
                    <h4>Direct Contact</h4>
                    <div class="info-list">
                        <div class="info-item"><span class="info-label">Phone</span><span class="info-value">${artist.phone}</span></div>
                        <div class="info-item"><span class="info-label">Email</span><span class="info-value">${artist.email}</span></div>
                    </div>
                    <div class="social-links" style="margin-top: 20px;">
                        ${artist.instagram ? `
                            <a href="https://instagram.com/${artist.instagram.replace('@', '')}" target="_blank" class="social-btn">
                                📸 Instagram
                            </a>
                        ` : ''}
                        ${artist.facebook ? `
                            <a href="${artist.facebook.startsWith('http') ? artist.facebook : `https://${artist.facebook}`}" target="_blank" class="social-btn">
                                🔗 Portfolio / Other
                            </a>
                        ` : ''}
                    </div>
                </div>
                <div class="info-section full-width">
                    <h4>Studio & Location</h4>
                    <p>${artist.address}</p>
                </div>
            </div>
        </div>
    `;
    modalOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closePortfolio() {
    modalOverlay.classList.remove('active');
    document.body.style.overflow = '';
}

/**
 * Toggles Password Visibility
 */
function togglePasswordVisibility() {
    const pwdInput = document.getElementById('password');
    const toggleIcon = document.querySelector('.toggle-password');
    if (pwdInput.type === 'password') {
        pwdInput.type = 'text';
        toggleIcon.innerText = '🔒';
    } else {
        pwdInput.type = 'password';
        toggleIcon.innerText = '👁️';
    }
}

/**
 * Handles Photo Upload & Preview
 */
function triggerPhotoUpload() { document.getElementById('photo-upload').click(); }
function previewPhoto(event) {
    const file = event.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (e) => {
        currentUploadedPhoto = e.target.result;
        const preview = document.getElementById('upload-preview');
        preview.src = currentUploadedPhoto;
        preview.style.display = 'block';
    };
    reader.readAsDataURL(file);
}

/**
 * Registration Form Handling
 */
function toggleManualRole(val) {
    const group = document.getElementById('manual-role-group');
    if (group) group.style.display = val === 'other' ? 'flex' : 'none';
}

function openAddArtistForm() {
    if (!isLoggedIn) {
        showNotification("Administrative access required. Please login.", "error");
        openLoginForm();
        return;
    }
    currentUploadedPhoto = "";
    modalContent.className = 'modal-content';
    modalContent.innerHTML = `
        <div class="form-header"><h2 class="bebas">Artist Registration</h2><p>Add new talent to the directory.</p></div>
        <form id="add-artist-form" onsubmit="handleArtistSubmit(event)">
            <div class="form-grid">
                <div class="form-group" style="grid-column: 1 / -1;">
                    <label>Profile Photo</label>
                    <div class="upload-zone" onclick="triggerPhotoUpload()">
                        <img id="upload-preview" class="upload-preview">
                        <div id="upload-placeholder">📷 <p>Upload Portrait</p></div>
                    </div>
                    <input type="file" id="photo-upload" accept="image/*" onchange="previewPhoto(event)" style="display:none;">
                </div>
                <div class="form-group">
                    <label>Role</label>
                    <select id="role" required onchange="toggleManualRole(this.value)">
                        <option>Photographer</option>
                        <option>Musician</option>
                        <option>Visual Artist</option>
                        <option>Filmmaker</option>
                        <option>Dancer</option>
                        <option value="other">Other (Manual Entry)</option>
                    </select>
                </div>
                <div class="form-group" id="manual-role-group" style="display: none;">
                    <label>Specify Role</label>
                    <input type="text" id="manual-role" placeholder="e.g. Sculptor">
                </div>
                <div class="form-group"><label>Gender</label><select id="gender" required><option>Male</option><option>Female</option><option>Non-Binary</option><option>Prefer not to say</option></select></div>
                <div class="form-group"><label>Age</label><input type="number" id="age" required></div>
                
                <div class="form-group"><label>Specialty</label><input type="text" id="specialty" required></div>
                <div class="form-group"><label>Experience</label><input type="text" id="experience" required placeholder="e.g. 5 Years"></div>
                
                <div class="form-group"><label>Education</label><input type="text" id="education" required placeholder="e.g. BFA in Film"></div>
                <div class="form-group"><label>Phone Number</label><input type="tel" id="phone" required></div>
                <div class="form-group"><label>Email</label><input type="email" id="email" required></div>
                <div class="form-group" style="grid-column: 1/-1;"><label>Address</label><input type="text" id="address" required></div>

                <div class="form-group"><label>Payment Amount</label><input type="text" id="payment_amt" required placeholder="e.g. $100"></div>
                <div class="form-group"><label>Payment Type</label><select id="payment_type" required><option>Per Hour</option><option>Per Session</option><option>Per Project</option><option>Commission Based</option></select></div>

                <div class="form-group"><label>Instagram Handle</label><input type="text" id="instagram" placeholder="@username"></div>
                <div class="form-group"><label>Other Social/Portfolio</label><input type="text" id="social_other" placeholder="URL or Handle"></div>
            </div>
            <div class="form-footer"><button type="submit" class="submit-btn">Add Artist</button></div>
        </form>
    `;
    modalOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function handleArtistSubmit(event) {
    event.preventDefault();
    const roleSelect = document.getElementById('role').value;
    const manualRole = document.getElementById('manual-role').value;
    const finalRole = roleSelect === 'other' ? manualRole : roleSelect;

    const newArtist = {
        id: Date.now(),
        name: document.getElementById('name').value,
        role: finalRole,
        gender: document.getElementById('gender').value,
        age: parseInt(document.getElementById('age').value),
        special: document.getElementById('specialty').value,
        experience: document.getElementById('experience').value,
        education: document.getElementById('education').value,
        phone: document.getElementById('phone').value,
        email: document.getElementById('email').value,
        address: document.getElementById('address').value,
        payment: `${document.getElementById('payment_amt').value} / ${document.getElementById('payment_type').value}`,
        instagram: document.getElementById('instagram').value,
        facebook: document.getElementById('social_other').value,
        img: currentUploadedPhoto || "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=800",
        twitter: "artist"
    };
    ARTISTS.unshift(newArtist);
    closePortfolio();
    renderArtists();
    showNotification("Artist successfully added to directory.", "success");
}

/**
 * Authentication & Notifications
 */
function showNotification(message, type = 'success') {
    const notify = document.getElementById('notification');
    const notifyText = document.getElementById('notification-text');
    const notifyIcon = notify.querySelector('.notification-icon');
    notifyText.innerText = message;
    notifyIcon.innerText = type === 'success' ? '✓' : '✕';
    notify.classList.remove('success', 'error');
    notify.classList.add(type, 'active');
    setTimeout(() => notify.classList.remove('active'), 4000);
}

function openLoginForm() {
    modalContent.className = 'modal-content modal-sm';
    modalContent.innerHTML = `
        <div class="form-header">
            <h2 class="bebas">ADMIN ACCESS</h2>
            <p>Enter your credentials to manage the directory.</p>
        </div>
        <form id="login-form" onsubmit="handleLogin(event)" class="form-grid">
            <div class="form-group">
                <label>Username</label>
                <input type="text" id="username" required value="admin" placeholder="admin">
            </div>
            <div class="form-group">
                <label>Password</label>
                <div class="password-wrapper">
                    <input type="password" id="password" required value="password123" placeholder="••••••••">
                    <span class="toggle-password" onclick="togglePasswordVisibility()">👁️</span>
                </div>
            </div>
            <div class="form-footer" style="padding: 0; margin-top: 10px;">
                <button type="submit" class="submit-btn">Authorize & Login</button>
            </div>
        </form>
    `;
    modalOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function handleLogin(event) {
    event.preventDefault();
    const u = document.getElementById('username').value;
    const p = document.getElementById('password').value;
    if (u === MOCK_CREDENTIALS.username && p === MOCK_CREDENTIALS.password) {
        isLoggedIn = true;
        document.getElementById('login-btn-nav').style.display = "none";
        document.getElementById('user-profile-icon').style.display = "flex";
        document.getElementById('add-artist-nav').style.display = "block";
        document.getElementById('add-artist-hero').style.display = "block";
        closePortfolio();
        showNotification("Welcome back, Administrator.");
    } else {
        const f = document.getElementById('login-form');
        f.classList.add('shake');
        setTimeout(() => f.classList.remove('shake'), 400);
        showNotification("Invalid credentials.", "error");
    }
}

function openProfileModal() {
    modalContent.className = 'modal-content modal-sm';
    modalContent.innerHTML = `
        <div class="modal-hero" style="background: linear-gradient(to right, var(--orange-dim), transparent);">
            <img src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=100" class="modal-avatar" alt="Admin">
            <div class="modal-title-area">
                <span class="badge">Active Session</span>
                <h2 class="bebas">Administrator</h2>
                <p>admin@artistvault.com</p>
            </div>
        </div>
        <div class="modal-body" style="text-align: center;">
            <button class="social-btn" onclick="handleLogout()" style="background: rgba(255,0,0,0.1); color: #ff4444; width: 100%;">Log Out</button>
        </div>
    `;
    modalOverlay.classList.add('active');
}

function handleLogout() {
    isLoggedIn = false;
    document.getElementById('login-btn-nav').style.display = "block";
    document.getElementById('user-profile-icon').style.display = "none";
    document.getElementById('add-artist-nav').style.display = "none";
    document.getElementById('add-artist-hero').style.display = "none";
    closePortfolio();
    showNotification("Successfully logged out.");
}

// Initialization
document.addEventListener('DOMContentLoaded', () => {
    renderArtists();
    
    // Controls
    document.getElementById('artist-search').addEventListener('input', () => renderArtists(document.querySelector('.filter-btn.active').dataset.role));
    document.getElementById('sort-artists').addEventListener('change', () => renderArtists(document.querySelector('.filter-btn.active').dataset.role));
    
    // Scroll handling
    const btt = document.getElementById('back-to-top');
    window.addEventListener('scroll', () => btt.classList.toggle('visible', window.scrollY > 500));
    btt.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

    // Filters
    filterBtns.forEach(btn => btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        renderArtists(btn.dataset.role);
    }));

    // Modal behavior
    closeModal.addEventListener('click', closePortfolio);
    modalOverlay.addEventListener('click', (e) => { if (e.target === modalOverlay) closePortfolio(); });
    
    // Profile Click
    const profileIcon = document.getElementById('user-profile-icon');
    if (profileIcon) {
        profileIcon.addEventListener('click', openProfileModal);
    }

    // Mobile Menu Toggle
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const navLinksContainer = document.getElementById('nav-links');
    
    if (mobileMenuBtn) {
        mobileMenuBtn.addEventListener('click', () => {
            mobileMenuBtn.classList.toggle('active');
            navLinksContainer.classList.toggle('active');
        });
    }

    // Close mobile menu on link click
    navLinksContainer.querySelectorAll('a, button').forEach(item => {
        item.addEventListener('click', () => {
            mobileMenuBtn.classList.remove('active');
            navLinksContainer.classList.remove('active');
        });
    });
});
