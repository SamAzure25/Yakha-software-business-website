
/* =========================================
   YAKHA SOFTWARE — CONTACT FORM
========================================= */

document.addEventListener("DOMContentLoaded", () => {
    const contactForm = document.getElementById("contactForm");
    const formStatus = document.getElementById("formStatus");

    // Replace this with Yakha Software's actual business email.
    const businessEmail = "hello@yourdomain.co.za";

    if (!contactForm || !formStatus) return;

    contactForm.addEventListener("submit", (event) => {
        event.preventDefault();

        if (!contactForm.checkValidity()) {
            contactForm.reportValidity();
            return;
        }

        const formData = new FormData(contactForm);

        const fullName = String(formData.get("fullName") || "").trim();
        const email = String(formData.get("email") || "").trim();
        const company = String(formData.get("company") || "").trim();
        const service = String(formData.get("service") || "").trim();
        const budget = String(formData.get("budget") || "").trim();
        const message = String(formData.get("message") || "").trim();

        // Additional checks before preparing the enquiry.
        if (!fullName || !email || !service || !message) {
            showStatus(
                "Please complete all required fields before continuing.",
                "error"
            );
            return;
        }

        if (email.length > 254 || /[\r\n]/.test(email)) {
            showStatus(
                "Please enter a valid email address.",
                "error"
            );
            return;
        }

        if (businessEmail === "hello@yourdomain.co.za") {
            showStatus(
                "The business email is still a placeholder. Update the businessEmail value in contact.js before using the form.",
                "error"
            );
            return;
        }

        const subject = `Project Enquiry — ${service}`;

        const body = [
            "YAKHA SOFTWARE — PROJECT ENQUIRY",
            "",
            "CONTACT DETAILS",
            `Name: ${fullName}`,
            `Email: ${email}`,
            `Company: ${company || "Not provided"}`,
            "",
            "PROJECT DETAILS",
            `Service: ${service}`,
            `Estimated budget: ${budget || "Not specified"}`,
            "",
            "PROJECT DESCRIPTION",
            message,
            "",
            "Sent via the Yakha Software website enquiry form."
        ].join("\n");

        const mailtoUrl =
            `mailto:${businessEmail}` +
            `?subject=${encodeURIComponent(subject)}` +
            `&body=${encodeURIComponent(body)}`;

        showStatus(
            "Your enquiry is ready. Your email application should open next. Review the message and press Send to submit it.",
            "success"
        );

        // Open the visitor's configured email application.
        window.location.href = mailtoUrl;
    });

    function showStatus(message, type) {
        formStatus.textContent = message;
        formStatus.className = `form-status is-visible is-${type}`;
    }
});
