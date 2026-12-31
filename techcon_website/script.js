// TechCon demo forms: there is no backend in this training project,
// so submissions are acknowledged in-page instead of posting nowhere.
document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll("form[data-demo-form]").forEach((form) => {
    const feedback = form.querySelector(".form-feedback");
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const password = form.querySelector("#password");
      const confirm = form.querySelector("#confirm_password");
      if (password && confirm && password.value !== confirm.value) {
        feedback.textContent = "Passwords do not match. Please try again.";
        feedback.className = "form-feedback error";
        return;
      }
      feedback.textContent = form.dataset.demoForm;
      feedback.className = "form-feedback success";
      form.reset();
    });
  });
});
