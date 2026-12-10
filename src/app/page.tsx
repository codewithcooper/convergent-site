import Image from "next/image";

export default function Home() {
  return (
    <>
      <section className="holding-hero">
        <div>
          <h1>Convergent Consulting Group, LLC</h1>
          <p className="ep-intro">
            A holding company for the ventures Brian and Bethany Cooper are building.
          </p>
        </div>
      </section>
      <section id="about" className="holding-section holding-about" aria-labelledby="about-title">
        <div>
          <h2 id="about-title">About</h2>
          <p>
            Bethany and I founded Convergent Consulting Group as the parent
            company for the startups and creative ventures we build together.
          </p>
          <p>
            I&apos;m Brian Cooper, a lead pastor, author, and software developer.
            Bethany Cooper is a Heart Work coach with Last Year Single and an executive pastor at Villas Church.
          </p>
        </div>
        <div className="holding-photo">
          <Image
            src="/images/brian-bethany.jpg"
            alt="Brian and Bethany Cooper"
            fill
            sizes="(max-width: 700px) 88vw, 360px"
          />
        </div>
      </section>
      <section id="companies" className="holding-section holding-companies" aria-labelledby="companies-title">
        <h2 id="companies-title">Our Companies</h2>
        <p>
          CCG owns and supports its operating companies. They serve customers directly.
        </p>
        <div className="holding-cards">
          <a className="holding-card" href="#">
            <p className="eyebrow">Services</p>
            <h3>Code With Cooper Studios</h3>
            <p>
              CWC Studios builds custom apps and websites with integrated AI for
              small businesses. We offer client builds, care plans, and content
              services.
            </p>
            <span className="text-link">Website in development</span>
          </a>
          <a className="holding-card" href="https://project326.io">
            <p className="eyebrow">Product</p>
            <h3>Project 326</h3>
            <p>
              A Bible study app and subscription platform with Study, Leader,
              and Listen content for all 1,189 chapters of the Bible.
            </p>
            <span className="text-link">Visit Project 326</span>
          </a>
          <article className="holding-card">
            <p className="eyebrow">Ministry</p>
            <h3>Be Ignited Ministries</h3>
            <p>
              Bethany Cooper&apos;s ministry. She is working on her book, and
              people can hire her for speaking engagements.
            </p>
          </article>
          <article className="holding-card">
            <p className="eyebrow">Publishing</p>
            <h3>Firstsong</h3>
            <p>
              A publishing house for books that bring hope, light, and life to
              the world, for readers everywhere.
            </p>
          </article>
        </div>
      </section>
    </>
  );
}
