const PROCESS_STEPS = [
  { num: "01", title: "Fresh Ingredients", desc: "Sourced daily — nothing sits in the fridge overnight." },
  { num: "02", title: "Daily Preparation", desc: "Chutneys and chaat masala made fresh each morning." },
  { num: "03", title: "Signature Spices", desc: "Our own chaat masala blend — not store-bought." },
  { num: "04", title: "Fresh Serving", desc: "Tossed to order, served immediately, never pre-mixed." },
];

export default function Story() {
  return (
    <section className="section-pad" id="story">
      <div className="container story-wrap" data-reveal>
        <div>
          <p className="eyebrow">Our Story</p>
          <h2 style={{ fontSize: "clamp(30px,4.5vw,48px)", marginBottom: 20 }}>
            Fresh ingredients. Made with care.
          </h2>
          <p>
            [BUSINESS_STORY_PLACEHOLDER — replace with the real story: who started it, why chaat, what
            makes the recipe different. Keep it short and specific rather than generic.]
          </p>
        </div>
        <ol className="process-list">
          {PROCESS_STEPS.map((step) => (
            <li key={step.num}>
              <span className="process-num">{step.num}</span>
              <div>
                <h4>{step.title}</h4>
                <p>{step.desc}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
