// two java functions tested, still learning java/html connections
document
  .getElementById("bookingForm")
  .addEventListener("submit", function (event) {
    event.preventDefault();

    alert("Thank you! Your booking request has been received.");

    this.reset();
    calculatePrice();
  });

// FEEDBACK FORM

document
  .getElementById("feedbackForm")
  .addEventListener("submit", function (event) {
    event.preventDefault();

    alert("Thank you for your feedback!");

    this.reset();
  });
