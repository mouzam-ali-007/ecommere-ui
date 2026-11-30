/* ==============================
   PRODUCT CATEGORY FILTER
================================ */

const filterButtons = document.querySelectorAll(".filter");
const productCards = document.querySelectorAll(".product-card");

filterButtons.forEach((button) => {
    button.addEventListener("click", () => {

        filterButtons.forEach((btn) => {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        const selectedCategory = button.textContent.trim().toLowerCase();

        productCards.forEach((card) => {
            const category = card.querySelector(".category")
                .textContent.trim().toLowerCase();

            if (selectedCategory === "all" || category === selectedCategory) {
                card.style.display = "";
            } else {
                card.style.display = "none";
            }
        });
    });
});


/* ==============================
   SHOPPING CART VARIABLES
================================ */

let cart = [];
let quantity = 1;
let selectedUnitPrice = 0;
let activeProduct = null;

const cartModal = document.getElementById("cartModal");
const shoppingCartModal = document.getElementById("shoppingCartModal");

const quantityDisplay = document.getElementById("modalProductQuantity");
const increaseQuantity = document.getElementById("increaseQuantity");
const decreaseQuantity = document.getElementById("decreaseQuantity");


/* ==============================
   ADD TO CART
================================ */

const cartButtons = document.querySelectorAll(".add-cart");

cartButtons.forEach((button) => {

    button.addEventListener("click", (event) => {

        event.preventDefault();

        const productCard = button.closest(".product-card");

        if (!productCard || !cartModal) {
            return;
        }

        const productName = productCard.querySelector("h3").textContent.trim();
        const productImage = productCard.querySelector("img").src;

        const productPrice = productCard.querySelector(".price, .product-price")
            .textContent.trim();

        selectedUnitPrice = parseFloat(
            productPrice.replace(/[^\d.]/g, "")
        );

        if (Number.isNaN(selectedUnitPrice)) {
            return;
        }

        // Check if product already exists in cart
        let existingProduct = cart.find(
            (item) => item.name === productName
        );

        if (existingProduct) {
            existingProduct.quantity++;
            activeProduct = existingProduct;
        } else {

            activeProduct = {
                name: productName,
                image: productImage,
                price: selectedUnitPrice,
                quantity: 1
            };

            cart.push(activeProduct);
        }

        quantity = activeProduct.quantity;

        // Show product details
        document.getElementById("modalProductName").textContent =
            activeProduct.name;

        document.getElementById("modalProductImage").src =
            activeProduct.image;

        document.getElementById("modalProductPrice").textContent =
            "$" + activeProduct.price.toFixed(2);

        updateQuantityDisplay();

        cartModal.classList.add("active");

    });

});


/* ==============================
   UPDATE QUANTITY AND TOTAL
================================ */

function updateQuantityDisplay() {

    quantityDisplay.textContent = quantity;

    document.getElementById("modalTotalPrice").textContent =
        "Total: $" + (selectedUnitPrice * quantity).toFixed(2);
}


/* Increase Quantity */

increaseQuantity.addEventListener("click", () => {

    quantity++;

    activeProduct.quantity = quantity;

    updateQuantityDisplay();

});


/* Decrease Quantity */

decreaseQuantity.addEventListener("click", () => {

    if (quantity > 1) {

        quantity--;

        activeProduct.quantity = quantity;

        updateQuantityDisplay();

    }

});


/* ==============================
   CLOSE ADD TO CART MODAL
================================ */

window.closeCartModal = function () {
    cartModal.classList.remove("active");
};


/* ==============================
   OPEN SHOPPING CART
================================ */

window.openShoppingCart = function () {

    closeCartModal();

    displayCartItems();

    shoppingCartModal.classList.add("active");

};


/* ==============================
   DISPLAY CART ITEMS
================================ */

function displayCartItems() {

    const cartItemsList = document.getElementById("cartItemsList");

    const cartGrandTotal = document.getElementById("cartGrandTotal");

    cartItemsList.innerHTML = "";

    let grandTotal = 0;

    if (cart.length === 0) {

        cartItemsList.textContent = "Your cart is empty.";

    }

    cart.forEach((item) => {

        const itemTotal = item.price * item.quantity;

        grandTotal += itemTotal;

        const cartItem = document.createElement("div");
        cartItem.classList.add("cart-item");

        const image = document.createElement("img");
        image.src = item.image;
        image.alt = item.name;

        const details = document.createElement("div");
        details.classList.add("cart-item-details");

        const name = document.createElement("h4");
        name.textContent = item.name;

        const price = document.createElement("p");
        price.textContent =
            "$" + item.price.toFixed(2) +
            " × " + item.quantity +
            " = $" + itemTotal.toFixed(2);

        details.appendChild(name);
        details.appendChild(price);

        cartItem.appendChild(image);
        cartItem.appendChild(details);

        cartItemsList.appendChild(cartItem);

    });

    cartGrandTotal.textContent =
        "Grand Total: $" + grandTotal.toFixed(2);

}


/* ==============================
   CLOSE SHOPPING CART
================================ */

window.closeShoppingCart = function () {

    shoppingCartModal.classList.remove("active");

};

// Open Checkout Page
function openCheckout() {

    // Close Shopping Cart
    document.getElementById("shoppingCartModal")
        .classList.remove("active");

    // Show Checkout Page
    const checkoutPage = document.getElementById("checkoutPage");

    checkoutPage.style.display = "block";

    // Get Checkout Elements
    const orderSummary = document.getElementById("checkoutOrderSummary");
    const checkoutTotal = document.getElementById("checkoutTotal");

    // Clear Previous Products
    orderSummary.innerHTML = "";

    // Calculate Grand Total
    let grandTotal = 0;

    // Display Cart Products
    cart.forEach((item) => {

        const itemTotal = item.price * item.quantity;

        grandTotal += itemTotal;

        const product = document.createElement("div");
        product.classList.add("checkout-item");

        const image = document.createElement("img");
        image.src = item.image;
        image.alt = item.name;

        const details = document.createElement("div");

        const name = document.createElement("h4");
        name.textContent = item.name;

        const price = document.createElement("p");
        price.textContent =
            "$" + item.price.toFixed(2) +
            " × " + item.quantity +
            " = $" + itemTotal.toFixed(2);

        details.appendChild(name);
        details.appendChild(price);

        product.appendChild(image);
        product.appendChild(details);

        orderSummary.appendChild(product);

    });

    // Show Total
    checkoutTotal.textContent =
        "Grand Total: $" + grandTotal.toFixed(2);

    // Scroll to Checkout
    checkoutPage.scrollIntoView({
        behavior: "smooth"
    });

}

// Place Order
function placeOrder() {

    const name = document.getElementById("customerName").value.trim();
    const email = document.getElementById("customerEmail").value.trim();
    const phone = document.getElementById("customerPhone").value.trim();
    const address = document.getElementById("customerAddress").value.trim();
    const city = document.getElementById("customerCity").value.trim();
    const postal = document.getElementById("customerPostal").value.trim();

    // Check Customer Details
    if (!name || !email || !phone || !address || !city || !postal) {
        alert("Please fill in all customer and shipping details.");
        return;
    }

    // Check Cart
    if (cart.length === 0) {
        alert("Your shopping cart is empty.");
        return;
    }

    // Get Selected Payment Method
    const selectedPayment = document.querySelector(
        'input[name="paymentMethod"]:checked'
    );

    if (!selectedPayment) {
        alert("Please select a payment method.");
        return;
    }

    // Calculate Order Total
    let total = 0;

    cart.forEach((item) => {
        total += item.price * item.quantity;
    });

    // Generate Order Number
    const orderNumber = "ORD-" + Date.now().toString().slice(-6);

    // Payment Method Name
    const paymentMethod =
        selectedPayment.value === "cod"
            ? "Cash on Delivery"
            : "Credit / Debit Card";

    // Show Order Details
    document.getElementById("successOrderNumber").textContent = orderNumber;
    document.getElementById("successCustomerName").textContent = name;
    document.getElementById("successPaymentMethod").textContent = paymentMethod;
    document.getElementById("successOrderTotal").textContent =
        "$" + total.toFixed(2);

    // Hide Checkout Page
    document.getElementById("checkoutPage").style.display = "none";

    // Show Confirmation Popup
    document.getElementById("orderSuccessModal")
        .classList.add("active");

    // Clear Cart
    cart = [];

}

// Close Order Confirmation
function closeOrderSuccess() {

    document.getElementById("orderSuccessModal")
        .classList.remove("active");

}

// Wishlist Functionality

let wishlist = [];

// Add or Remove Product from Wishlist
function addToWishlist(button) {

    const productCard = button.closest(".product-card");

    const productName = productCard.querySelector("h3").textContent;
    const productImage = productCard.querySelector(".product-image img").src;

    const existingProduct = wishlist.find(
        item => item.name === productName
    );

    if (existingProduct) {

        wishlist = wishlist.filter(
            item => item.name !== productName
        );

        button.innerHTML = "♡";

    } else {

        wishlist.push({
            name: productName,
            image: productImage
        });

        button.innerHTML = "♥";

    }

    console.log(wishlist);
}

// Connect All Heart Buttons
document.querySelectorAll(".wishlist").forEach((button) => {

    button.addEventListener("click", function () {
        addToWishlist(this);
    });

});

// Open Wishlist
function openWishlist() {

    const wishlistSection = document.getElementById("wishlistSection");
    const wishlistProducts = document.getElementById("wishlistProducts");

    wishlistSection.style.display = "block";

    wishlistProducts.innerHTML = "";

    if (wishlist.length === 0) {

        wishlistProducts.innerHTML = "<p>Your wishlist is empty.</p>";

    } else {

        wishlist.forEach((item) => {

           wishlistProducts.innerHTML += `
    <div class="wishlist-item">
        <img src="${item.image}" alt="${item.name}">
        <h3>${item.name}</h3>

        <button class="remove-wishlist-btn"
            onclick="removeWishlistItem(${wishlist.indexOf(item)})">
            Remove from Wishlist
        </button>
    </div>
`; 

        });

    }

    wishlistSection.scrollIntoView({
        behavior: "smooth"
    });

}

// Close Wishlist
function closeWishlist() {

    document.getElementById("wishlistSection").style.display = "none";

    document.querySelector(".product-grid").scrollIntoView({
        behavior: "smooth"
    });

}

// Remove Product from Wishlist

function removeWishlistItem(index) {

    const removedProduct = wishlist[index];

    // Remove Product
    wishlist.splice(index, 1);

    // Reset Product Heart Button
    document.querySelectorAll(".product-card").forEach((card) => {

        const productName = card.querySelector("h3").textContent;

        if (productName === removedProduct.name) {
            card.querySelector(".wishlist").innerHTML = "♡";
        }

    });

    // Refresh Wishlist
    openWishlist();

}