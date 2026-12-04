'use client'

import { getShopifyUrl } from '~/config/routes'
import { cx } from 'cva'
import { useLocale } from 'next-intl'

type Props = {
  className?: string
}

const BagIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 20 20"
    fill="none"
    aria-hidden
    {...props}
  >
    <path
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="var(--icon-stroke-width, 1.6)"
      d="M3.392 6.875h13.216v8.016c0 .567-.224 1.112-.624 1.513-.4.402-.941.627-1.506.627H5.522a2.13 2.13 0 0 1-1.506-.627 2.15 2.15 0 0 1-.624-1.513zM8.818 2.969h2.333c.618 0 1.211.247 1.649.686a2.35 2.35 0 0 1 .683 1.658v1.562H6.486V5.313c0-.622.246-1.218.683-1.658a2.33 2.33 0 0 1 1.65-.686"
    />
  </svg>
)

/** Link to the Shopify store, in the place of the former shared-cart badge. */
export const StoreLink = ({ className }: Props) => {
  const locale = useLocale()

  return (
    <a
      href={getShopifyUrl(locale, '/collections/store')}
      target="_self"
      title="Store"
      aria-label="Store"
      className={cx(
        'inline-flex items-center justify-center p-2 text-white-95 transition-colors hover:text-white-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-white-40',
        className,
      )}
    >
      <BagIcon className="size-6" />
    </a>
  )
}
