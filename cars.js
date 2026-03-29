function openPopup(carName) {
    document.getElementById("popup").style.display = "flex";
    document.getElementById("carName").textContent = "Vous réservez : " + carName;
}

function closePopup() {
    document.getElementById("popup").style.display = "none";
}

document.getElementById("reservationForm").addEventListener("submit", function(e){
    e.preventDefault();
    alert("Merci! Votre réservation a été envoyée.");
    closePopup();
});