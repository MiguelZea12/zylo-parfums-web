const priceFormatter = new Intl.NumberFormat("es-EC", {
  style: "currency",
  currency: "USD",
  minimumFractionDigits: 2,
});

export const formatPrice = (value: number) => priceFormatter.format(value);
