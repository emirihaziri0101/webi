const testimonials = [
    { img: "img/testimonial-1.jpg", name: "Arben Dervishi", job: "Architect", text: "I rented a car for a weekend trip and everything went perfectly. The car was clean, comfortable, and ready on time. Highly recommend this service!" },
    { img: "img/testimonial-2.jpg", name: "Elira Kelmendi", job: "Teacher", text: "Great experience! The staff was friendly and helpful, and the prices were very fair. I will definitely rent again." },
    { img: "img/testimonial-3.jpg", name: "Sefedin Rexha", job: "Businessman", text: "Professional service and very reliable cars. I use their service often when traveling for work in Kosovo." },
    { img: "img/testimonial-4.jpg", name: "Nora Hoxha", job: "Student", text: "It was my first time renting a car and they made everything easy for me. I felt safe and well taken care of." }
];

let current = 0;

const photo = document.querySelector("#photo");
const nameBox = document.querySelector("#name");
const jobBox = document.querySelector("#job");
const textBox = document.querySelector("#text");

function showTestimonial() {
    photo.src = testimonials[current].img;
    nameBox.textContent = testimonials[current].name;
    jobBox.textContent = testimonials[current].job;
    textBox.textContent = testimonials[current].text;
}

document.querySelector("#prev").addEventListener("click", function () {
    current--;
    if (current < 0) {
        current = testimonials.length - 1;
    }
    showTestimonial();
});

document.querySelector("#next").addEventListener("click", function () {
    current++;
    if (current >= testimonials.length) {
        current = 0;
    }
    showTestimonial();
});