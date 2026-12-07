/**
 * GOOGLE REVIEWS
 *
 * Option A (automatic, recommended): set these environment variables in Vercel
 *   GOOGLE_PLACES_API_KEY  - a Google Cloud API key with "Places API (New)" enabled
 *   GOOGLE_PLACE_ID        - optional; if left out, the business is looked up by name/address
 * The site then pulls the real Google rating and latest reviews and refreshes them daily.
 *
 * Option B (manual): paste reviews copied from Google into MANUAL_REVIEWS below.
 * These are shown whenever the automatic option isn't configured.
 */

export const GOOGLE_REVIEWS_URL =
    "https://www.google.com/maps/search/?api=1&query=H.M+Therapeutics+86+Darlington+St+Wolverhampton+WV1+4EX";

export const MANUAL_SUMMARY = {
    rating: null, // e.g. 5.0
    total: null, // e.g. 42
};

export const MANUAL_REVIEWS = [
    // { name: "Client name", rating: 5, date: "2 months ago", text: "Review text copied from Google", photo: null },
];

const SEARCH_QUERY = "H.M Therapeutics, 86 Darlington St, Wolverhampton WV1 4EX";
const FIELDS = "id,rating,userRatingCount,googleMapsUri,reviews";

function normalise(place) {
    return {
        source: "google",
        rating: place.rating ?? null,
        total: place.userRatingCount ?? null,
        url: place.googleMapsUri || GOOGLE_REVIEWS_URL,
        reviews: (place.reviews || [])
            .filter((r) => (r.text?.text || r.originalText?.text) && r.rating >= 4)
            .map((r) => ({
                name: r.authorAttribution?.displayName || "Google user",
                photo: r.authorAttribution?.photoUri || null,
                profile: r.authorAttribution?.uri || null,
                rating: r.rating,
                date: r.relativePublishTimeDescription || "",
                text: r.text?.text || r.originalText?.text,
            })),
    };
}

function manual() {
    return {
        source: MANUAL_REVIEWS.length ? "manual" : "none",
        rating: MANUAL_SUMMARY.rating,
        total: MANUAL_SUMMARY.total,
        url: GOOGLE_REVIEWS_URL,
        reviews: MANUAL_REVIEWS,
    };
}

/** Server-side only (call from getStaticProps). Never throws. */
export async function getGoogleReviews() {
    const key = process.env.GOOGLE_PLACES_API_KEY;
    if (!key) return manual();

    try {
        const headers = { "X-Goog-Api-Key": key, "Content-Type": "application/json" };
        let place;

        if (process.env.GOOGLE_PLACE_ID) {
            const res = await fetch(`https://places.googleapis.com/v1/places/${process.env.GOOGLE_PLACE_ID}?languageCode=en`, {
                headers: { ...headers, "X-Goog-FieldMask": FIELDS },
            });
            if (!res.ok) throw new Error(`Places details ${res.status}`);
            place = await res.json();
        } else {
            const res = await fetch("https://places.googleapis.com/v1/places:searchText", {
                method: "POST",
                headers: { ...headers, "X-Goog-FieldMask": FIELDS.split(",").map((f) => `places.${f}`).join(",") },
                body: JSON.stringify({ textQuery: SEARCH_QUERY, languageCode: "en", regionCode: "GB" }),
            });
            if (!res.ok) throw new Error(`Places search ${res.status}`);
            place = (await res.json()).places?.[0];
        }

        if (!place) return manual();
        const data = normalise(place);
        // If Google returned no usable reviews, fall back to any manual ones but keep the live rating
        if (!data.reviews.length && MANUAL_REVIEWS.length) return { ...manual(), rating: data.rating, total: data.total };
        return data;
    } catch (err) {
        console.error("Google reviews fetch failed:", err.message);
        return manual();
    }
}
