const SITE = 'https://oryn.studio'
const DEFAULT_OG = '/og-image.png'

interface PageSEOProps {
  title: string
  description: string
  path: string
  ogImage?: string
  ogType?: 'website' | 'article'
  structuredData?: Record<string, unknown> | Record<string, unknown>[]
}

export default function PageSEO({
  title,
  description,
  path,
  ogImage = DEFAULT_OG,
  ogType = 'website',
  structuredData,
}: PageSEOProps) {
  const canonical = `${SITE}${path}`
  const ogImg = `${SITE}${ogImage}`
  const schemas = structuredData
    ? Array.isArray(structuredData) ? structuredData : [structuredData]
    : []

  return (
    <>
      <title>{title}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={canonical} />

      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={canonical} />
      <meta property="og:type" content={ogType} />
      <meta property="og:image" content={ogImg} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta property="og:site_name" content="Oryn" />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={ogImg} />

      {schemas.map((schema, i) => (
        <script
          key={i}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}
    </>
  )
}
