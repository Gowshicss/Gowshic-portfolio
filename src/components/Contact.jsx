import { personalData } from '../data/personal';

export default function Contact() {
  const { email, linkedin, github } = personalData.links;

  return (
    <section className="portfolio-section alt-bg" id="contact">
      <div className="container">
        <div className="section-header-box">
          <div className="section-eyebrow"><span>//</span><span>06 // CONTACT</span></div>
          <h2 className="section-title">Let’s connect</h2>
          <p className="section-intro">I’m open to AI and software internships, hackathons, and student collaborations.</p>
        </div>
        <div className="contact-direct-card">
          <div>
            <h3>Email is the best way to reach me</h3>
            <p>The email link opens your mail app. You can also copy the address below.</p>
            <a className="contact-direct-address" href={`mailto:${email}`}>{email}</a>
          </div>
          <div className="contact-direct-actions">
            <a className="btn-primary" href={`mailto:${email}`}>Email me <span aria-hidden="true">↗</span></a>
            <a className="btn-secondary" href={linkedin} target="_blank" rel="noopener noreferrer">LinkedIn <span aria-hidden="true">↗</span></a>
            <a className="btn-secondary" href={github} target="_blank" rel="noopener noreferrer">GitHub <span aria-hidden="true">↗</span></a>
          </div>
        </div>
      </div>
    </section>
  );
}
