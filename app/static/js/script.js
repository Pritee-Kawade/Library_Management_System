document.addEventListener("DOMContentLoaded", function () {
    console.log("Library Management System Loaded Successfully!");

    const cards = document.querySelectorAll(".card");

    cards.forEach(function (card) {
        card.addEventListener("click", function () {
            console.log("Dashboard card clicked!");
        });
    });
});