import Hero from '../components/sections/Hero'
import ServicesHome from '../components/sections/ServicesHome'
import WhyOryn from '../components/sections/WhyOryn'
import ClientStrip from '../components/sections/ClientStrip'
import SelectedWork from '../components/sections/SelectedWork'
import Process from '../components/sections/Process'
import BottomCTA from '../components/sections/BottomCTA'
import PageSEO from '../components/seo/PageSEO'

const structuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': 'https://oryn.studio/#organization',
      name: 'Oryn',
      url: 'https://oryn.studio',
      logo: 'https://oryn.studio/og-image.png',
      description: 'Custom web agency based in Lebanon, building websites, e-commerce, and web apps for businesses globally.',
      email: 'hello@oryn.studio',
      foundingDate: '2024',
      areaServed: [
        { '@type': 'Country', name: 'Lebanon' },
        { '@type': 'Country', name: 'Canada' },
        { '@type': 'AdministrativeArea', name: 'Middle East' },
      ],
    },
    {
      '@type': 'ProfessionalService',
      '@id': 'https://oryn.studio/#business',
      name: 'Oryn Web Agency',
      url: 'https://oryn.studio',
      description: 'Custom web design, development, and digital solutions for businesses in Lebanon, Canada, and internationally.',
      address: { '@type': 'PostalAddress', addressCountry: 'LB' },
      email: 'hello@oryn.studio',
      priceRange: '$$',
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'Web Agency Services',
        itemListElement: [
          { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Web Design & Development' } },
          { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'E-commerce Solutions' } },
          { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Corporate Sites' } },
          { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Custom Web Applications' } },
          { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Maintenance & Support' } },
          { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Hosting & Domain Management' } },
        ],
      },
    },
    {
      '@type': 'WebSite',
      '@id': 'https://oryn.studio/#website',
      url: 'https://oryn.studio',
      name: 'Oryn Web Agency',
      publisher: { '@id': 'https://oryn.studio/#organization' },
    },
  ],
}

export default function Home() {
  return (
    <main>
      <PageSEO
        title="Oryn | Web Agency Lebanon — Custom Websites That Convert"
        description="Oryn is a Lebanese web agency building custom websites, e-commerce stores, and web apps for businesses in Lebanon, Canada, and globally. Made for your brand. Built to convert."
        path="/"
        structuredData={structuredData}
      />
      <Hero />
      <ServicesHome />
      <SelectedWork />
      <ClientStrip />
      <WhyOryn />
      <Process />
      <BottomCTA />
    </main>
  )
}
