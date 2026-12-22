
async function testConnection() {
  try {
    const response = await fetch(SIPAMAT_CONFIG.API_URL);

    const result = await response.json();

    if (result.success) {
      console.log("SIPAMAT Backend aktif:", result);
    } else {
      console.error("Backend tidak merespons dengan benar.");
    }

  } catch (error) {
    console.error("Koneksi gagal:", error);
  }
}

testConnection();


async function testPostConnection() {
  try {
    const response = await fetch(SIPAMAT_CONFIG.API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "text/plain;charset=utf-8"
      },
      body: JSON.stringify({
        action: "ping"
      })
    });

    const result = await response.json();

    console.log("POST TEST:", result);

  } catch (error) {
    console.error("POST gagal:", error);
  }
}

testPostConnection();
