
const requestForm = document.getElementById("requestForm");

requestForm.addEventListener("submit", async function (event) {
  event.preventDefault();

  const button = requestForm.querySelector("button[type='submit']");
  button.disabled = true;
  button.textContent = "Mengirim...";

  try {
    const formData = new FormData(requestForm);
    const file = formData.get("document");

    if (!file || file.size === 0) {
      throw new Error("Dokumen wajib dilampirkan.");
    }

    if (file.size > 5 * 1024 * 1024) {
      throw new Error("Dokumen maksimal 5 MB.");
    }

    const allowedTypes = [
      "application/pdf",
      "image/jpeg",
      "image/jpg",
      "image/png"
    ];

    if (!allowedTypes.includes(file.type)) {
      throw new Error("Format dokumen tidak didukung.");
    }

    const base64 = await new Promise((resolve, reject) => {
      const reader = new FileReader();

      reader.onload = () => resolve(reader.result.split(",")[1]);
      reader.onerror = () => reject(new Error("Gagal membaca dokumen."));

      reader.readAsDataURL(file);
    });

    const request = {
      requesterName: formData.get("requesterName"),
      requesterUnit: formData.get("requesterUnit"),
      workLocation: formData.get("workLocation"),
      materialName: formData.get("materialName"),
      quantity: formData.get("quantity"),
      unit: formData.get("unit"),
      needDate: formData.get("needDate"),
      purpose: formData.get("purpose"),
      document: {
        base64: base64,
        mimeType: file.type
      }
    };

    const response = await fetch(SIPAMAT_CONFIG.API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "text/plain;charset=utf-8"
      },
      body: JSON.stringify({
        action: "submitRequest",
        request: request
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
      throw new Error(result.message || "Pengajuan gagal.");
    }

    alert(
      "Pengajuan berhasil!\nID Permintaan: " +
      result.requestId
    );

    requestForm.reset();

  } catch (error) {
    alert("Gagal: " + error.message);

  } finally {
    button.disabled = false;
    button.textContent = "Kirim Laporan";
  }
});
