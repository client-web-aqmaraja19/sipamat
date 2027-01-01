const registerForm = document.getElementById("registerForm");

registerForm.addEventListener("submit", async function (event) {
  event.preventDefault();

  const button = registerForm.querySelector("button[type='submit']");
  button.disabled = true;
  button.textContent = "Mengirim...";

  try {
    const formData = new FormData(registerForm);

    const fullName = formData.get("fullName")?.trim();
    const email = formData.get("email")?.trim();
    const password = formData.get("password");
    const confirmPassword = formData.get("confirmPassword");

    if (!fullName || !email || !password || !confirmPassword) {
      throw new Error("Semua kolom wajib harus diisi.");
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {
      throw new Error("Format email tidak valid.");
    }

    if (password.length < 8) {
      throw new Error("Password minimal 8 karakter.");
    }

    if (password !== confirmPassword) {
      throw new Error("Konfirmasi password tidak sesuai.");
    }

    const registration = {
      fullName: fullName,
      email: email
    };

    const response = await fetch(SIPAMAT_CONFIG.API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "text/plain;charset=utf-8"
      },
      body: JSON.stringify({
        action: "registerAdmin",
        registration: registration
      })
    });

    const responseText = await response.text();

    let result;

    try {
      result = JSON.parse(responseText);
    } catch {
      throw new Error("Respons server tidak valid. Periksa backend.");
    }

    if (!response.ok || !result.success) {
      throw new Error(result.message || "Pendaftaran gagal.");
    }

    alert(
      "Pendaftaran berhasil dikirim!\nID Pendaftaran: " +
      result.registrationId
    );

    registerForm.reset();

  } catch (error) {
    alert("Gagal: " + error.message);

  } finally {
    button.disabled = false;
    button.textContent = "Daftar Admin";
  }
});
