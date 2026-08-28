"use client";

import { useEffect, useState } from "react";
import { BUSINESS } from "@/data/business";
import { buildWhatsAppUrl, GENERIC_ORDER_MESSAGE } from "@/lib/whatsapp";
import { computeStatus, to12h, type HoursStatus } from "@/lib/hours";

export default function Location() {
  const [status, setStatus] = useState<HoursStatus | null>(null);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- initial status must be computed client-side (uses the visitor's clock/timezone)
    setStatus(computeStatus(BUSINESS));
    const id = setInterval(() => setStatus(computeStatus(BUSINESS)), 60000);
    return () => clearInterval(id);
  }, []);

  return (
    <section className="light-section section-pad" id="location">
      <div className="container location-wrap" data-reveal>
        <div>
          <p className="eyebrow">Find Us</p>
          <h2 style={{ fontSize: "clamp(30px,4.5vw,48px)", marginBottom: 26 }}>Visit or Order In</h2>

          <div id="statusPillWrap">
            {status?.todayName ? (
              <span className={`status-pill${status.open ? "" : " closed"}`}>
                <span className="status-dot" />{" "}
                {status.open ? (status.closingSoon ? "Open · closing soon" : "Open now") : "Closed now"}
              </span>
            ) : (
              <span className="status-pill closed">
                <span className="status-dot" /> Hours not available
              </span>
            )}
          </div>

          <div className="info-row">
            <span className="ic">📍</span>
            <div>
              <div className="lbl">Address</div>
              {BUSINESS.address}
            </div>
          </div>
          <div className="info-row">
            <span className="ic">📞</span>
            <div>
              <div className="lbl">Phone</div>
              <a href={`tel:${BUSINESS.phone}`}>{BUSINESS.phone}</a>
            </div>
          </div>
          <div className="info-row">
            <span className="ic">💬</span>
            <div>
              <div className="lbl">WhatsApp</div>
              <a href={buildWhatsAppUrl(GENERIC_ORDER_MESSAGE)} target="_blank" rel="noopener" id="locationWaLink">
                {BUSINESS.whatsapp}
              </a>
            </div>
          </div>
          <div className="info-row">
            <span className="ic">🧭</span>
            <div>
              <div className="lbl">Directions</div>
              <a href={BUSINESS.mapsUrl} target="_blank" rel="noopener">
                Get directions on Google Maps →
              </a>
            </div>
          </div>
        </div>

        <div>
          <h3
            style={{
              fontFamily: "var(--body)",
              textTransform: "none",
              fontWeight: 800,
              fontSize: 20,
              marginBottom: 16,
            }}
          >
            Opening Hours{" "}
            <span style={{ fontFamily: "var(--mono)", fontWeight: 400, fontSize: 12, color: "var(--muted-dark)" }}>
              (Asia/Karachi)
            </span>
          </h3>
          <table className="hours-table" id="hoursTable">
            <tbody>
              {BUSINESS.hours.map((h) => (
                <tr key={h.day} className={h.day === status?.todayName ? "today" : ""}>
                  <td>{h.day}</td>
                  <td>
                    {to12h(h.open)} — {to12h(h.close)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
