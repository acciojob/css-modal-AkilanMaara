
const openModal = document.getElementById("openModal");
const modal = document.querySelector(".modal");
const closeModal = document.querySelector(".close-modal");
const modalContent = document.querySelector(".modal-content");

// Open modal
openModal.addEventListener("click", function () {
    modal.style.display = "block";
});

// Close using close button
closeModal.addEventListener("click", function () {
    modal.style.display = "none";
});

// Close when clicking outside modal content
window.addEventListener("click", function (event) {
    if (modal.style.display === "block" &&
        !modalContent.contains(event.target)) {
        modal.style.display = "none";
    }
});
