// Replace this with the real Kiwify checkout URL when the product is published.
const CHECKOUT_URL = "#";

document.querySelectorAll(".checkout-link").forEach((link) => {
  link.addEventListener("click", (event) => {
    if (CHECKOUT_URL === "#") {
      event.preventDefault();
      document.querySelector("#oferta").scrollIntoView({ behavior: "smooth" });
      alert("Checkout ainda não configurado. Adicione o link da Kiwify no arquivo script.js.");
    } else {
      link.href = CHECKOUT_URL;
    }
  });
});
