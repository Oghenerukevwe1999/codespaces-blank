let favorites = JSON.parse(localStorage.getItem("favorites")) || [];

function addFavorite(product) {
    if (!favorites.includes(product)) {
        favorites.push(product);
        localStorage.setItem("favorites", JSON.stringify(favorites));
        displayFavorites();
    }
}

function displayFavorites() {
    let list = document.getElementById("favorites");
    if (!list) return;
    list.innerHTML = "";

    favorites.forEach(function(product) {
        let item = document.createElement("li");
        item.textContent = product;
        list.appendChild(item);

    });
}
displayFavorites();

function submitForm(event) {
    event.preventDefault();
    let name = document.getElementById("name");
    let email = document.getElementById("email");
    let message = document.getElementById("message");
    if (!name.reportValidity()) return;
    if (!email.reportValidity()) return;
    if (!message.reportValidity()) return;
    alert("Thank you for contacting North Star Bakery!");
}