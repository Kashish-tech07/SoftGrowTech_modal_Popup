const loginBtn = document.getElementById("loginBtn");
const closeBtn = document.getElementById("closeBtn");
const modalOverlay = document.getElementById("modalOverlay");
const loginForm = document.getElementById("loginForm");

/* Open Modal */

loginBtn.addEventListener("click", () => {
    modalOverlay.classList.add("active");
});

/* Close Modal Function */

function closeModal(){
    modalOverlay.classList.remove("active");
}

/* Close Button */

closeBtn.addEventListener("click", closeModal);

/* Click Outside */

modalOverlay.addEventListener("click", (e) => {

    if(e.target === modalOverlay){
        closeModal();
    }

});

/* ESC Key */

document.addEventListener("keydown", (e) => {

    if(e.key === "Escape"){
        closeModal();
    }

});

/* Form Submit */

loginForm.addEventListener("submit", (e) => {

    e.preventDefault();

    alert("Login Successful!");

    closeModal();

});