document.addEventListener("DOMContentLoaded", () => {
  const totalElem = document.querySelector(".total");

  function updateTotal() {
    let total = 0;
    document.querySelectorAll(".card-body .card").forEach(card => {
      const qtyElem = card.querySelector(".quantity");
      const priceText = card.querySelector(".unit-price").textContent;
      const price = parseFloat(priceText.replace(" $", ""));
      total += parseInt(qtyElem.textContent) * price;
    });
    totalElem.textContent = `${total} $`;
  }

  document.querySelectorAll(".card-body .card").forEach(card => {
    const plusBtn = card.querySelector(".fa-plus-circle");
    const minusBtn = card.querySelector(".fa-minus-circle");
    const trashBtn = card.querySelector(".fa-trash-alt");
    const heartBtn = card.querySelector(".fa-heart");
    const qtyElem = card.querySelector(".quantity");

    plusBtn.addEventListener("click", () => {
      qtyElem.textContent = parseInt(qtyElem.textContent) + 1;
      updateTotal();
    });

    minusBtn.addEventListener("click", () => {
      const current = parseInt(qtyElem.textContent);
      if (current > 0) {
        qtyElem.textContent = current - 1;
        updateTotal();
      }
    });

    trashBtn.addEventListener("click", () => {
      card.parentElement.remove(); 
      updateTotal();
    });

    heartBtn.addEventListener("click", () => {
      heartBtn.classList.toggle("text-danger");
    });
  });
});
