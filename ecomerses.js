

let bagOpen = document.getElementById("bagOpen");
let bagClose = document.getElementById("bagClose");
let bagSidebar = document.getElementById("bagSidebar");

bagOpen.addEventListener("click", function () {
    bagSidebar.classList.add("active");
});

bagClose.addEventListener("click", function () {
    bagSidebar.classList.remove("active");
});



let workspaceBtn = document.querySelector(".main7-buttons button:nth-child(2)");
let allCards = document.querySelectorAll(".main8-row > .col-md-4");

workspaceBtn.addEventListener("click", function () {

    allCards.forEach(function (card) {
        card.style.display = "block";
    });

    document.getElementById("main8").scrollIntoView({
        behavior: "smooth"
    });

});




let livingBtn = document.getElementById("livingBtn");

livingBtn.addEventListener("click", function () {

    allCards.forEach(function (card, index) {

        if (index === 2 || index === 3) {
            card.style.display = "block";
        } else {
            card.style.display = "none";
        }

    });

    document.getElementById("main8").scrollIntoView({
        behavior: "smooth"
    });

});






let cart = [];

let bagItems = document.getElementById("bagItems");
let bagCount = document.getElementById("bagCount");
let bagSubtotal = document.getElementById("bagSubtotal");

document.querySelectorAll(".add-to-bag").forEach(function(button) {

    button.addEventListener("click", function(event) {

        event.preventDefault();

        let name = button.dataset.name;
        let price = Number(button.dataset.price);
        let image = button.dataset.image;

        let existingProduct = cart.find(function(item) {
            return item.name === name;
        });

        if (existingProduct) {
            existingProduct.quantity++;
        } else {
            cart.push({
                name: name,
                price: price,
                image: image,
                quantity: 1
            });
        }

        bagSidebar.classList.add("active");
        updateBag();

    });

});




let shopCollection = document.getElementById("shopCollection");

shopCollection.addEventListener("click", function () {
    document.getElementById("main8").scrollIntoView({
        behavior: "smooth"
    });
});










function updateBag() {

    bagItems.innerHTML = "";

    let total = 0;
    let count = 0;

    cart.forEach(function(item) {

        total += item.price * item.quantity;
        count += item.quantity;

        bagItems.innerHTML += `
            <div class="bag-item">
                <img src="${item.image}" width="80">
                <h4>${item.name}</h4>
                <p>$${item.price}</p>
                <p>Quantity: ${item.quantity}</p>
                
                <button onclick="removeFromBag('${item.name}')">Remove</button>
            </div>
        `;
    });

    bagCount.innerText = count;
    bagSubtotal.innerText = "$" + total;
}

function removeFromBag(name) {

    cart = cart.filter(function(item) {
        return item.name !== name;
    });

    updateBag();
}






