function orderNow() {
    alert("Welcome! Start ordering your favorite food.");
}

function addToCart(item) {
    alert(item + " added to cart.");
}

document.getElementById("contactForm").addEventListener("submit", function(e) {

    e.preventDefault();

    alert("Message Sent Successfully!");

    this.reset();

});