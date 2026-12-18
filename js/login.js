const form = document.getElementById("login-form");

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  const response = await fetch("/login", {
    method: "POST",
    headers: {
      "content-type": "application/json",
    },
    body: JSON.stringify({
      email: form.email.value,
      password: form.password.value,
    }),
  });
  if (!response.ok) {
    throw new Error("Hiba a bejelentkezés során");
  } else {
    window.location.href = "/dashboard";
  }
});
