import { siteConfig } from "@/config/site";
import { formatPrice } from "./format";
import type { Product } from "./types";

export function whatsappUrl(message: string) {
  const text = encodeURIComponent(message);
  return siteConfig.whatsappNumber
    ? `https://wa.me/${siteConfig.whatsappNumber}?text=${text}`
    : `https://wa.me/?text=${text}`;
}

export function unitPriceFor(product: Pick<Product, "priceUnit" | "priceWholesale">, totalUnits: number) {
  return totalUnits >= siteConfig.wholesaleMinUnits && product.priceWholesale !== null
    ? product.priceWholesale
    : product.priceUnit;
}

export function productMessage(product: Product, quantity = 1) {
  const price = unitPriceFor(product, quantity);
  const lines = [
    `Hola ${siteConfig.name} 👋`,
    `Quiero comprar este ${product.productType === "combo" ? "combo" : "perfume"}:`,
    "",
    `🖤 *${product.name}* — ${product.brand.name}`,
    `Cantidad: ${quantity}`,
    `Precio: ${formatPrice(price)} c/u${quantity > 1 ? ` · Total: ${formatPrice(price * quantity)}` : ""}`,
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
    (sum, { product, quantity }) => sum + unitPriceFor(product, totalUnits) * quantity,
    0,
  );
  const wholesale = totalUnits >= siteConfig.wholesaleMinUnits;
  return [
    `Hola ${siteConfig.name} 👋`,
    `Quiero hacer un pedido${wholesale ? " *por mayor*" : ""}:`,
    "",
    ...items.map(
      ({ product, quantity }) =>
        `• ${quantity} x *${product.name}* (${product.brand.name}) — ${formatPrice(unitPriceFor(product, totalUnits))} c/u`,
    ),
    "",
    `Unidades: ${totalUnits}`,
    `Total estimado: *${formatPrice(total)}*`,
    "",
    "¿Me confirman disponibilidad?",
  ].join("\n");
}
