import { Helmet } from "react-helmet-async";

const SEO = ({ title, description, appName, pageUrl }) => {
  // Dynamic structured data for app pages
  const schemaData = {
    "@context": "https://schema.org/",
    "@type": "WebSite",
    "name": "allyonogamess.org",
    "url": pageUrl || "https://allyonogamess.org",
    "potentialAction": {
      "@type": "SearchAction",
      "target": `${pageUrl || "https://allyonogamess.org"}{search_term_string}`,
      "query-input": "required name=search_term_string"
    }
  };

  // Organization schema for all pages
  const organizationSchema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": "https://allyonogamess.org/#organization",
        "name": "Allyonogamess",
        "url": "https://allyonogamess.org/"
      },
      {
        "@type": "WebSite",
        "@id": "https://allyonogamess.org/#website",
        "url": "https://allyonogamess.org/",
        "name": "Allyonogamess",
        "publisher": {
          "@id": "https://allyonogamess.org/#organization"
        }
      },
      {
        "@type": "WebPage",
        "@id": "https://allyonogamess.org/#webpage",
        "url": pageUrl || "https://allyonogamess.org/",
        "name": title,
        "description": description,
        "isPartOf": {
          "@id": "https://allyonogamess.org/#website"
        },
        "about": {
          "@id": "https://allyonogamess.org/#organization"
        }
      }
    ]
  };

  return (
    <Helmet>
      {/* Basic SEO */}
      <title>{title}</title>
      <meta name="title" content={title} />
      <meta name="description" content={description} />
      <meta name="keywords" content="yono games, gaming apps, download apk, signup bonus, instant withdrawal, real money games, rummy, poker, ludo" />

      {/* Open Graph */}
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:type" content="website" />
      <meta property="og:url" content={pageUrl || "https://allyonogamess.org"} />
      <meta property="og:site_name" content="All Yono Store" />
      <meta name="google-site-verification" content="l-s4UPDKFyt2LB7DE2QqWIvrkXJxXoQoPBEW0ZcLXQY" />

      {/* Twitter Card */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />

      {/* Additional */}
      <meta name="robots" content="index, follow" />
      <meta name="language" content="English" />
      <meta name="author" content="All Yono Store" />

      {/* JSON-LD Structured Data */}
      <script type="application/ld+json">
        {JSON.stringify(schemaData)}
      </script>

      <script type="application/ld+json">
        {JSON.stringify(organizationSchema)}
      </script>
    </Helmet>
  );
};

export default SEO;