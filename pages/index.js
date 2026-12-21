import Button from "../components/Button";
import Layout from "../layouts/Layout";
import Section from "../layouts/Section";

export default function Home() {
  return (
    <Layout
      meta={{
        title: "Home",
        type: "website",
        url: "/",
        desc: "Welcome to my personal website. Check out my blog to get updates on what I am currently thinking and doing.",
      }}
    >
      <Section color="grey">
        <div className="hero">
          <div className="hero__content">
            <div className="hero__headingContainer">
              <h1 className="hero__heading">
                Glorifying God in all of life, to make Him known to all people.
              </h1>
              {/* <h2 className="hero__subheading">Hebrews 13:21</h2> */}
            </div>
            <div className="hero__cta">
              <Button href="/#support">Partner With Me</Button>
            </div>
          </div>
          <div className="hero__portrait">
            <img className="hero__image" src="/portrait_2026.jpg" alt="Cameron" />
          </div>
        </div>
      </Section>
      <Section color="secondary">
        <div id="about" className="section-about">
          <div className="section-about__content">
            <h2 className="heading-secondary">About Me</h2>
            <p className="paragraph">
              Hi, I'm Cameron. In 2025 I moved from Launceston, Tasmania, to
              Sydney to study at{" "}
              <a className="link" href="https://moore.edu.au/" target="_blank">
                Moore Theological College
              </a>
              . I love playing clarinet, going to orchestral concerts, playing
              board games with friends, bushwalking, and getting away from the
              city lights to stargaze whenever I can.
            </p>
            <p className="paragraph">
              I completed a two-year{" "}
              <a className="link" href="https://mts.com.au/" target="_blank">
                MTS
              </a>{" "}
              apprenticeship with{" "}
              <a className="link" href="https://afes.org.au/" target="_blank">
                AFES
              </a>{" "}
              and{" "}
              <a
                className="link"
                href="https://thebranch.org.au/"
                target="_blank"
              >
                The Branch
              </a>{" "}
              in 2022, then stayed on to work with both.
            </p>
            <p className="paragraph">
              Alongside my studies, I'm grateful to be serving at{" "}
              <a
                className="link"
                href="https://ingleburn.church"
                target="_blank"
              >
                St Barnabas Anglican Church
              </a>
              {" "}in Ingleburn.
            </p>
            {/* <p className="paragraph">
              Alongside my studies, I'm grateful to serve at{" "}
              <a
                className="link"
                href="https://phillipjensen.com/two-ways-ministries/"
                target="_blank"
              >
                Two Ways Ministries
              </a>
              , where I'm being trained by Phillip Jensen.
            </p> */}
            <p className="paragraph">
              Over many years, God has been shaping my character, convictions
              and competencies for gospel ministry. I want to keep growing in
              them so I can serve him more faithfully. Above all, I long to see
              people come to know Christ, and to encourage other believers to
              keep growing to maturity.
            </p>
          </div>
          <div className="section-about__partner">
            <div className="section-about__logos">
              <div className="section-about__image">
                <a href="https://moore.edu.au/" target="_blank">
                  <img src="/moore.png" alt="Moore Theological College" />
                </a>
              </div>
              <div className="section-about__image">
                <a href="https://ingleburn.church/" target="_blank">
                  <img src="/stbarnabas.png" alt="St Barnabas Anglican" />
                </a>
              </div>
              {/* <div className="section-about__image">
                <a href="https://phillipjensen.com/two-ways-ministries/" target="_blank">
                  <img src="/twm.png" alt="Two Ways Ministries" />
                </a>
              </div> */}
              {/* <div className="section-about__image">
                <a href="https://afes.org.au/" target="_blank">
                  <img src="/afes.png" alt="AFES" />
                </a>
              </div> */}
              {/* <div className="section-about__image">
                <a href="https://thebranch.org.au/" target="_blank">
                  <img src="/thebranch_new.png" alt="The Branch" />
                </a>
              </div> */}
            </div>
          </div>
        </div>
      </Section>
      <Section color="white">
        <div id="support" className="section-support">
          <div className="section-support__content">
            <h2 className="heading-secondary">Partner with me</h2>
            <p className="paragraph">Will you consider partnering with me?</p>
            <p className="paragraph">
              I'd love for you to join with me as I continue to be trained in
              ministry. I post semi-regular prayer updates for those who are
              interested in what I'm doing and staying connected with me.
            </p>
            <p className="paragraph">
              If you would like to financially support me to help cover some of
              my costs, you can do so by making a regular pledge.
            </p>
          </div>
          <div className="section-support__buttons">
            <Button href="/blog?tag=Moore%20Updates">Prayer Newsletter</Button>
            <Button href="/partner">Financial Partnership</Button>
          </div>
        </div>
      </Section>
    </Layout >
  );
}

export async function getStaticProps() {
  return {
    props: { page: "home" },
  };
}
