import { SITE_URL } from "./site";
import { posts } from "./posts";

const staticPages = [
    { path: "/", priority: "1.0", changefreq: "weekly" },
    { path: "/services", priority: "0.9", changefreq: "monthly" },
    { path: "/about", priority: "0.8", changefreq: "monthly" },
    { path: "/testimonials", priority: "0.8", changefreq: "monthly" },
    { path: "/contact", priority: "0.8", changefreq: "monthly" },
    { path: "/blog", priority: "0.7", changefreq: "weekly" },
    { path: "/faqs", priority: "0.6", changefreq: "monthly" },
];

export function buildSitemap() {
    const urls = [
        ...staticPages.map((p) => `    <url>
        <loc>${SITE_URL}${p.path === "/" ? "/" : p.path}</loc>
        <changefreq>${p.changefreq}</changefreq>
        <priority>${p.priority}</priority>
    </url>`),
        ...posts.map((post) => `    <url>
        <loc>${SITE_URL}/blog/${post.slug}</loc>
        <lastmod>${post.date}</lastmod>
        <changefreq>yearly</changefreq>
        <priority>0.6</priority>
    </url>`),
    ];
    return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.join("\n")}
</urlset>`;
}
