import { site } from '@/content/site'
import { getBaseUrl } from '@/lib/seo'

export const siteConfig = {
  brandName: site.brand,
  legalName: site.legalName.value,
  taxId: site.taxCode.value,
  licenseNumber: site.license.value,
  showLicense: site.license.show,
  address: site.address.value,
  mapsUrl: site.address.mapUrl,
  mapEmbedUrl: site.address.mapEmbedUrl,
  phoneDisplay: site.hotline.display,
  phoneHref: `tel:${site.hotline.tel}`,
  zaloHref: site.zalo.url,
  email: site.email.value,
  emailHref: `mailto:${site.email.value}`,
  openingHours: site.workingHours.schema,
  openingHoursDisplay: site.workingHours.label,
  siteUrl: getBaseUrl(),
} as const
