// 
// S&B Herbal Shopping Cart
// 

// Get the current cart count from the browser
let cartCount = localStorage.getItem("cartCount");

// If there is no saved value, start from 0
if (cartCount === null) {
    cartCount = 0;
} else {
    cartCount = Number(cartCount);
}

// Show the cart count
const cartDisplay = document.getElementById("cart-count");

if (cartDisplay) {
    cartDisplay.textContent = cartCount;
}

// Get all Add to Cart buttons
const cartButtons = document.querySelectorAll(".add-cart");

// When a button is clicked
cartButtons.forEach(button => {

    button.addEventListener("click", function () {

        cartCount++;

        // Save the new value
        localStorage.setItem("cartCount", cartCount);

        // Update the display
        cartDisplay.textContent = cartCount;

        alert("Product added to cart successfully!");

    });

});

// 
// Product Search
// 

const searchInput = document.getElementById("searchInput");

if (searchInput) {

    searchInput.addEventListener("keyup", function () {

        const value = searchInput.value.toLowerCase();

        const products = document.querySelectorAll(".product-card");

        products.forEach(product => {

            const text = product.innerText.toLowerCase();

            if (text.includes(value)) {

                product.style.display = "";

            } else {

                product.style.display = "none";

            }

        });

    });

}
// Contact Form

const contactForm = document.getElementById("contactForm");

if(contactForm){

contactForm.addEventListener("submit",function(e){

e.preventDefault();

alert("Thank you! Your message has been received.");

contactForm.reset();

});

}

// Preloader

window.addEventListener("load", function(){

setTimeout(function(){

document.getElementById("preloader").style.display = "none";

},1500);

});

// Dark Mode


const darkModeBtn = document.getElementById("darkModeBtn");

// Check if Dark Mode was previously enabled
if(localStorage.getItem("darkMode") === "enabled"){
    document.body.classList.add("dark-mode");
    darkModeBtn.innerHTML = "Light Mode";
}

darkModeBtn.addEventListener("click", function(){

    document.body.classList.toggle("dark-mode");

    if(document.body.classList.contains("dark-mode")){
        localStorage.setItem("darkMode","enabled");
        darkModeBtn.innerHTML = "Light Mode";
    }else{
        localStorage.setItem("darkMode","disabled");
        darkModeBtn.innerHTML = " Dark Mode";
    }

});


// Animated Statistics


function animateCounter(id, target){

let count = 0;

const speed = Math.ceil(target / 100);

const counter = document.getElementById(id);

const update = () =>{

count += speed;

if(count >= target){

counter.innerHTML = target + "+";

}else{

counter.innerHTML = count + "+";

requestAnimationFrame(update);

}

};

update();

}

animateCounter("customers",5000);

animateCounter("productsCount",10000);

animateCounter("orders",3000);

animateCounter("experience",5);

// Scroll To Top Button


let topButton = document.getElementById("topBtn");

window.onscroll = function(){

if(document.body.scrollTop > 200 || document.documentElement.scrollTop > 200){

topButton.style.display = "block";

}else{

topButton.style.display = "none";

}

};

function topFunction(){

window.scrollTo({

top:0,

behavior:"smooth"

});

}

// Animated Statistics


function animateCounter(id, target){

let count = 0;

const counter = document.getElementById(id);

if(!counter) return;

const speed = Math.ceil(target / 100);

function update(){

count += speed;

if(count >= target){

counter.innerHTML = target + "+";

}else{

counter.innerHTML = count + "+";

requestAnimationFrame(update);

}

}

update();

}

animateCounter("customers",5000);
animateCounter("productsCount",6);
animateCounter("orders",3000);
animateCounter("experience",5);
// Contact Form

const form = document.querySelector("form");

if(form){

form.addEventListener("submit",function(e){

e.preventDefault();

alert("Thank you! Your message has been received.");

form.reset();

});

}
// Quantity Selector

document.querySelectorAll(".plus-btn").forEach(button => {
    button.addEventListener("click", function () {
        const input = this.previousElementSibling;
        input.value = parseInt(input.value) + 1;
    });
});

document.querySelectorAll(".minus-btn").forEach(button => {
    button.addEventListener("click", function () {
        const input = this.nextElementSibling;

        if (parseInt(input.value) > 1) {
            input.value = parseInt(input.value) - 1;
        }
    });
});

window.addEventListener("load", function () {

    setTimeout(function () {

        document.getElementById("loader").style.display = "none";

    }, 2000);

});
// Fade-in Animation

const fadeElements = document.querySelectorAll(".fade-in");

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("show");
        }
    });
});

fadeElements.forEach(element => {
    observer.observe(element);
});