import { REVIEWS } from "@/data/reviews";

export default function Reviews() {
  return (
    <section className="section-pad" id="reviews">
      <div className="container">
        <div className="section-head" data-reveal>
          <div>
            <p className="eyebrow">Reviews</p>
            <h2>What People Say</h2>
          </div>
        </div>
        <div className="review-grid" id="reviewGrid" data-reveal>
          {REVIEWS.map((r) => (
            <div className="review-card" key={r.author}>
              <div className="stars" aria-label={`${r.rating} out of 5 stars`}>
                {"★".repeat(r.rating)}
                {"☆".repeat(5 - r.rating)}
              </div>
              <p>&quot;{r.text}&quot;</p>
              <div className="review-author">
                <span>{r.author}</span>
                <span>{r.source}</span>
              </div>
            </div>
          ))}
        </div>
        <p className="demo-note">
          Demo reviews shown for layout purposes — replace with real customer reviews before launch.
        </p>
      </div>
    </section>
  );
}
