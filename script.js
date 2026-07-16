const contactForm = document.getElementById("contactForm");
const submitButton = document.getElementById("submitButton");
const formMessage = document.getElementById("formMessage");

emailjs.init({
    publicKey: "xopNmTp86s2Fw92R2"
});

contactForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    submitButton.disabled = true;
    submitButton.textContent = "Sending...";

    formMessage.textContent = "";
    formMessage.className = "form-message";

    try {
        await emailjs.sendForm(
            "service_authentic",
            "template_lfixhff",
            contactForm
        );

        formMessage.textContent =
            "Your inquiry was sent successfully.";

        formMessage.classList.add("success");

        contactForm.reset();
    } catch (error) {
        console.error("EmailJS error:", error);

        formMessage.textContent =
            "Something went wrong. Please try again.";

        formMessage.classList.add("error");
    } finally {
        submitButton.disabled = false;
        submitButton.textContent = "Send Inquiry";
    }
});