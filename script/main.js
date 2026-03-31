// SELECT ELEMENTS
let plusBtns = document.querySelectorAll(".fa-plus-circle");
let minusBtns = document.querySelectorAll(".fa-minus-circle");
let deleteBtns = document.querySelectorAll(".fa-trash-alt");
let likeBtns = document.querySelectorAll(".fa-heart");
let total = document.querySelector(".total");

// FUNCTION TO UPDATE TOTAL PRICE
function updateTotal() {
    let sum = 0;
    let products = document.querySelectorAll(".card");

    products.forEach(product => {
        let price = product.querySelector(".unit-price").textContent;
        let quantity = product.querySelector(".quantity").textContent;

        price = parseInt(price);
        quantity = parseInt(quantity);

        sum += price * quantity;
    });

    total.textContent = sum + " $";
}

// ➕ INCREASE QUANTITY
plusBtns.forEach(btn => {
    btn.addEventListener("click", function () {
        let quantityElem = btn.nextElementSibling;
        quantityElem.textContent++;

        updateTotal();
    });
});

// ➖ DECREASE QUANTITY
minusBtns.forEach(btn => {
    btn.addEventListener("click", function () {
        let quantityElem = btn.previousElementSibling;

        if (quantityElem.textContent > 0) {
            quantityElem.textContent--;
        }

        updateTotal();
    });
});

// 🗑 DELETE ITEM
deleteBtns.forEach(btn => {
    btn.addEventListener("click", function () {
        let product = btn.closest(".card-body");
        product.remove();

        updateTotal();
    });
});

// ❤️ LIKE ITEM
likeBtns.forEach(btn => {
    btn.addEventListener("click", function () {
        if (btn.style.color === "red") {
            btn.style.color = "black";
        } else {
            btn.style.color = "red";
        }
    });
});