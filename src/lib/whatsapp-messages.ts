import { siteConfig } from "@/config/site";
import { formatPrice } from "./format";
import { pricingFromDisplay } from "./pricing-display";
import type { Product } from "./types";

export function productMessage(product: Product, quantity = 1) {
  const { salePrice, listPrice, onSale, promoLabel } = pricingFromDisplay(product, quantity);
  const mayorNote =
    promoLabel === "wholesale_price" && quantity < siteConfig.wholesaleMinUnits
      ? " (precio por mayor en unidad)"
      : "";
  const priceLine = onSale
    ? `Precio: ${formatPrice(salePrice)} c/u${mayorNote} (oferta, antes ${formatPrice(listPrice)})`
    : `Precio: ${formatPrice(salePrice)} c/u`;

  const lines = [
    `Hola ${siteConfig.name} 👋`,
    `Quiero comprar este ${product.productType === "combo" ? "combo" : "perfume"}:`,
    "",
    `🖤 *${product.name}* — ${product.brand.name}`,
    `Cantidad: ${quantity}`,
    `${priceLine}${quantity > 1 ? ` · Total: ${formatPrice(salePrice * quantity)}` : ""}`,
    "",
    `${siteConfig.url}/perfume/${product.slug}`,
    "",
    "¿Está disponible?",
  ];
  return lines.join("\n");
}

export function orderMessage(items: { product: Product; quantity: number }[]) {
  const totalUnits = items.reduce((sum, item) => sum + item.quantity, 0);
  const total = items.reduce(
    (sum, { product, quantity }) => sum + pricingFromDisplay(product, totalUnits).salePrice * quantity,
    0,
  );
  const wholesale = totalUnits >= siteConfig.wholesaleMinUnits;
  return [
    `Hola ${siteConfig.name} 👋`,
    `Quiero hacer un pedido${wholesale ? " *por mayor*" : ""}:`,
    "",
    ...items.map(({ product, quantity }) => {
      const { salePrice, onSale, promoLabel } = pricingFromDisplay(product, totalUnits);
      const promo = onSale ? (promoLabel === "wholesale_price" ? " 📦" : " 🏷️") : "";
      return `• ${quantity} x *${product.name}* (${product.brand.name}) — ${formatPrice(salePrice)} c/u${promo}`;
    }),
    "",
    `Unidades: ${totalUnits}`,
    `Total estimado: *${formatPrice(total)}*`,
    "",
    "¿Me confirman disponibilidad?",
  ].join("\n");
}