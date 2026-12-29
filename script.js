
const openModal = document.getElementById("openModal");
const modal = document.querySelector(".modal");
const closeModal = document.querySelector(".close-modal");

// Open the modal
openModal.addEventListener("click", function () {
    modal.style.display = "block";
});

// Close using the close button
closeModal.addEventListener("click", function () {
    modal.style.display = "none";
});

// Close when clicking outside the modal content
modal.addEventListener("click", function (event) {
    if (event.target === modal) {
        modal.style.display = "none";
    }
});
