import "./MyExperience.css";
import { useReveal } from "../hooks/useReveal";

function MyExperience() {
  const [headingRef, headingVisible] = useReveal();
  const [item1Ref, item1Visible] = useReveal();
  const [item2Ref, item2Visible] = useReveal();
  const [item3Ref, item3Visible] = useReveal();
  const [item4Ref, item4Visible] = useReveal();
  const [evolutionRef, evolutionVisible] = useReveal();

  return (
    <section className="experience" id="myExperience">

      {/* Section Heading */}
      <div
        ref={headingRef}
        className={`section-heading reveal ${
          headingVisible ? "is-visible" : ""
        }`}
      >
        <span className="section-tag">
          WHAT I DO
        </span>

        <h2>WHAT I BUILD &amp; HOW I WORK</h2>

        <p>
          Management systems and booking web apps for schools, academies,
          and small businesses — built with React, Node.js, Express, and
          MongoDB.
        </p>
      </div>


      {/* Journey */}
      <div className="journey">

        {/* Journey 01 */}
        <article
          ref={item1Ref}
          className={`journey-item reveal-left ${
            item1Visible ? "is-visible" : ""
          }`}
        >
          <div className="journey-count">
            <div className="journey-number">
              01
            </div>

            <div className="journey-marker">
              <span>●</span>
            </div>
          </div>

          <div className="journey-content">
            <span className="journey-label section-tag">
              WHAT I BUILD
            </span>

            <h3>MANAGEMENT SYSTEMS</h3>

            <p>
              Dashboards for students, attendance, fees, and exams —
              replacing registers and spreadsheets with one
              searchable system your staff can use daily.
            </p>
          </div>
        </article>


        {/* Journey 02 */}
        <article
          ref={item2Ref}
          className={`journey-item reveal-right ${
            item2Visible ? "is-visible" : ""
          }`}
        >
          <div className="journey-count">
            <div className="journey-number">
              02
            </div>

            <div className="journey-marker">
              <span>●</span>
            </div>
          </div>

          <div className="journey-content">
            <span className="journey-label section-tag">
              WHO IT'S FOR
            </span>

            <h3>SCHOOLS &amp; SMALL BUSINESSES</h3>

            <p>
              Schools, academies, training institutes, hotels, clinics,
              and local services that need bookings, enquiries, and admin
              work handled in one place.
            </p>
          </div>
        </article>


        {/* Journey 03 */}
        <article
          ref={item3Ref}
          className={`journey-item reveal-left ${
            item3Visible ? "is-visible" : ""
          }`}
        >
          <div className="journey-count">
            <div className="journey-number">
              03
            </div>

            <div className="journey-marker">
              <span>●</span>
            </div>
          </div>

          <div className="journey-content">
            <span className="journey-label section-tag">
              HOW I WORK
            </span>

            <h3>DISCOVERY TO LAUNCH</h3>

            <p>
              We start with your workflow, agree the scope, then I design,
              build, and launch — with progress you can check along the
              way, not a surprise at the end.
            </p>
          </div>
        </article>


        {/* Journey 04 */}
        <article
          ref={item4Ref}
          className={`journey-item reveal-right ${
            item4Visible ? "is-visible" : ""
          }`}
        >
          <div className="journey-count">
            <div className="journey-number">
              04
            </div>

            <div className="journey-marker">
              <span>●</span>
            </div>
          </div>

          <div className="journey-content">
            <span className="journey-label section-tag">
              AFTER LAUNCH
            </span>

            <h3>SUPPORT &amp; IMPROVEMENTS</h3>

            <p>
              After launch I help with fixes, small improvements, and new
              features as your business grows, so the system keeps fitting
              how you actually work.
            </p>
          </div>
        </article>

      </div>


      {/* Developer Evolution */}
      <div
        ref={evolutionRef}
        className={`developer-evolution reveal-scale ${
          evolutionVisible ? "is-visible" : ""
        }`}
      >

        <div className="section-heading">
          <span className="section-tag">
            MY PROCESS
          </span>

          <h2>FROM IDEA TO LAUNCH</h2>
        </div>


        <div className="evolution-flow">

          {/* Discover */}
          <span>
            DISCOVER
            <p className="evolution-description">
              I learn how your school or business actually works before writing code.
            </p>
          </span>

          <span>→</span>


          {/* Design */}
          <span>
            DESIGN
            <p className="evolution-description">
              We agree the screens, data, and scope so there are no surprises later.
            </p>
          </span>

          <span>→</span>


          {/* Build */}
          <span>
            BUILD
            <p className="evolution-description">
              I build the app in stages you can review as it takes shape.
            </p>
          </span>

          <span>→</span>


          {/* Test */}
          <span>
            TEST
            <p className="evolution-description">
              I check the important flows — logins, forms, fees, bookings — before launch.
            </p>
          </span>

          <span>→</span>


          {/* Launch */}
          <span>
            LAUNCH
            <p className="evolution-description">
              We deploy it and make sure your team can use it from day one.
            </p>
          </span>

          <span>→</span>


          {/* Support */}
          <span>
            SUPPORT
            <p className="evolution-description">
              Fixes and improvements after launch, as your needs grow.
            </p>
          </span>

        </div>
      </div>

    </section>
  );
}

export default MyExperience;