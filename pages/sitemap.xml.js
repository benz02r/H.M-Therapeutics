import { buildSitemap } from "../lib/sitemap";

// Served at /sitemap.xml (referenced from robots.txt)
export async function getServerSideProps({ res }) {
    res.setHeader("Content-Type", "application/xml");
    res.setHeader("Cache-Control", "public, s-maxage=86400, stale-while-revalidate");
    res.write(buildSitemap());
    res.end();
    return { props: {} };
}

export default function Sitemap() {
    return null;
}
