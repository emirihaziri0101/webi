const button = document.querySelector("#reserve-button");
const message = document.querySelector("#booking-message");

button.addEventListener("click", function () {
    const firstName = document.querySelector("#first-name").value;
    const lastName = document.querySelector("#last-name").value;
    const email = document.querySelector("#email").value;
    const phone = document.querySelector("#phone").value;
    const price = Number(document.querySelector("#car").value);
    const days = Number(document.querySelector("#days").value);

    if (firstName === "" || lastName === "" || email === "" || phone === "" || price === 0 || days < 1) {
        message.textContent = "Please fill in all the fields.";
    } else {
        const total = price * days;
        message.textContent = `Thank you, ${firstName}! Total: $${total}`;
    }
});