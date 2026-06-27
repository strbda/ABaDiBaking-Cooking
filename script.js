import { db } from "./firebase.js";

import {
  collection,
  addDoc,
  getDocs,
  query,
  orderBy
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

// ======================
// SWIPER
// ======================

var swiper = new Swiper(".mySwiper", {

    loop: true,

    autoplay: {
        delay: 3000,
        disableOnInteraction: false,
    },

    effect: "coverflow",

    grabCursor: true,

    centeredSlides: true,

    slidesPerView: 1,

    coverflowEffect: {
        rotate: 20,
        stretch: 0,
        depth: 100,
        modifier: 1,
        slideShadows: false,
    }

});

// ======================
// ELEMENT HTML
// ======================

const reviewForm = document.getElementById("reviewForm");
const reviewContainer = document.getElementById("reviewContainer");

const averageRating = document.getElementById("averageRating");
const totalReviews = document.getElementById("totalReviews");

async function loadReviews() {

    reviewContainer.innerHTML = "";

    const q = query(
        collection(db, "reviews"),
        orderBy("date", "desc")
    );

    const querySnapshot = await getDocs(q);

    let totalStar = 0;
    let jumlahReview = 0;

    querySnapshot.forEach((doc) => {

        const data = doc.data();

        totalStar += Number(data.rating);
        jumlahReview++;

        const avatar = data.name.charAt(0).toUpperCase();

        const card = document.createElement("div");

        card.classList.add("review-card");

        card.innerHTML = `

        <div class="review-header">

            <div class="avatar">
                ${avatar}
            </div>

            <div>

                <h3>${data.name}</h3>

                <span class="stars">
                    ${"⭐".repeat(data.rating)}
                </span>

            </div>

        </div>

        <p>${data.comment}</p>

        <small>${data.date}</small>

        `;

        reviewContainer.appendChild(card);

    });

    if (jumlahReview > 0) {

        averageRating.innerHTML = (totalStar / jumlahReview).toFixed(1);

        totalReviews.innerHTML = jumlahReview;

    } else {

        averageRating.innerHTML = "0.0";
        totalReviews.innerHTML = "0";

    }

}

reviewForm.addEventListener("submit", async function (e) {

    e.preventDefault();

    const nama = document.getElementById("name").value.trim();
    const rating = Number(document.getElementById("rating").value);
    const komentar = document.getElementById("comment").value.trim();

    const tanggal = new Date().toLocaleDateString("id-ID", {
        day: "numeric",
        month: "long",
        year: "numeric"
    });

    try {

        await addDoc(collection(db, "reviews"), {
            name: nama,
            rating: rating,
            comment: komentar,
            date: tanggal
        });

        reviewForm.reset();

        await loadReviews();

        alert("Terima kasih! Ulasan berhasil dikirim 😊");

    } catch (error) {

        console.error(error);

        alert("Gagal mengirim ulasan!");

    }

});

// Jalankan saat halaman dibuka
loadReviews();