export default function Stars({ rating, size = "text-base" }) {
    const rounded = Math.round(rating * 2) / 2;
    return (
        <span className="inline-flex text-accent" role="img" aria-label={`${rating} out of 5 stars`}>
            {Array.from({ length: 5 }).map((_, i) => (
                <span key={i} className={`material-icons ${size}`} aria-hidden="true">
                    {i + 1 <= rounded ? "star" : i + 0.5 === rounded ? "star_half" : "star_border"}
                </span>
            ))}
        </span>
    );
}
