const params = new URLSearchParams(window.location.search);
const type = params.get("type");

/* NAVBAR COLOR CHANGE */
window.addEventListener("scroll", function () {
    const navbar = document.querySelector(".navbar");
    const hero = document.querySelector(".hero");

    if (!navbar) return;

    if (hero && window.scrollY < hero.offsetHeight - 80) {
        navbar.classList.remove("scrolled");
    } else {
        navbar.classList.add("scrolled");
    }
});

/* HOTEL DATA */
const data = {
    luxury: {
        title: "Luxury Hotels",
        img1: "images/luxury1.jpg",
        img2: "images/luxury2.jpg",
        deluxe: 300,
        standard: 180,
        desc1: "Premium luxury suite with elegant design, exclusive comfort, and a refined atmosphere for guests who want a high-end stay.",
        desc2: "Refined room offering luxury comfort at a balanced level with a relaxing and stylish environment.",
        features1: ["King Bed", "High-Speed WiFi", "Ocean View", "Jacuzzi", "Soundproof"],
        features2: ["Queen Bed", "High-Speed WiFi", "City View", "Soundproof"]
    },

    business: {
        title: "Business Hotels",
        img1: "images/business1.jpg",
        img2: "images/business2.jpg",
        deluxe: 220,
        standard: 140,
        desc1: "Executive suite tailored for productivity, privacy, and comfort during business trips.",
        desc2: "Comfortable business room with useful workspace features for short or professional stays.",
        features1: ["Queen Bed", "Fast WiFi", "Workspace", "City View", "Soundproof"],
        features2: ["Standard Bed", "WiFi", "Workspace", "City View"]
    },

    family: {
        title: "Family Hotels",
        img1: "images/family1.jpg",
        img2: "images/family2.jpg",
        deluxe: 160,
        standard: 100,
        desc1: "Spacious family suite designed for group comfort, relaxation, and shared moments.",
        desc2: "Relaxing room ideal for small families who need comfort and practical space.",
        features1: ["King Bed", "WiFi", "Family Space", "Pool Access"],
        features2: ["Queen Bed", "WiFi", "Family Space"]
    },

    budget: {
        title: "Budget Hotels",
        img1: "images/budget1.jpg",
        img2: "images/budget2.jpg",
        deluxe: 100,
        standard: 60,
        desc1: "Affordable upgraded room with essential comfort, clean design, and good value.",
        desc2: "Simple and functional stay for short visits with the basic needs covered.",
        features1: ["Queen Bed", "WiFi", "City View"],
        features2: ["Standard Bed", "WiFi"]
    },

    beach: {
        title: "Beach Resorts",
        img1: "images/beach1.jpg",
        img2: "images/beach2.jpg",
        deluxe: 280,
        standard: 170,
        desc1: "Luxury beachfront suite with relaxing ocean views and a peaceful resort atmosphere.",
        desc2: "Comfortable beachside room with a calm setting and beautiful sea-inspired experience.",
        features1: ["King Bed", "WiFi", "Ocean View", "Beach Access"],
        features2: ["Queen Bed", "WiFi", "Ocean View"]
    }
};

/* SVG ICONS */
const icons = {
    "WiFi": `<svg class="icon" viewBox="0 0 24 24"><path d="M12 18c1 0 2-1 2-2s-1-2-2-2-2 1-2 2 1 2 2 2zm-7-5a12 12 0 0114 0l-2 2a9 9 0 00-10 0l-2-2zm4 4a6 6 0 016 0l-2 2a3 3 0 00-2 0l-2-2z"/></svg>`,

    "High-Speed WiFi": `<svg class="icon" viewBox="0 0 24 24"><path d="M12 18c1 0 2-1 2-2s-1-2-2-2-2 1-2 2 1 2 2 2zM2 9a16 16 0 0120 0l-2 2a13 13 0 00-16 0L2 9z"/></svg>`,

    "Fast WiFi": `<svg class="icon" viewBox="0 0 24 24"><path d="M12 18c1 0 2-1 2-2s-1-2-2-2-2 1-2 2 1 2 2 2zM4 11a12 12 0 0116 0l-2 2a9 9 0 00-12 0l-2-2z"/></svg>`,

    "King Bed": `<svg class="icon" viewBox="0 0 24 24"><path d="M3 10h18v7H3zM5 6h5v4H5zM14 6h5v4h-5z"/></svg>`,

    "Queen Bed": `<svg class="icon" viewBox="0 0 24 24"><path d="M4 10h16v7H4zM6 6h4v4H6zM14 6h4v4h-4z"/></svg>`,

    "Standard Bed": `<svg class="icon" viewBox="0 0 24 24"><path d="M5 10h14v7H5zM7 6h10v4H7z"/></svg>`,

    "Workspace": `<svg class="icon" viewBox="0 0 24 24"><path d="M3 5h18v11H3zM8 20h8v-2H8z"/></svg>`,

    "City View": `<svg class="icon" viewBox="0 0 24 24"><path d="M3 21h18v-2H3zM6 10h3v7H6zM10 6h3v11h-3zM14 8h3v9h-3z"/></svg>`,

    "Ocean View": `<svg class="icon" viewBox="0 0 24 24"><path d="M2 18c2 0 2-2 4-2s2 2 4 2 2-2 4-2 2 2 4 2 2-2 4-2v2H2z"/></svg>`,

    "Jacuzzi": `<svg class="icon" viewBox="0 0 24 24"><path d="M4 18h16v2H4zM6 14h12v2H6zM8 10h8v2H8z"/></svg>`,

    "Soundproof": `<svg class="icon" viewBox="0 0 24 24"><path d="M3 10h4l5-4v12l-5-4H3zM16 8l4 4-4 4"/></svg>`,

    "Pool Access": `<svg class="icon" viewBox="0 0 24 24"><path d="M2 17c2 0 2-2 4-2s2 2 4 2 2-2 4-2 2 2 4 2 2-2 4-2v2H2z"/></svg>`,

    "Beach Access": `<svg class="icon" viewBox="0 0 24 24"><path d="M3 18h18v2H3zM6 14l6-6 6 6z"/></svg>`,

    "Family Space": `<svg class="icon" viewBox="0 0 24 24"><path d="M12 12a4 4 0 100-8 4 4 0 000 8zM4 22v-2a6 6 0 0116 0v2z"/></svg>`
};

/* FEATURE FORMATTER */
function formatFeatures(features) {
    const uniqueFeatures = [...new Set(features)];

    return uniqueFeatures.map(feature => {
        return `<div class="feature">${icons[feature] || ""}<span>${feature}</span></div>`;
    }).join("");
}

/* ROOMS PAGE */
if (document.getElementById("title")) {
    const selectedData = data[type] || data.luxury;

    document.getElementById("title").innerText = selectedData.title;

    document.getElementById("img1").src = selectedData.img1;
    document.getElementById("img2").src = selectedData.img2;

    document.getElementById("room1desc").innerHTML =
        `<b>Description:</b><br>${selectedData.desc1}<br><br><b>Features:</b><br>` +
        formatFeatures(selectedData.features1);

    document.getElementById("room2desc").innerHTML =
        `<b>Description:</b><br>${selectedData.desc2}<br><br><b>Features:</b><br>` +
        formatFeatures(selectedData.features2);

    document.getElementById("room1price").innerText = "$" + selectedData.deluxe + " / night";
    document.getElementById("room2price").innerText = "$" + selectedData.standard + " / night";

    document.getElementById("book1").href = "booking.html?room=Deluxe&price=" + selectedData.deluxe;
    document.getElementById("book2").href = "booking.html?room=Standard&price=" + selectedData.standard;
}

/* BOOKING PAGE */
if (document.getElementById("nights")) {
    const price = parseInt(params.get("price")) || 0;
    const room = params.get("room") || "Selected Room";

    document.getElementById("roomInfo").innerText = "Selected Room: " + room;

    document.getElementById("nights").addEventListener("input", event => {
        const nights = parseInt(event.target.value) || 0;
        document.getElementById("totalPrice").innerText = "Total: $" + (nights * price);
    });
}

/* CONTACT FORM */
const contactForm = document.querySelector("#contact form");

if (contactForm) {
    contactForm.addEventListener("submit", event => {
        event.preventDefault();
        alert("Message sent successfully!");
        contactForm.reset();
    });
}

/* IMAGE MODAL */
document.addEventListener("click", event => {
    const modal = document.getElementById("imgModal");
    const modalImage = document.getElementById("modalImg");

    if (!modal || !modalImage) return;

    if (event.target.classList.contains("room-img")) {
        modal.style.display = "block";
        modalImage.src = event.target.src;
    }

    if (event.target.classList.contains("close") || event.target === modal) {
        modal.style.display = "none";
    }
});