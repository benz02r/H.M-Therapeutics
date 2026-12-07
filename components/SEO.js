import Head from "next/head";
import { SITE_URL } from "../lib/site";

const DEFAULT_IMAGE = `${SITE_URL}/images/og-image.jpg`;

/**
 * Consistent meta tags for every page: title, description, canonical,
 * Open Graph and Twitter cards, plus optional JSON-LD schema.
 */
export default function SEO({ title, description, path = "/", keywords, image = DEFAULT_IMAGE, type = "website", schema = [] }) {
    const url = `${SITE_URL}${path}`;
    const schemas = Array.isArray(schema) ? schema : [schema];

    return (
        <Head>
            <title>{title}</title>
            <meta name="description" content={description} />
            {keywords && <meta name="keywords" content={keywords} />}
            <meta name="robots" content="index, follow, max-image-preview:large" />
            <link rel="canonical" href={url} />

            <meta property="og:title" content={title} />
            <meta property="og:description" content={description} />
            <meta property="og:url" content={url} />
            <meta property="og:type" content={type} />
            <meta property="og:image" content={image} />
            <meta property="og:image:width" content="1200" />
            <meta property="og:image:height" content="630" />
            <meta property="og:site_name" content="HM Therapeutics" />
            <meta property="og:locale" content="en_GB" />

            <meta name="twitter:card" content="summary_large_image" />
            <meta name="twitter:title" content={title} />
            <meta name="twitter:description" content={description} />
            <meta name="twitter:image" content={image} />

            {schemas.filter(Boolean).map((s, i) => (
                <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(s) }} />
            ))}
        </Head>
    );
}
