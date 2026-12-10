// Contact form submission

const form = document.getElementById("contactForm");

if (form) {
  const nameInput = document.getElementById("name");
  const emailInput = document.getElementById("email");
  const messageInput = document.getElementById("messageInput");
  const formMessage = document.getElementById("formMessage");

  form.addEventListener("submit", async function (event) {
    event.preventDefault();

    if (
      !nameInput.value.trim() ||
      !emailInput.value.trim() ||
      !messageInput.value.trim()
    ) {
      formMessage.textContent = "Please fill in all fields.";
      formMessage.style.color = "red";
      return;
    }

    formMessage.textContent = "Sending your message...";
    formMessage.style.color = "gray";

    try {
      const response = await fetch(form.action, {
        method: "POST",
        body: new FormData(form),
        headers: {
          Accept: "application/json"
        }
      });

      if (response.ok) {
        formMessage.textContent =
          "Thank you! Your message has been sent successfully.";
        formMessage.style.color = "green";
        form.reset();
      } else {
        throw new Error("Submission failed");
      }
    } catch (error) {
      formMessage.textContent =
        "Sorry, something went wrong. Please try again.";
      formMessage.style.color = "red";
    }
  });
}