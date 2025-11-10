
import ClientComponent from "./components/HomeClientComponent";

export default async function Home() {
  const schemas = [
    JSON.stringify({
      "@context": "https://schema.org/",
      "@type": "WebSite",
      name: "test",
      alternateName: "test",
      url: "https://www.test.com/",
      potentialAction: {
        "@type": "SearchAction",
        target:
          "https://www.test.com/search-result?keywords={search_term_string}",
        "query-input": "required name=search_term_string",
      },
    }),
  ];

  return (
    <>
      {schemas.map((item, index) => (
        <script
          key={`schema-${index}`}
          id={`schema-${index}`}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: item }}
        />
      ))}
      <ClientComponent />
    </>
  );
}


