
import './Contact.css';

export default function Contact() {
  return (
    <main className="contact-page">

      <section className="contact-hero">
        <p className="eyebrow">LET'S CONNECT</p>
        <h1>Every journey begins with a conversation.</h1>
        <p>
          Have a question, some feedback or an interest in
          what we are building? We'd love to hear from you.
        </p>
      </section>

      <section className="contact-content">
        <div>
          <p className="eyebrow">GET IN TOUCH</p>
          <h2>Let's start a conversation.</h2>
          <p>
            LOOK AT GOD is growing, and we welcome conversations
            about our mission, collaboration, feedback and ways
            to contribute.
          </p>

          <div className="contact-email">
            <h3>Email</h3>
            <a href="mailto:hlonitheletsane24@gmail.com">
              hlonitheletsane24@gmail.com
            </a>
          </div>
        </div>

        <div className="contact-details">
          <p className="eyebrow">FOLLOW THE JOURNEY</p>
          <h3>Connect with us</h3>

          <a
            href="https://www.youtube.com/@Blessed_3nough"
            target="_blank"
            rel="noreferrer"
          >
            YouTube — Chronicles of a Man of God
          </a>

          <a
            href="https://www.instagram.com/blessed_ed_enough/"
            target="_blank"
            rel="noreferrer"
          >
            Instagram — @blessed_ed_enough
          </a>
        </div>
      </section>

      
<section className="founder-section">
  <div className="founder-inner">
    <p className="eyebrow">A MESSAGE FROM THE FOUNDER</p>

    <h2>Why this matters to me.</h2>

    <div className="founder-message">
      <p>
        LOOK AT GOD was born from a desire to see a different
        approach to accountability and personal growth.
        One that does not reduce people to their struggles,
        measure their worth through streaks or leave them
        feeling defined by their failures.
      </p>

      <p>
        I believe there is more to life than the battles we face.
        Through Christ, we can discover grace, truth, purpose
        and a relationship that transforms the way we live.
      </p>

      <p>
        My hope is that LOOK AT GOD will encourage people
        to look beyond their struggles and towards the One
        who gives life its meaning.
      </p>
    </div>

    <div className="founder-signature">
      LOOK AT GOD.
    </div>
  </div>
</section>


      <section className="contact-closing">
        <h2>You are welcome here.</h2>
        <p>
          Wherever you are in your journey, there is room
          for honest conversations, encouragement and growth.
        </p>
      </section>

    </main>
  );
}
