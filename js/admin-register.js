
import { auth } from "./firebase.js";

import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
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

  if (!fullName || password !== confirmPassword) {
    message.textContent = password !== confirmPassword
      ? "Konfirmasi password tidak cocok."
      : "Nama lengkap wajib diisi.";
    return;
  }

  button.disabled = true;
  button.textContent = "Mendaftarkan...";
  message.textContent = "Sedang memproses pendaftaran...";

  let shouldSignOut = false;

  try {
    let credential;

    try {
      // Coba membuat akun Firebase baru.
      credential = await createUserWithEmailAndPassword(
        auth,
        email,
        password
      );

      shouldSignOut = true;

    } catch (error) {
      // Jika email sudah ada, coba masuk ke akun tersebut.
      if (error.code !== "auth/email-already-in-use") {
        throw error;
      }

      credential = await signInWithEmailAndPassword(
        auth,
        email,
        password
      );

      shouldSignOut = true;
    }

    const idToken = await credential.user.getIdToken();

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

    if (!response.ok || !result.success) {
      throw new Error(result.message || "Pendaftaran gagal.");
    }

    message.textContent = result.message ||
      "Pendaftaran berhasil. Menunggu persetujuan Super Admin.";

    form.reset();

  } catch (error) {
    console.error("Admin Registration Error:", error);

    message.textContent =
      error.message || "Terjadi kesalahan saat mendaftar.";

  } finally {
    if (shouldSignOut) {
      try {
        await signOut(auth);
      } catch (error) {
        console.error("Firebase Sign Out Error:", error);
      }
    }

    button.disabled = false;
    button.textContent = "Daftar Admin";
  }
});
