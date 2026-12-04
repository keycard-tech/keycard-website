import { getShopifyUrl } from '~/config/routes'

type CartLine = { variantId: string; quantity: number }

const AFFILIATE_COOKIE = 'bgaffilite_id'

const getCookie = (name: string): string => {
  if (typeof document === 'undefined') return ''

  const match = document.cookie
    .split('; ')
    .find(row => row.startsWith(`${name}=`))

  return match ? decodeURIComponent(match.slice(name.length + 1)) : ''
}

/**
 * Shopify cart permalink: `/cart/<variantId>:<qty>,...` creates a cart on the
 * Online Store and goes straight to checkout. It needs no Storefront API
 * token, so nothing on this site can create checkouts through the Headless
 * channel (see the 2026-12-04 security incident).
 *
 * Query parameters on the permalink are carried through to the checkout URL,
 * so the stored `utm_*` parameters and the BixGrow affiliate id (`bg_ref`)
 * reach checkout as they did with the old cart drawer.
 */
export const getCartPermalink = (
  locale: string,
  lines: CartLine[],
  utmParams?: URLSearchParams,
) => {
  const quantities = new Map<string, number>()

  for (const { variantId, quantity } of lines) {
    if (quantity > 0) {
      quantities.set(variantId, (quantities.get(variantId) ?? 0) + quantity)
    }
  }

  const items = Array.from(quantities, ([id, qty]) => `${id}:${qty}`).join(',')
  const url = new URL(getShopifyUrl(locale, `/cart/${items}`))

  utmParams?.forEach((value, key) => {
    url.searchParams.set(key, value)
  })

  const affiliateId = getCookie(AFFILIATE_COOKIE)

  if (affiliateId) {
    url.searchParams.set('bg_ref', affiliateId)
  }

  return url.toString()
}
