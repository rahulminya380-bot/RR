// =========================
// ADD TO CART
// =========================

const cartButtons = document.querySelectorAll(".product-card button");

let cartCount = 0;

cartButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        cartCount++;

        button.textContent = "Added ✓";

        button.style.background = "#d4af37";
        button.style.color = "#111";

        setTimeout(function() {

            button.textContent = "Add to Cart";

            button.style.background = "transparent";
            button.style.color = "#d4af37";

        }, 1500);

        console.log("Cart items:", cartCount);

    });

});


// =========================
// SHOP NOW BUTTON
// =========================

const shopButton = document.querySelector(".shop-btn");

if (shopButton) {

    shopButton.addEventListener("click", function() {

        document
            .querySelector("#products")
            .scrollIntoView({
                behavior: "smooth"
            });

    });

}


// =========================
// CONTACT BUTTON
// =========================

const contactButton = document.querySelector(".contact button");

if (contactButton) {

    contactButton.addEventListener("click", function() {

        alert(
            "Thank you for contacting MINYA CLOTHES!"
        );

    });

}


// =========================
// PRODUCT CARD ANIMATION
// =========================

const productCards =
    document.querySelectorAll(".product-card");

productCards.forEach(function(card) {

    card.addEventListener("mouseenter", function() {

        card.style.transition = "0.3s";

    });

});


// =========================
// COLLECTION LINK
// =========================

const collectionLinks =
    document.querySelectorAll(".collection-card a");

collectionLinks.forEach(function(link) {

    link.addEventListener("click", function() {

        console.log(
            "Opening product collection..."
        );

    });

});


// =========================
// PAGE LOAD MESSAGE
// =========================

window.addEventListener("load", function() {

    console.log(
        "MINYA CLOTHES website loaded successfully!"
    );

});
    

