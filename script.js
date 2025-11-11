document.getElementById("calculate").addEventListener("click", () => {
  const kg = parseFloat(document.getElementById("kg").value) || 0;
  const pkg = document.getElementById("package").value;
  const ironing = document.getElementById("ironing").checked;
  const pickup = document.getElementById("pickup").checked;

  let pricePerKg = pkg === "standard" ? 6000 : pkg === "express" ? 7000 : 8000;
  if (ironing) pricePerKg += 1000;

  let total = kg * pricePerKg;
  if (pickup) total += 5000;

  document.getElementById("pricePreview").textContent = `Total: Rp ${total.toLocaleString("id-ID")}`;
});

document.getElementById("generateNota").addEventListener("click", () => {
  const name = document.getElementById("name").value;
  const address = document.getElementById("address").value;
  const kg = document.getElementById("kg").value;
  const pkg = document.getElementById("package").value;
  const ironing = document.getElementById("ironing").checked;
  const pickup = document.getElementById("pickup").checked;

  let pricePerKg = pkg === "standard" ? 6000 : pkg === "express" ? 7000 : 8000;
  if (ironing) pricePerKg += 1000;

  let total = kg * pricePerKg;
  if (pickup) total += 5000;

  const extras = [];
  if (ironing) extras.push("Setrika");
  if (pickup) extras.push("Pick up & Delivery");

  document.getElementById("orderId").textContent = "#" + Math.floor(Math.random() * 1000);
  document.getElementById("orderDate").textContent = new Date().toLocaleDateString("id-ID");
  document.getElementById("rName").textContent = "Nama: " + name;
  document.getElementById("rAddress").textContent = address;
  document.getElementById("rPackage").textContent = pkg.charAt(0).toUpperCase() + pkg.slice(1);
  document.getElementById("rKg").textContent = `${kg} kg`;
  document.getElementById("rPricePerKg").textContent = `Rp ${pricePerKg.toLocaleString("id-ID")}`;
  document.getElementById("rExtras").textContent = extras.length ? extras.join(", ") : "Tidak ada";
  document.getElementById("rTotal").textContent = `Rp ${total.toLocaleString("id-ID")}`;

  document.getElementById("receiptWrap").classList.remove("hidden");
});

document.getElementById("closeReceipt").addEventListener("click", () => {
  document.getElementById("receiptWrap").classList.add("hidden");
});

document.getElementById("printBtn").addEventListener("click", () => {
  window.print();
});
