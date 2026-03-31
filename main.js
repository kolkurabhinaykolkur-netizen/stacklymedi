/* MOBILE MENU */
const hamburger = document.getElementById("hamburger");
const menu = document.getElementById("menu");
const closeBtn = document.getElementById("closeBtn");

hamburger.addEventListener("click", () => {
    menu.classList.add("active");
});

closeBtn.addEventListener("click", () => {
    menu.classList.remove("active");
});

/* TABS FUNCTION */
function openTab(index){
    const tabs = document.querySelectorAll(".tab");
    tabs.forEach(tab => tab.classList.remove("active"));
    tabs[index].classList.add("active");
}

/* SCROLL ANIMATION */
const elements = document.querySelectorAll(".fade-up");

window.addEventListener("scroll", () => {
    elements.forEach(el => {
        const position = el.getBoundingClientRect().top;
        const screenHeight = window.innerHeight;

        if(position < screenHeight - 100){
            el.classList.add("active");
        }
    });
});











const s = document.querySelectorAll(".fade-up");

window.addEventListener("scroll", () => {
s.forEach(el => {
        const position = el.getBoundingClientRect().top;
        const screenHeight = window.innerHeight;

        if(position < screenHeight - 100){
            el.classList.add("active");
        }
    });
});





const track = document.querySelector(".test-track");
const dots = document.querySelectorAll(".dot");

let index = 0;

function slide(){
    index++;

    if(index > 2) index = 0;

    track.style.transform = `translateX(-${index * 100}%)`;

    dots.forEach(dot => dot.classList.remove("active"));
    dots[index].classList.add("active");
}

setInterval(slide, 3000);











/* SCROLL ANIMATION */
const h = document.querySelectorAll(".fade-up");

window.addEventListener("scroll", () => {
    h.forEach(el => {
        const position = el.getBoundingClientRect().top;
        const screenHeight = window.innerHeight;

        if(position < screenHeight - 100){
            el.classList.add("active");
        }
    });
});

/* PRICE TOGGLE */
const monthlyBtn = document.getElementById("monthlyBtn");
const yearlyBtn = document.getElementById("yearlyBtn");
const prices = document.querySelectorAll(".price h2");
const labels = document.querySelectorAll(".price span");

monthlyBtn.onclick = () => {
    monthlyBtn.classList.add("active");
    yearlyBtn.classList.remove("active");

    prices.forEach(p => {
        p.innerText = "$" + p.dataset.month;
    });

    labels.forEach(l => l.innerText = "/Monthly");
};

yearlyBtn.onclick = () => {
    yearlyBtn.classList.add("active");
    monthlyBtn.classList.remove("active");

    prices.forEach(p => {
        p.innerText = "$" + p.dataset.year;
    });

    labels.forEach(l => l.innerText = "/Yearly");
};


















const form = document.getElementById("appointForm");
const errorMsg = document.getElementById("errorMsg");

const nameInput = document.getElementById("name");
const phoneInput = document.getElementById("phone");

/* NAME → ONLY LETTERS */
nameInput.addEventListener("input", () => {
    nameInput.value = nameInput.value.replace(/[^a-zA-Z ]/g, '');
});

/* PHONE → ONLY NUMBERS */
phoneInput.addEventListener("input", () => {
    phoneInput.value = phoneInput.value.replace(/[^0-9]/g, '');
});

/* FORM SUBMIT */
form.addEventListener("submit", function(e) {
    e.preventDefault();

    if (
        nameInput.value === "" ||
        document.getElementById("email").value === "" ||
        phoneInput.value === "" ||
        document.getElementById("service").value === "" ||
        document.getElementById("doctor").value === ""
    ) {
        errorMsg.textContent = "⚠ Please fill the form";
    } else {
        errorMsg.textContent = "✅ Form submitted successfully!";
    }
});








function validateEmail() {
    const email = document.getElementById("emailInput").value;
    const error = document.getElementById("emailError");

    const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;

    if (email === "") {
        error.textContent = "⚠ Please enter email";
    } 
    else if (!email.match(emailPattern)) {
        error.textContent = "⚠ Enter valid email address";
    } 
    else {
        error.textContent = "";
        window.location.href = "404.html"; // redirect
    }
}





document.querySelector(".top-btn").addEventListener("click", function(e){
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: "smooth" });
});




