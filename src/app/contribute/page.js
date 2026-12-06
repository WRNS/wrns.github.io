"use client";

import "./contribute.scss";

import Hero from "@components/Hero/hero";
import { useEffect, useState } from "react";
import { ReactSVG } from "react-svg";

export default function Contribute() {
  const [showRocResults, setShowRocResults] = useState(false);

  useEffect(() => {
    // Check in the browser so the January removal also works on the static site.
    const updateVisibility = () => {
      const now = new Date();
      setShowRocResults(now >= new Date(2026, 11, 2) && now < new Date(2027, 0, 1));
    };

    updateVisibility();
    const interval = setInterval(updateVisibility, 60_000);
    return () => clearInterval(interval);
  }, []);

  return (
    <main>
      <Hero image={"/images/volunteering.jpg"} title="Contribute" imagePosition="40% 30%" />

      {showRocResults && (
        <section id="roc-the-day" className="roc-the-day section__layout" aria-labelledby="roc-the-day-heading">
          <div className="text-content">
            <h2 id="roc-the-day-heading" className="section__heading">Thank you for helping WRNS ROC the Day!</h2>
            <p>
              Our community raised <strong>$1,093.20 from 34 donations</strong> during ROC the Day on December 1, 2026!
            </p>
            <p>
              Thank you to everyone who donated, shared our posts, and spread the word. Your generosity supports
              Winton Road Nursery School and helps our children play, grow, and learn together.
            </p>
          </div>
        </section>
      )}

      <section id="donation" className="donation section__layout">
        <div className="text-content">
          <h2 className="section__heading">Make a Donation to Winton Road</h2>

          <p className="donation__text">
            Your donation to Winton Road Nursery School nurtures young minds, supports our inclusive community, and
            enhances learning experiences with innovative programs and resources. By contributing, you help sustain our
            50-year legacy of excellence in early childhood education, ensuring we can continue to serve future
            generations.
          </p>

          <form id="donate" action="https://www.paypal.com/cgi-bin/webscr" method="post" target="_top">
            <input type="hidden" name="cmd" value="_s-xclick" />
            <input type="hidden" name="hosted_button_id" value="W7AGQ6XFNSZW4" />
            <button type="submit" className="btn btn--icon caps">
              <ReactSVG
                className="svg-icon--large"
                src="/svgs/donation.svg"
                beforeInjection={(svg) => {
                  svg.setAttribute("style", `fill: #fff`);
                }}
              />
              <span className="btn__text-content">Donate</span>
            </button>
          </form>
        </div>
      </section>

      {/* <section id="programs" className="section__layout">
        <div className="text-content">
          <h2 className="section__heading">Fundraising</h2>
          <small className="remove-me-later">Information about Fundraising goes here!</small>
        </div>
      </section> */}
    </main>
  );
}
