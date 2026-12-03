window.addEventListener('load', () => {
    setTimeout(() => {
        document.getElementById('loader').classList.add('hide');
    }, 900);
});

const toast = document.getElementById('toast');
const toastText = document.getElementById('toastText');
let toastTimer;

function showToast(msg) {
    toastText.textContent = msg;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
        toast.classList.remove('show');
    }, 2600);
}

document.addEventListener('click', (e) => {
    const btn = e.target.closest('button, .cat-card, .inst-card, .search, .shop');
    if (btn) {
        btn.classList.remove('click-pulse');
        void btn.offsetWidth;
        btn.classList.add('click-pulse');
    }
});

const revealItems = document.querySelectorAll('.reveal');
const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, { threshold: 0.12 });

revealItems.forEach((el) => observer.observe(el));

const navLinks = document.querySelectorAll('.nav-link');
navLinks.forEach((link) => {
    link.addEventListener('click', () => {
        navLinks.forEach((item) => item.classList.remove('active'));
        link.classList.add('active');
    });
});

const searchInput = document.getElementById('input');
const courseCards = document.querySelectorAll('.course-card');

function filterCourses(query) {
    const text = query.trim().toLowerCase();
    courseCards.forEach((card) => {
        const title = card.dataset.title.toLowerCase();
        card.style.display = title.includes(text) ? 'block' : 'none';
    });
}

document.getElementById('heroSearchBtn').addEventListener('click', () => {
    filterCourses(searchInput.value);
    document.getElementById('courses').scrollIntoView({ behavior: 'smooth' });
    showToast(searchInput.value ? `Showing results for "${searchInput.value}"` : 'Showing all courses');
});

searchInput.addEventListener('keyup', (e) => {
    if (e.key === 'Enter') {
        document.getElementById('heroSearchBtn').click();
    }
});

document.getElementById('headerSearchBtn').addEventListener('click', () => {
    searchInput.scrollIntoView({ behavior: 'smooth', block: 'center' });
    searchInput.focus();
});

const catCards = document.querySelectorAll('.cat-card');
catCards.forEach((card) => {
    card.addEventListener('click', () => {
        catCards.forEach((c) => c.classList.remove('active'));
        card.classList.add('active');
        const cat = card.dataset.cat;
        courseCards.forEach((course) => {
            if (cat === 'all' || cat === 'photo' || cat === 'lang') {
                course.style.display = 'block';
            } else {
                course.style.display = course.dataset.cat === cat ? 'block' : 'none';
            }
        });
        showToast(`${card.querySelector('h4').textContent} category selected`);
    });
});

document.getElementById('viewAllCat').addEventListener('click', () => {
    catCards.forEach((c) => c.classList.remove('active'));
    catCards[0].classList.add('active');
    courseCards.forEach((course) => (course.style.display = 'block'));
    showToast('Showing all categories');
});

let cart = [];
const cartModal = document.getElementById('cartModal');
const cartItemsBox = document.getElementById('cartItems');
const cartCount = document.getElementById('cartCount');
const modalCartCount = document.getElementById('modalCartCount');
const cartTotal = document.getElementById('cartTotal');

function updateCartUI() {
    cartCount.textContent = cart.length;
    modalCartCount.textContent = cart.length;
    if (cart.length === 0) {
        cartItemsBox.innerHTML = '<p class="empty-msg">Your cart is empty.</p>';
        cartTotal.textContent = '$0';
        return;
    }
    let total = 0;
    cartItemsBox.innerHTML = cart.map((item, idx) => {
        total += item.price;
        return `
            <div class="cart-item">
                <div>
                    <h5>${item.name}</h5>
                    <span>$${item.price}</span>
                </div>
                <button class="remove-item" data-index="${idx}"><i class="fa-solid fa-trash"></i></button>
            </div>
        `;
    }).join('');
    cartTotal.textContent = `$${total}`;
}

function addToCart(name, price) {
    cart.push({ name, price: Number(price) });
    updateCartUI();
    showToast(`"${name}" added to cart`);
}

document.querySelectorAll('.enroll-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
        addToCart(btn.dataset.name, btn.dataset.price);
    });
});

document.getElementById('featuredAddCart').addEventListener('click', function () {
    addToCart(this.dataset.name, this.dataset.price);
});

cartItemsBox.addEventListener('click', (e) => {
    const removeBtn = e.target.closest('.remove-item');
    if (removeBtn) {
        cart.splice(Number(removeBtn.dataset.index), 1);
        updateCartUI();
        showToast('Course removed from cart');
    }
});

document.getElementById('cartBtn').addEventListener('click', () => cartModal.classList.add('open'));
document.getElementById('closeCart').addEventListener('click', () => cartModal.classList.remove('open'));
document.getElementById('checkoutBtn').addEventListener('click', () => {
    if (cart.length === 0) {
        showToast('Your cart is empty');
        return;
    }
    cart = [];
    updateCartUI();
    cartModal.classList.remove('open');
    showToast('Enrollment completed successfully!');
});

const signinModal = document.getElementById('signinModal');
document.getElementById('signin').addEventListener('click', () => signinModal.classList.add('open'));
document.getElementById('closeSignin').addEventListener('click', () => signinModal.classList.remove('open'));
document.getElementById('signinForm').addEventListener('submit', (e) => {
    e.preventDefault();
    signinModal.classList.remove('open');
    showToast('Welcome back to Learnify!');
});

[cartModal, signinModal].forEach((modal) => {
    modal.addEventListener('click', (e) => {
        if (e.target === modal) modal.classList.remove('open');
    });
});

const coursesGrid = document.getElementById('coursesGrid');
document.getElementById('courseNext').addEventListener('click', () => {
    coursesGrid.appendChild(coursesGrid.firstElementChild);
});
document.getElementById('coursePrev').addEventListener('click', () => {
    coursesGrid.insertBefore(coursesGrid.lastElementChild, coursesGrid.firstElementChild);
});

const testGrid = document.getElementById('testGrid');
document.getElementById('testNext').addEventListener('click', () => {
    testGrid.appendChild(testGrid.firstElementChild);
});
document.getElementById('testPrev').addEventListener('click', () => {
    testGrid.insertBefore(testGrid.lastElementChild, testGrid.firstElementChild);
});

const video = document.getElementById('promoVideo');
const centerPlayBtn = document.getElementById('centerPlayBtn');
const smallPlayBtn = document.getElementById('smallPlayBtn');
const videoFill = document.getElementById('videoFill');
const videoTime = document.getElementById('videoTime');
let demoPlaying = false;
let demoSeconds = 0;
let demoInterval;

function toggleDemoVideo() {
    if (video.getAttribute('src')) {
        if (video.paused) {
            video.play();
            centerPlayBtn.innerHTML = '<i class="fa-solid fa-pause"></i>';
            smallPlayBtn.innerHTML = '<i class="fa-solid fa-pause"></i>';
        } else {
            video.pause();
            centerPlayBtn.innerHTML = '<i class="fa-solid fa-play"></i>';
            smallPlayBtn.innerHTML = '<i class="fa-solid fa-play"></i>';
        }
        return;
    }
    demoPlaying = !demoPlaying;
    const icon = demoPlaying ? '<i class="fa-solid fa-pause"></i>' : '<i class="fa-solid fa-play"></i>';
    centerPlayBtn.innerHTML = icon;
    smallPlayBtn.innerHTML = icon;
    if (demoPlaying) {
        showToast('Video preview playing');
        demoInterval = setInterval(() => {
            demoSeconds = demoSeconds >= 24 ? 0 : demoSeconds + 1;
            videoFill.style.width = `${(demoSeconds / 24) * 100}%`;
            videoTime.textContent = `0:${demoSeconds < 10 ? '0' + demoSeconds : demoSeconds} / 0:24`;
        }, 1000);
    } else {
        clearInterval(demoInterval);
    }
}

centerPlayBtn.addEventListener('click', toggleDemoVideo);
smallPlayBtn.addEventListener('click', toggleDemoVideo);

document.getElementById('muteBtn').addEventListener('click', function () {
    video.muted = !video.muted;
    this.innerHTML = video.muted ? '<i class="fa-solid fa-volume-xmark"></i>' : '<i class="fa-solid fa-volume-high"></i>';
});

document.getElementById('fullBtn').addEventListener('click', () => {
    const box = document.querySelector('.video-box');
    if (box.requestFullscreen) box.requestFullscreen();
});

let completedLessons = 16;
document.getElementById('continueBtn').addEventListener('click', () => {
    completedLessons = completedLessons >= 16 ? 12 : completedLessons + 1;
    const pct = Math.round((completedLessons / 16) * 100);
    const offset = 339.29 - (339.29 * pct) / 100;
    document.getElementById('ringCircle').style.strokeDashoffset = offset;
    document.getElementById('ringText').textContent = `${pct}%`;
    document.getElementById('progPercent').textContent = `${pct}%`;
    document.getElementById('linearFill').style.width = `${pct}%`;
    document.getElementById('lessonsText').textContent = `${completedLessons} of 16 lessons completed`;
    showToast(`Progress updated: ${pct}%`);
});

document.getElementById('viewDetailsBtn').addEventListener('click', () => {
    showToast('Modern JavaScript: 16 lessons • 12h 30m • Certificate');
});

document.getElementById('viewAllInst').addEventListener('click', () => {
    showToast('All 40+ expert instructors loaded');
});

document.querySelectorAll('.inst-card').forEach((card) => {
    card.addEventListener('click', () => {
        showToast(`Instructor: ${card.querySelector('h4').textContent}`);
    });
});

document.getElementById('getStartedBtn').addEventListener('click', () => {
    signinModal.classList.add('open');
});

document.getElementById('newsletterForm').addEventListener('submit', (e) => {
    e.preventDefault();
    e.target.reset();
    showToast('Subscribed to Learnify updates!');
});

document.querySelectorAll('.footer-action, .social-link').forEach((link) => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        showToast('Opening Learnify page...');
    });
});