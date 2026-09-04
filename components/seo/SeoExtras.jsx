import { getSeoData } from "../../services/seo";

const getSchemaContent = (value) => {
  const markup = value?.trim();

  if (!markup) return "";

  const scriptMatch = markup.match(/<script\b[^>]*>([\s\S]*?)<\/script>/i);

  return scriptMatch ? scriptMatch[1].trim() : markup;
};

const SeoSchemaMarkup = ({ schemaMarkup }) => {
  const schemaContent = getSchemaContent(schemaMarkup);

  if (!schemaContent) return null;

  return (
    <script
      id="etmam-seo-schema"
      data-etmam-seo-schema="true"
      type="application/ld+json"
      suppressHydrationWarning
      dangerouslySetInnerHTML={{ __html: schemaContent }}
    />
  );
};

export const SeoExtras = async ({ identifier, seo }) => {
  const resolvedSeo = seo || (identifier ? (await getSeoData(identifier))?.data : null);

  if (!resolvedSeo) return null;

  return <SeoSchemaMarkup schemaMarkup={resolvedSeo.schemaMarkup} />;
};
