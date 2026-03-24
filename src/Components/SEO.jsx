// src/components/SEO.jsx
import { Helmet } from 'react-helmet';

const SEO = ({
  title = 'Systems2Cloud (S2C)',
  description = 'S2C (Systems2Cloud) provides comprehensive cloud migration, JDE Development, JD Edwards enterprize solutions and management solutions',
  keywords = 'S2C, Systems2Cloud,systemstocloud,Erp solutions,erp, JDE,jde,s2c,jd edwards,systems2cloud,systemstwocloud,system2cloud,systems2clouds,systems2cloud internship, cloud migration, cloud solutions, digital transformation,IT Firm in aluva, IT companies in aluva, software company in aluva, JDE in kerala',
  canonical = '',
  ogImage = '/logo.png',
   breadcrumbItems, // Optional
  faqItems // Optional

}) => {
  const fullTitle = title.includes('S2C') || title.includes('Systems2Cloud')
    ? title
    : `${title} | Systems2Cloud (S2C)`;

  const siteUrl = 'https://systems2cloud.com';

  return (
    <Helmet>
      {/* Basic Meta Tags */}
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <meta name="keywords" content={keywords} />

      {/* Canonical URL */}
      {canonical && <link rel="canonical" href={`${siteUrl}${canonical}`} />}

      {/* Open Graph Tags */}
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:type" content="website" />
      <meta property="og:url" content={`${siteUrl}${canonical || ''}`} />
      <meta property="og:image" content={`${siteUrl}${ogImage}`} />

      {/* Twitter Card */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />

      {/* Viewport for mobile */}
      <meta name="viewport" content="width=device-width, initial-scale=1.0" />

      {/* Basic Structured Data for S2C */}
      <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Organization",
          "name": "Systems2Cloud",
          "alternateName": "S2C",
          "url": siteUrl,
          "logo": `${siteUrl}/logo.png`,
          "description": "S2C cloud migration and management solutions"
        })}
      </script>

      {breadcrumbItems && (
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            "itemListElement": breadcrumbItems.map((item, index) => ({
              "@type": "ListItem",
              "position": index + 1,
              "name": item.name,
              "item": `${siteUrl}${item.url}`
            }))
          })}
        </script>
      )}

      {/* Optional: FAQ schema */}
      {faqItems && (
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            "mainEntity": faqItems.map(item => ({
              "@type": "Question",
              "name": item.question,
              "acceptedAnswer": {
                "@type": "Answer",
                "text": item.answer
              }
            }))
          })}
        </script>
      )}

    </Helmet>
  );
};

export default SEO;