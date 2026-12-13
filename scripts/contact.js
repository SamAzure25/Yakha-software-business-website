
/* =========================================
   YAKHA SOFTWARE — CONTACT FORM
   Web3Forms Integration
========================================= */

document.addEventListener("DOMContentLoaded", () => {
    const contactForm = document.getElementById("contactForm");
    const formStatus = document.getElementById("formStatus");

    const submitButton = contactForm?.querySelector(
        'button[type="submit"]'
    );

    // Stop if the expected HTML elements are missing.
    if (!contactForm || !formStatus || !submitButton) {
        console.error(
            "Contact form initialisation failed. Check contact.html."
        );
        return;
    }

    contactForm.addEventListener("submit", async (event) => {
        event.preventDefault();

        // Prevent multiple submissions while a request is in progress.
        if (submitButton.disabled) return;

        // Check required HTML fields.
        if (!contactForm.checkValidity()) {
            contactForm.reportValidity();
            return;
        }

        const formData = new FormData(contactForm);

        const fullName = String(
            formData.get("fullName") || ""
        ).trim();

        const email = String(
            formData.get("email") || ""
        ).trim();

        const company = String(
            formData.get("company") || ""
        ).trim();

        const service = String(
            formData.get("service") || ""
        ).trim();

        const budget = String(
            formData.get("budget") || ""
        ).trim();

        const message = String(
            formData.get("message") || ""
        ).trim();

        // Validate the required enquiry details.
        if (!fullName || !email || !service || !message) {
            showStatus(
                "Please complete all required fields before submitting.",
                "error"
            );
            return;
        }

        // Basic email format and length validation.
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (
            email.length > 254 ||
            /[\r\n]/.test(email) ||
            !emailPattern.test(email)
        ) {
            showStatus(
                "Please enter a valid email address.",
                "error"
            );
            return;
        }

        // Ensure the Web3Forms access key was added in contact.html.
        const accessKey = String(
            formData.get("access_key") || ""
        ).trim();

        if (
            !accessKey ||
            accessKey === "YOUR_WEB3FORMS_ACCESS_KEY"
        ) {
            showStatus(
                "The contact form is not configured yet. Please try again later.",
                "error"
            );

            console.error(
                "Missing Web3Forms access key in contact.html."
            );
            return;
        }

        // Use a clear subject for the email received by Yakha Software.
        formData.set(
            "subject",
            `Project Enquiry — ${service}`
        );

        // Include the sender's name in the email metadata.
        formData.set(
            "from_name",
            `Yakha Software Website — ${fullName}`
        );

        // Keep the client's email as the reply-to address.
        // Web3Forms uses the submitted "email" field for this.
        formData.set("email", email);

        // Include all project details in the submitted form.
        formData.set("fullName", fullName);
        formData.set("company", company || "Not provided");
        formData.set("service", service);
        formData.set("budget", budget || "Not specified");
        formData.set("message", message);

        // Start submission.
        submitButton.disabled = true;
        submitButton.textContent = "Sending Enquiry...";

        showStatus(
            "Sending your project enquiry. Please wait...",
            "info"
        );

        try {
            const response = await fetch(
                "https://api.web3forms.com/submit",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                        "Accept": "application/json"
                    },
                    body: JSON.stringify(
                        Object.fromEntries(formData)
                    )
                }
            );

            const result = await response.json();

            // Only show success when Web3Forms confirms submission.
            if (!response.ok || result.success !== true) {
                throw new Error(
                    result.message ||
                    "Your enquiry could not be submitted."
                );
            }

            showStatus(
                "Thank you for contacting Yakha Software! " +
                "Your project enquiry has been submitted successfully. " +
                "We'll be in touch.",
                "success"
            );

            // Clear the form only after successful submission.
            contactForm.reset();

        } catch (error) {
            console.error(
                "Yakha Software contact form error:",
                error
            );

            showStatus(
                "We couldn't send your enquiry. Please check your " +
                "internet connection and try again, or contact us " +
                "directly by email.",
                "error"
            );

        } finally {
            submitButton.disabled = false;

            submitButton.innerHTML =
                'Send Project Enquiry <span>↗</span>';
        }
    });

    function showStatus(message, type) {
        formStatus.textContent = message;
        formStatus.className = `form-status is-visible is-${type}`;
    }
});
