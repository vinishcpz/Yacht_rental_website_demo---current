function getRandomTimeWithin24Hours() {
    const hours = Math.floor(Math.random() * 24); // Random hours (0-23)
    const minutes = Math.floor(Math.random() * 60); // Random minutes (0-59)
    const seconds = Math.floor(Math.random() * 60); // Random seconds (0-59)
    return (hours * 3600 + minutes * 60 + seconds) * 1000; // Convert to milliseconds
}

// Function to get or set the offer end time in localStorage
function getOfferEndTime() {
    const storedEndTime = localStorage.getItem('offerEndTime');
    if (storedEndTime) {
        return parseInt(storedEndTime);
    } else {
        // Generate a new end time if none exists
        const now = new Date().getTime();
        const randomDuration = getRandomTimeWithin24Hours();
        const endTime = now + randomDuration;
        localStorage.setItem('offerEndTime', endTime);
        return endTime;
    }
}

// Function to update the countdown timer
function updateCountdown() {
    const now = new Date().getTime();
    let endTime = getOfferEndTime();
    let timeLeft = endTime - now;

    if (timeLeft <= 0) {
        // Generate a new random end time instead of expiring
        const randomDuration = getRandomTimeWithin24Hours();
        endTime = now + randomDuration;
        localStorage.setItem('offerEndTime', endTime);
        timeLeft = randomDuration;
    }

    const hours = Math.floor((timeLeft % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((timeLeft % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((timeLeft % (1000 * 60)) / 1000);

    document.getElementById('timer').innerHTML = `${hours}h ${minutes}m ${seconds}s`;
}

// Open the popup after 20 seconds
window.onload = function () {
    setTimeout(function () {
        const popup = new bootstrap.Modal(document.getElementById('offerPopup'));
        popup.show();
    }, 20000); // 20 seconds delay
};

// Start the countdown timer
const countdownInterval = setInterval(updateCountdown, 1000);
updateCountdown(); // Initial call to avoid 1-second delay





const slideContent = [
    {
        title: "Dubai Resident Exclusive Offer",
        subtitle: "Enjoy 5% to 15% OFF on Full-Day Yacht Rentals!",
        linkText: "BOOK YOUR LUXURY YACHT NOW",
        details: "Must be booked at least 3 days in advance.<br>Discount varies by date and yacht category.<br>Valid Emirates ID required at check-in.<br>Offer cannot be combined with other promotions or existing bookings.<br>Subject to availability, blackout dates, VAT, and additional charges."
    },
    {
        title: "Celebrate in Style – Group Special",
        subtitle: "Get up to 20% OFF for Groups of 8 or More!",
        linkText: "PLAN YOUR PARTY ON THE WATER",
        details: "Ideal for birthdays, engagements, or corporate events.<br>Must reserve at least 5 days ahead.<br>Offer valid on selected yachts only.<br>ID required for all guests on board.<br>Subject to availability, peak surcharges, and VAT."
    },
    {
        title: "Romantic Sunset Yacht Cruise",
        subtitle: "Flat 10% OFF on Evening Bookings!",
        linkText: "BOOK YOUR SUNSET CRUISE",
        details: "Available daily from 5 PM to 8 PM.<br>Includes complimentary soft drinks & snacks.<br>Limited slots — book at least 2 days in advance.<br>Not valid on holidays or festive weekends.<br>Subject to availability and weather conditions."
    }
];

// Update text content based on active slide
const updatePromoText = (slideIndex) => {
    const content = slideContent[slideIndex];
    document.getElementById('promo-title').textContent = content.title;
    document.getElementById('promo-subtitle').textContent = content.subtitle;
    document.getElementById('promo-link').textContent = content.linkText;
    document.getElementById('promo-details').innerHTML = content.details;
};

// Initialize Splide.js
const splide = new Splide('#promoSplide', {
    type: 'slide',
    perPage: 1,
    autoplay: true,
    interval: 3000,
    pauseOnHover: true
});

// Update text when slide changes
splide.on('move', (newIndex) => {
    updatePromoText(newIndex);
});

// Mount Splide
splide.mount();

// Initialize with the first slide's content
updatePromoText(0);

function checkAvailability(element) {
    // Prevent multiple clicks while loading
    if (element.classList.contains('loading') || element.classList.contains('available')) return;

    // Set loading state
    element.classList.add('loading');
    element.innerHTML = '<i class="bi bi-hourglass-split"></i> Checking<span class="loading-dots"></span>';

    // Simulate 3-second delay for checking availability
    setTimeout(() => {
        // Update to "Available" with green tick
        element.classList.remove('loading');
        element.classList.add('available');
        element.innerHTML = '<i class="bi bi-check-circle"></i> Available';
    }, 3000);
}

document.addEventListener('DOMContentLoaded', function () {
    const splide = new Splide('.splide', {
        type: 'slide',
        perPage: 1,
        autoplay: true,
        interval: 5000,
        pauseOnHover: true,
    });

    // Mount the Splide instance
    splide.mount();

    // Add custom arrow buttons
    const prevArrow = document.createElement('button');
    prevArrow.className = 'custom-arrow custom-arrow--prev';
    prevArrow.innerHTML = '<img src="/Svg-icons/previous-.svg">';
    prevArrow.addEventListener('click', () => splide.go('<'));

    const nextArrow = document.createElement('button');
    nextArrow.className = 'custom-arrow custom-arrow--next';
    nextArrow.innerHTML = '<img src="/Svg-icons/next.svg" alt="Next">';
    nextArrow.addEventListener('click', () => splide.go('>'));

    // Append custom arrows to the carousel container
    const carouselContainer = document.querySelector('.carousel-container');
    carouselContainer.appendChild(prevArrow);
    carouselContainer.appendChild(nextArrow);

    const paginationContainer = document.createElement('div');
    paginationContainer.className = 'custom-pagination';
    carouselContainer.appendChild(paginationContainer);

    // Add exactly 4 pagination buttons (one per slide)
    const slideCount = 4; // Hardcode to match the 4 slides
    for (let index = 0; index < slideCount; index++) {
        const button = document.createElement('button');
        button.className = 'custom-pagination__button';
        button.innerHTML = '<img src="/Svg-icons/dot-circle-svgrepo-com.svg" alt="Pagination Dot">';
        button.addEventListener('click', () => splide.go(index));
        paginationContainer.appendChild(button);
    }

    // Update active state for pagination
    const updatePagination = () => {
        const buttons = paginationContainer.querySelectorAll('.custom-pagination__button');
        buttons.forEach((button, index) => {
            button.classList.toggle('is-active', index === splide.index);
        });
    };

    splide.on('move', updatePagination);
    updatePagination(); // Initial call to set active state
});

function openPopup(url) {
    document.getElementById("popupFrame").src = url;
    document.getElementById("popup").style.display = "flex";
}

function closePopup() {
    document.getElementById("popup").style.display = "none";
    document.getElementById("popupFrame").src = ""; // optional: clear iframe
}