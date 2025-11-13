export default function formatPrice(price) {
  if (price == null || price === "") return "";
  if (typeof price === "string" && /[A-Za-z$]/.test(price)) return price;
  const num = typeof price === "number" ? price : parseFloat(price);
  if (Number.isNaN(num)) return "";
  return num.toLocaleString(undefined, { style: "currency", currency: "USD" });
}
