// ============================
// INIT
// ============================

document.addEventListener("DOMContentLoaded", function () {

    const isLoggedIn = sessionStorage.getItem("loggedIn");

    let currentUser = JSON.parse(localStorage.getItem("currentUser"));

    if (isLoggedIn === "true" && currentUser) {

        showApp();

        document.getElementById("welcomeUser").innerText =
            `Welcome, ${currentUser.name} ☕`;

        document.getElementById("navProfile").src =
            currentUser.profilePic || "images/pic-web/luh.png";

    } else {

        showIntro();
    }

    renderCart();
});

// ============================
// PAGE STATES (CLEAN FIX)
// ============================
function showIntro() {

    // SHOW intro
    const intro = document.getElementById("intro");
    intro.style.display = "flex";

    // IMPORTANT: ensure inner content visible
    intro.style.visibility = "visible";
    intro.style.opacity = "1";

    // HIDE login/signup
    document.getElementById("login").style.display = "none";
    document.getElementById("signup").style.display = "none";

    // HIDE main app
    document.querySelector("header").style.display = "none";

    document.querySelectorAll("main section").forEach(sec => {
        sec.style.display = "none";
    });

    document.getElementById("cart").style.display = "none";

    document.body.classList.add("locked");
}

function showApp() {

    // hide intro pages
    document.getElementById("intro").style.display = "none";
    document.getElementById("signup").style.display = "none";
    document.getElementById("login").style.display = "none";

    // show header
    document.querySelector("header").style.display = "block";

    // show ALL main sections
    document.getElementById("home").style.display = "block";
    document.getElementById("about").style.display = "block";
    document.getElementById("menu").style.display = "block";
    document.getElementById("feedback").style.display = "block";
    document.getElementById("contact").style.display = "block";
    document.getElementById("cart").style.display = "block";

    document.body.classList.remove("locked");

    window.location.href = "#home";
}

// ============================
// NAVIGATION
// ============================

function showSignup() {
    document.getElementById("intro").style.display = "none";
    document.getElementById("login").style.display = "none";
    document.getElementById("signup").style.display = "flex";
}

function showLogin() {
    document.getElementById("intro").style.display = "none";
    document.getElementById("signup").style.display = "none";
    document.getElementById("login").style.display = "flex";
}
// ============================
// SIGNUP
// ============================

function signup() {

    let name = document.getElementById("su-name").value;
    let email = document.getElementById("su-email").value;
    let password = document.getElementById("su-password").value;
    let confirm = document.getElementById("su-confirm").value;
    let file = document.getElementById("su-profile").files[0];
    let error = document.getElementById("su-error");

    error.textContent = "";

    if (!name || !email || !password || !confirm) {
        error.textContent = "Please fill all fields";
        return;
    }

    if (password !== confirm) {
        error.textContent = "Passwords do not match";
        return;
    }

    let users = JSON.parse(localStorage.getItem("users")) || [];

    let exists = users.find(user => user.email === email);

    if (exists) {
        error.textContent = "Email already registered!";
        return;
    }

    // 🔥 convert image to base64
    if (file) {
        let reader = new FileReader();

        reader.onload = function () {

            let profilePic = reader.result;

            users.push({ name, email, password, profilePic });

            localStorage.setItem("users", JSON.stringify(users));

            alert("Account created!");
            showLogin();
        };

        reader.readAsDataURL(file);

    } else {

        // default avatar
        let profilePic = "https://i.imgur.com/HeIi0wU.png";

        users.push({ name, email, password, profilePic });

        localStorage.setItem("users", JSON.stringify(users));

        alert("Account created!");
        showLogin();
    }
}

// ============================
// LOGIN
// ============================

function login() {

    let email = document.getElementById("login-email").value;
    let password = document.getElementById("login-password").value;
    let error = document.getElementById("login-error");

    let users = JSON.parse(localStorage.getItem("users")) || [];

    let user = users.find(u => u.email === email && u.password === password);

    if (user) {

        localStorage.setItem("currentUser", JSON.stringify(user));
        sessionStorage.setItem("loggedIn", "true");

        showApp();

        document.getElementById("welcomeUser").innerText =
            "Welcome, " + user.name + " ☕";

        document.getElementById("navProfile").src =
            user.profilePic || "images/pic-web/luh.png";

    } else {
        error.textContent = "Wrong email or password";
    }
}

// ============================
// LOGOUT
// ============================
function logout() {

    // 1. CLEAR DATA
    localStorage.removeItem("currentUser");
    sessionStorage.removeItem("loggedIn");

    // 2. RESET UI ELEMENTS (SAFE CHECK)
    const welcome = document.getElementById("welcomeUser");
    const profile = document.getElementById("navProfile");

    if (welcome) {
        welcome.innerText = "";
    }

    if (profile) {
        profile.src = "images/pic-web/luh.png";
    }

    // 3. HIDE MAIN APP
    document.getElementById("home").style.display = "none";
    document.getElementById("about").style.display = "none";
    document.getElementById("menu").style.display = "none";
    document.getElementById("feedback").style.display = "none";
    document.getElementById("contact").style.display = "none";
    document.getElementById("cart").style.display = "none";

    document.querySelector("header").style.display = "none";

    // 4. SHOW INTRO PAGE (IMPORTANT 🔥)
    document.getElementById("intro").style.display = "flex";
    document.getElementById("login").style.display = "none";
    document.getElementById("signup").style.display = "none";
}

// ============================
// CART SYSTEM
// ============================

let cart = JSON.parse(localStorage.getItem("cart")) || [];

function addToCart(name, price) {

    cart.push({ name, price });

    localStorage.setItem("cart", JSON.stringify(cart));

    renderCart();
}

function orderNow(name, price) {

    addToCart(name, price);

    window.location.href = "#cart";
}


// ============================
// RENDER CART
// ============================

function renderCart() {

    const container = document.getElementById("cart-items");
    const totalBox = document.getElementById("total");

    if (!container || !totalBox) return;

    container.innerHTML = "";

    let total = 0;

    cart.forEach((item, index) => {

        total += item.price;

        container.innerHTML += `
            <div class="cart-item">
                <span>${item.name} - ₱${item.price}</span>
                <button onclick="removeItem(${index})">Remove</button>
            </div>
        `;
    });

    totalBox.innerText = "Total: ₱" + total;
}


// REMOVE ITEM
function removeItem(index) {

    cart.splice(index, 1);

    localStorage.setItem("cart", JSON.stringify(cart));

    renderCart();
}


// ============================
// FEEDBACK SLIDER
// ============================

let currentIndex = 0;

function moveFeedback(direction) {

    const container = document.getElementById("feedbackContainer");
    const cards = document.querySelectorAll(".feedback-card");

    const visibleCards = 3;

    currentIndex += direction;

    if (currentIndex < 0) currentIndex = 0;

    if (currentIndex > cards.length - visibleCards) {
        currentIndex = cards.length - visibleCards;
    }

    const cardWidth = cards[0].offsetWidth + 20;

    container.style.transform =
        `translateX(-${currentIndex * cardWidth}px)`;
}


// ============================
// MENU + UI
// ============================

function toggleMenu() {
    document.getElementById("navMenu").classList.toggle("show");
}

function searchMenu() {

    let input = document.getElementById("searchInput").value.toLowerCase();
    let cards = document.querySelectorAll(".menu-card");

    cards.forEach(card => {

        let title = card.querySelector("h3").textContent.toLowerCase();

        card.style.display = title.includes(input) ? "block" : "none";
    });
}

function goToCart() {
    window.location.href = "#cart";
}


// ============================
// ORDER SYSTEM (FIXED CLEAN VERSION)
// ============================

function openOrder() {

    let total = cart.reduce((sum, item) => sum + item.price, 0);

    document.getElementById("orderSummary").innerText =
        `Total Items: ${cart.length} | Total: ₱${total}`;

    document.getElementById("orderModal").style.display = "flex";
}

function closeOrder() {
    document.getElementById("orderModal").style.display = "none";
}


function placeOrder() {

    let address = document.getElementById("address").value;

    if (!address) {
        alert("Please enter your address!");
        return;
    }

    alert(`Order placed successfully ☕!`);

    cart = [];
    localStorage.removeItem("cart");
    renderCart();

    // reset everything
    document.getElementById("address").value = "";

    closeOrder(); // IMPORTANT
}

// ============================
// USER FEEDBACK SYSTEM
// ============================

let rating = 0;


// STAR CLICK
function setRating(star) {

    rating = star;

    let stars = document.querySelectorAll("#feedbackStars span");

    stars.forEach((s, index) => {

        s.textContent = index < star ? "⭐" : "☆";
    });
}


// ADD FEEDBACK
function addFeedback() {

    let name = document.getElementById("fb-name").value;

    let comment =
        document.getElementById("fb-comment").value;

    if (!name || !comment || rating === 0) {

        alert("Complete all fields + stars");

        return;
    }

    // FEEDBACK WRAPPER
    const container =
        document.getElementById("feedbackContainer");

    // CREATE NEW CARD
    const card = document.createElement("div");

    card.className = "feedback-card";

    card.innerHTML = `

    <img src="images/pic-web/luh.png">

    <h3>${name}</h3>

    <div class="stars">
        ${"⭐".repeat(rating)}${"☆".repeat(5 - rating)}
    </div>

    <p>"${comment}"</p>
`;

    // ADD TO FEEDBACK SECTION
    container.appendChild(card);

    // RESET
    document.getElementById("fb-name").value = "";

    document.getElementById("fb-comment").value = "";

    rating = 0;

    let stars = document.querySelectorAll("#feedbackStars span");

    stars.forEach(s => s.innerHTML = "☆");
}

function togglePassword(id, icon) {

    let input = document.getElementById(id);

    if (input.type === "password") {
        input.type = "text";
        icon.classList.remove("fa-eye");
        icon.classList.add("fa-eye-slash");
    } else {
        input.type = "password";
        icon.classList.remove("fa-eye-slash");
        icon.classList.add("fa-eye");
    }
}