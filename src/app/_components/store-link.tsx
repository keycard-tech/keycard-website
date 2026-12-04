'use client'

import { getShopifyUrl } from '~/config/routes'
import { cx } from 'cva'
import { useLocale } from 'next-intl'

type Props = {
  className?: string
}

/** "Store" text link to the Shopify store, as in the keycard.tech header. */
export const StoreLink = ({ className }: Props) => {
  const locale = useLocale()

  return (
    <a
      href={getShopifyUrl(locale, '/collections/store')}
      target="_self"
      className={cx(
        'rounded-12 border border-[transparent] px-[14px] py-[7px] text-white-95 transition-colors hover:bg-white-8',
        className,
      )}
    >
      Store
    </a>
  )
}
