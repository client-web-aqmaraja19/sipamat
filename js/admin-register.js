import { auth } from "./firebase.js";

import {
  createUserWithEmailAndPassword,
  signOut
} from "https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js";

const form = document.getElementById("registerForm");
const message = document.getElementById("registerMessage");
const button = form.querySelector('button[type="submit"]');

form.addEventListener("submit", async (event) => {
  event.preventDefault();

  const fullName = document.getElementById("fullName").value.trim();
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value;
  const confirmPassword = document.getElementById("confirmPassword").value;

  if (password !== confirmPassword) {
    message.textContent = "Konfirmasi password tidak cocok.";
    return;
  }

  button.disabled = true;
  button.textContent = "Mendaftarkan...";
  message.textContent = "Sedang membuat akun...";

  try {
    // Membuat akun Firebase
    const credential = await createUserWithEmailAndPassword(
      auth,
      email,
      password
    );

    // Mengambil Firebase ID Token
    const idToken = await credential.user.getIdToken();

    // Mengirim data ke backend SIPAMAT
    const response = await fetch(SIPAMAT_CONFIG.API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "text/plain;charset=utf-8"
      },
      body: JSON.stringify({
        action: "registerAdmin",
        fullName,
        idToken
      })
    });

    const result = await response.json();

    if (!result.success) {
      throw new Error(
        result.message || "Pendaftaran gagal."
      );
    }

    message.textContent =
      "Pendaftaran berhasil. Silakan menunggu persetujuan Super Admin.";

    form.reset();

  } catch (error) {
    console.error("Admin Registration Error:", error);

    message.textContent =
      error.message || "Terjadi kesalahan saat mendaftar.";

  } finally {
    try {
      await signOut(auth);
    } catch (error) {
      console.error("Firebase Sign Out Error:", error);
    }

    button.disabled = false;
    button.textContent = "Daftar Admin";
  }
});
