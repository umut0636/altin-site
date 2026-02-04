const API_URL = "https://script.google.com/macros/s/AKfycbz2hlIoJiY9Q_HEXCcaif0RGeZ7mSscCuM_TCzdoUsNtd5T2oYtVASKkh0yjegqJ81HfA/exec";

async function altinGetir() {
  try {
    const response = await fetch(API_URL, { cache: "no-store" });
    const text = await response.text();
    const data = JSON.parse(text);

    const onsTRY = data.ons_try;

    // Hesaplar
    const gram24 = onsTRY / 31.1035;
    const gram22 = gram24 * 0.916;
    const ceyrek = gram24 * 1.75;

    document.getElementById("gram24").innerText =
      Math.round(gram24) + " TL";

    document.getElementById("bilezik22").innerText =
      Math.round(gram22) + " TL";

    document.getElementById("ceyrek").innerText =
      Math.round(ceyrek) + " TL";

    document.getElementById("time").innerText =
      "Son güncelleme: " + new Date().toLocaleTimeString("tr-TR");

  } catch (e) {
    document.getElementById("time").innerText =
      "Veri alınamadı";
    console.error(e);
  }
}

altinGetir();