
import './MissionVision.css';

export default function MissionVision() {
  return (
    <main className="mission-page">

      <section className="mission-hero">
        <p className="eyebrow">WHAT WE STAND FOR</p>
        <h1>A purpose rooted in Christ, expressed through love.</h1>
        <p>
          Everything we do begins with a simple belief:
          our struggles do not have to define our lives.
          There is more to look towards.
        </p>
      </section>

      <section className="mission-statement">
        <p className="eyebrow">OUR MISSION</p>
        <h2>
          To encourage and equip individuals to pursue freedom,
          accountability and spiritual growth through a
          Christ-centred approach grounded in grace, truth and love.
        </h2>
      </section>

      <section className="vision-section">
        <p className="eyebrow">OUR VISION</p>
        <h2>A life beyond the struggle.</h2>
        <p>
          We envision a world where individuals are encouraged
          to look beyond their struggles, discover their identity
          in Christ and live lives shaped by purpose, faith
          and genuine transformation.
        </p>
      </section>

      <section className="values-section">
        <p className="eyebrow">OUR VALUES</p>
        <h2>The principles that guide us.</h2>

        <div className="values-grid">
          <article>
            <h3>Christ at the Centre</h3>
            <p>
              Jesus is the foundation of our identity, our message
              and the direction of our work.
            </p>
          </article>

          <article>
            <h3>Grace</h3>
            <p>
              We believe people should be met with compassion,
              patience and the reminder that failure does not
              remove their worth.
            </p>
          </article>

          <article>
            <h3>Truth</h3>
            <p>
              We encourage honesty, responsibility and meaningful
              accountability without shame or condemnation.
            </p>
          </article>

          <article>
            <h3>Growth</h3>
            <p>
              Transformation is a journey. We value progress,
              discipleship and becoming more like Christ.
            </p>
          </article>

          <article>
            <h3>Accessibility</h3>
            <p>
              Meaningful encouragement and essential resources
              should remain accessible to everyone.
            </p>
          </article>

          <article>
            <h3>Community</h3>
            <p>
              We believe growth is strengthened through genuine
              relationships, fellowship and mutual encouragement.
            </p>
          </article>
        </div>
      </section>

      <section className="welcome-section">
        <h2>You are welcome here.</h2>
        <p>
          You do not have to arrive knowing God to be welcomed
          here. But our hope is that through this journey,
          you will come to know Him.
        </p>
      </section>

    </main>
  );
}
