async function testConnection() {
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

    if (!response.ok || !result.success) {
      throw new Error(result.message || "Backend gagal merespons.");
    }

    console.log("SIPAMAT Backend aktif:", result);

  } catch (error) {
    console.error("Koneksi gagal:", error);
  }
}

testConnection();
