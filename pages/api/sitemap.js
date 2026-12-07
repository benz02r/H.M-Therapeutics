import { buildSitemap } from "../../lib/sitemap";

export default function handler(req, res) {
    res.setHeader("Content-Type", "application/xml");
    res.status(200).send(buildSitemap());
}
