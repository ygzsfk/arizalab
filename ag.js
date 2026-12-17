// ---------------------------------------------------------------- C1: jeton
const KIMLIK_URL = "https://identitytoolkit.googleapis.com/v1/accounts:signUp";

async function jetonAl() {
  let kayitli = null;
  try { kayitli = JSON.parse(localStorage.getItem("jeton")); } catch (e) { kayitli = null; }
  if (kayitli && kayitli.bitis > Date.now() + 60000) return kayitli.idToken;

  let cevap;
  try {
    cevap = await fetch(`${KIMLIK_URL}?key=${AYAR.API_KEY}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ returnSecureToken: true })
    });
  } catch (e) {
    throw new BulutaUlasilamadi("jeton alınamadı: ağ hatası (" + e.message + ")");
  }
  const j = await cevap.json();
  if (!cevap.ok) throw new BulutHatasi("Jeton alınamadı: " + (j.error ? j.error.message : cevap.status), cevap.status);
  localStorage.setItem("jeton", JSON.stringify({
    idToken: j.idToken,
    bitis: Date.now() + Number(j.expiresIn) * 1000
  }));
  return j.idToken;
}

// ------------------------------------------------------- C1: adres üretimi (jetonlu)
async function adresYap(yol) {
  let adres = `${AYAR.DB_URL}/${yol}.json`;
  if (AYAR.API_KEY) {
    adres += "?auth=" + encodeURIComponent(await jetonAl());
  }
  return adres;
} bu olmaz mı
