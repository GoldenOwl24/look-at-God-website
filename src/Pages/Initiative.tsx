
import './Initiative.css';

export default function Initiative() {
  return (
    <main className="initiative-page">

      <section className="initiative-hero">
        <p className="eyebrow">MORE THAN AN APPLICATION</p>
        <h1>A mission that goes beyond the screen.</h1>
        <p>
          LOOK AT GOD exists to encourage people to pursue
          a life shaped by Christ, freedom, accountability
          and genuine spiritual growth.
        </p>
      </section>

      <section className="initiative-intro">
        <p className="eyebrow">WHAT WE DO</p>
        <h2>
          We want to encourage transformation,
          not simply manage behaviour.
        </h2>
        <p>
          Our approach is rooted in the belief that lasting
          change involves more than overcoming a particular
          struggle. It involves growing in faith, discovering
          our identity in Christ and learning to live with
          purpose.
        </p>
      </section>

      <section className="initiative-pillars">
        <p className="eyebrow">HOW WE PURSUE THE MISSION</p>
        <h2>Four areas that shape our work.</h2>

        <div className="initiative-grid">
          <article>
            <h3>Encouragement</h3>
            <p>
              Creating spaces where people can find hope,
              receive encouragement and remember that their
              struggles do not define their worth.
            </p>
          </article>

          <article>
            <h3>Accountability</h3>
            <p>
              Encouraging honesty, responsibility and
              consistent growth without relying on shame
              or condemnation.
            </p>
          </article>

          <article>
            <h3>Discipleship</h3>
            <p>
              Pointing people towards Scripture, prayer
              and a deeper relationship with Jesus Christ.
            </p>
          </article>

          <article>
            <h3>Community</h3>
            <p>
              Encouraging genuine fellowship, mutual support
              and relationships that help people grow together.
            </p>
          </article>
        </div>
      </section>

      <section className="initiative-app">
        <p className="eyebrow">ONE EXPRESSION OF THE MISSION</p>
        <h2>The LOOK AT GOD app</h2>
        <p>
          The accountability app is one practical way we hope
          to bring this mission to life. It is being developed
          to offer accessible encouragement, Scripture,
          reflection and tools that support spiritual growth.
        </p>
        <p>
          But the app is not the destination. Our hope is that
          people will grow beyond the platform itself and
          develop a life rooted in Christ.
        </p>
      </section>

      <section className="initiative-closing">
        <h2>There is more to look towards.</h2>
        <p>
          Our greatest hope is not simply that people leave
          something behind, but that they discover Someone
          worth living for.
        </p>
      </section>

    </main>
  );
}
