import PageHero from '../components/sections/PageHero.jsx'
import Img from '../components/ui/Img.jsx'
import Icon from '../components/ui/Icon.jsx'
import Reveal from '../components/ui/Reveal.jsx'
import SectionHeading from '../components/ui/SectionHeading.jsx'
import Expertise from '../components/sections/Expertise.jsx'
import Clients from '../components/sections/Clients.jsx'
import CallToAction from '../components/sections/CallToAction.jsx'
import usePageTitle from '../hooks/usePageTitle.js'
import { company } from '../data/company.js'
import { aboutText, focus, aim, values } from '../data/content.js'
import './About.css'

export default function About() {
  usePageTitle('About Us')
  return (
    <>
      <PageHero
  title="About Us"
  text={`${company.tagline}. Complete UPVC & CPVC fittings and general provider.`}
  image="aboutbanner.png"
   />

      {/* Story */}
      <section className="band-light section">
        <div className="container split">
          <Reveal className="story-img"><Img name="pipes.png" alt="Naveed Sons Enterprises workshop and warehouse" /></Reveal>
          <Reveal delay={120} className="story-text">
            <span className="eyebrow">Who we are</span>
            <h2 className="serif">Industrial products and solutions you can rely on</h2>
            <p>{aboutText}</p>
            <ul className="story-points">
              <li><Icon name="check" size={20} strokeWidth={2} />Manufacturing under our own brand, {company.brand}</li>
              <li><Icon name="check" size={20} strokeWidth={2} />Supply work for construction and industry</li>
              <li><Icon name="check" size={20} strokeWidth={2} />Plumbing services and solutions</li>
            </ul>
          </Reveal>
        </div>
      </section>

      {/* Focus and aim */}
      <section className="section">
        <div className="container">
          <div className="focus-grid">
            <Reveal className="focus-card">
              <Icon name="eye" size={30} />
              <h3 className="serif">Our Focus</h3>
              <p>{focus}</p>
            </Reveal>
            <Reveal delay={120} className="focus-card">
              <Icon name="check" size={30} />
              <h3 className="serif">Our Aim</h3>
              <p>{aim}</p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section values">
        <div className="container">
          <SectionHeading center eyebrow="What we stand for" title="Our Values" />
          <ul className="values-grid">
            {values.map((v, i) => (
              <Reveal as="li" delay={i * 80} key={v.title}>
                <span className="values-icon"><Icon name={v.icon} size={26} /></span>
                <h3>{v.title}</h3>
                <p>{v.text}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* Expertise */}
      <section className="band-light section">
        <div className="container">
          <Expertise showButton />
        </div>
      </section>

     {/* Leadership */}
      <section className="section">
  <div className="container">
    <SectionHeading eyebrow="Leadership" title="The people behind Naveed Sons Enterprises" />
    <ul className="people">
      {company.owners.map((o, i) => (
        <Reveal as="li" delay={i * 120} key={o.name} className="person-card">
          {o.image ? (
            <img
              src={`${import.meta.env.BASE_URL}images/${o.image}`}
              alt={o.name}
              className="people-avatar"
            />
          ) : (
            <span className="people-avatar people-initials" aria-hidden="true">
              {o.name.split(' ').map((w) => w[0]).join('')}
            </span>
          )}
          <div className="person-details">
            <h3>{o.name}</h3>
            {o.role && <p className="person-role">{o.role}</p>}
            {o.number && (
              <a
                href={`https://wa.me/${o.number.replace(/\D/g, '')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="person-phone"
              >
                <Icon name="whatsapp" size={16} />
                <span>{o.number}</span>
              </a>
            )}
          </div>
        </Reveal>
      ))}
    </ul>
  </div>
</section>


    {/* Past Work Video (Light Contrasting Band) */}
      <section className="band-light section">
        <div className="container">
          <SectionHeading
            center
            eyebrow="Our Work in Action"
            title="Past Projects & Installations"
          />
          <Reveal className="video-wrapper">
            <video
              className="work-video"
              src={`${import.meta.env.BASE_URL}videos/1.mp4`}
              poster={`${import.meta.env.BASE_URL}images/pipes.png`}
              controls
              playsInline
              preload="metadata"
            >
              Your browser does not support the video tag.
            </video>
          </Reveal>
        </div>
      </section>

      {/* Clients & CallToAction (Blue Background) */}
      <Clients />
      <CallToAction />

    </>
  )
}
