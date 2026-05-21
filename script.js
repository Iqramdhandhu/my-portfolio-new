const sections = document.querySelectorAll("section");

window.addEventListener("scroll", () => {

    sections.forEach((section) => {

        const sectionTop = section.getBoundingClientRect().top;

        if(sectionTop < window.innerHeight - 100){
            section.classList.add("show");
        }

    });

});

/* CONTACT FORM ALERT */

const form = document.getElementById("contact-form");

form.addEventListener("submit", function(){

    alert("Thank you for contacting me!");

});