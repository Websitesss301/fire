// Replace this with your WhatsApp number in international format, for example 27821234567.
const whatsappNumber = "27822385771";

const orderForm = document.querySelector("#whatsapp-order");
const bagSizeSelect = document.querySelector("#bag-size");
const quantityField = document.querySelector("#quantity");
const mixedQuantities = document.querySelector("#mixed-quantities");
const quantity8kg = document.querySelector("#quantity-8kg");
const quantity25kg = document.querySelector("#quantity-25kg");

const updateQuantityFields = () => {
  const isMixed = bagSizeSelect.value.includes("Mixed");
  mixedQuantities.hidden = !isMixed;
  quantityField.closest("label").hidden = isMixed;
  quantityField.required = !isMixed;
  quantity8kg.required = isMixed;
  quantity25kg.required = isMixed;
};

bagSizeSelect.addEventListener("change", updateQuantityFields);
updateQuantityFields();

orderForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const bagSize = bagSizeSelect.value;
  const selectedBag = bagSizeSelect.selectedOptions[0];
  const price = selectedBag.dataset.price;
  const quantity = quantityField.value;
  const eightKgQuantity = Number(quantity8kg.value);
  const twentyFiveKgQuantity = Number(quantity25kg.value);
  const customerName = document.querySelector("#customer-name").value.trim();
  const area = document.querySelector("#area").value.trim();
  const notes = document.querySelector("#notes").value.trim();
  const isMixed = price === "quote";
  const total = isMixed ? eightKgQuantity * 25 + twentyFiveKgQuantity * 65 : Number(price) * Number(quantity);

  if (isMixed && eightKgQuantity + twentyFiveKgQuantity < 1) {
    quantity8kg.setCustomValidity("Choose at least one 8 kg or 25 kg bag.");
    quantity8kg.reportValidity();
    quantity8kg.setCustomValidity("");
    return;
  }

  const message = [
    "Hi Frannas Fire, I want to order Bloekom wood.",
    `Bag size: ${bagSize}`,
    isMixed ? `8 kg bags: ${eightKgQuantity}` : `Quantity: ${quantity}`,
    isMixed ? `25 kg bags: ${twentyFiveKgQuantity}` : "",
    `Total: R${total}`,
    `Area: ${area}, Bloemfontein`,
    customerName ? `Name: ${customerName}` : "",
    notes ? `Notes: ${notes}` : "",
  ]
    .filter(Boolean)
    .join("\n");

  const url = `https://wa.me/${whatsappNumber}?text=${window.encodeURIComponent(message)}`;
  window.open(url, "_blank", "noopener");
});
