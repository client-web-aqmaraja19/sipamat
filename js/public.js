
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


