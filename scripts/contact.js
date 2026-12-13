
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

    if (!contactForm || !formStatus || !submitButton) {
        console.error(
            "Contact form elements are missing. Check contact.html."
        );
        return;
    }

    contactForm.addEventListener("submit", async (event) => {
        event.preventDefault();

        if (submitButton.disabled) return;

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

        const service = String(
            formData.get("service") || ""
        ).trim();

        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (
            !fullName ||
            !email ||
            !service ||
            !String(formData.get("message") || "").trim()
        ) {
            showStatus(
                "Please complete all required fields.",
                "error"
            );
            return;
        }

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

        const accessKey = String(
            formData.get("access_key") || ""
        ).trim();

        if (
            !accessKey ||
            accessKey === "YOUR_WEB3FORMS_ACCESS_KEY"
        ) {
            showStatus(
                "The contact form is not configured correctly. Please try again later.",
                "error"
            );

            console.error(
                "Web3Forms access key is missing or is still a placeholder."
            );
            return;
        }

        // Prepare the email details.
        formData.set(
            "subject",
            `Project Enquiry — ${service}`
        );

        formData.set(
            "from_name",
            `Yakha Software Website — ${fullName}`
        );

        submitButton.disabled = true;
        submitButton.innerHTML = "Sending Enquiry...";

        showStatus(
            "Sending your enquiry. Please wait...",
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

            // Read the response safely for better error reporting.
            const responseText = await response.text();

            let result;

            try {
                result = JSON.parse(responseText);
            } catch {
                throw new Error(
                    `The email service returned an unexpected response (HTTP ${response.status}). Please try again later.`
                );
            }

            // Support the documented response and error formats.
            const apiMessage =
                result.message ||
                result.body?.message ||
                result.error;

            if (!response.ok || result.success !== true) {
                console.error("Web3Forms response:", result);

                throw new Error(
                    apiMessage ||
                    `Submission failed (HTTP ${response.status}).`
                );
            }

            showStatus(
                "Thank you for contacting Yakha Software! " +
                "Your enquiry has been submitted successfully. " +
                "We'll be in touch.",
                "success"
            );

            // Reset only after confirmed submission.
            contactForm.reset();

        } catch (error) {
            console.error(
                "Yakha Software contact form error:",
                error
            );

            showStatus(
                error.message ||
                "We couldn't send your enquiry. Please check your internet connection and try again.",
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
        formStatus.className =
            `form-status is-visible is-${type}`;
    }
});
