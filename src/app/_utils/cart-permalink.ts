import { getShopifyUrl } from '~/config/routes'

type CartLine = { variantId: string; quantity: number }

/**
 * Shopify cart permalink: `/cart/<variantId>:<qty>,...` creates a cart on the
 * Online Store and goes straight to checkout. It needs no Storefront API
 * token, so nothing on this site can create checkouts through the Headless
 * channel (see the 2026-12-04 security incident).
 */
export const getCartPermalink = (locale: string, lines: CartLine[]) => {
  const quantities = new Map<string, number>()

  for (const { variantId, quantity } of lines) {
    if (quantity > 0) {
      quantities.set(variantId, (quantities.get(variantId) ?? 0) + quantity)
    }
  }

  const items = Array.from(quantities, ([id, qty]) => `${id}:${qty}`).join(',')

  return getShopifyUrl(locale, `/cart/${items}`)
}
