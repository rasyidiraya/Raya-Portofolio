import type { Metadata } from 'next';
import { SITE } from '@/data/projects';
import {
  ContactEmailButton,
  ContactSocialRail,
} from '@/components/ContactInteractive';
import { ArrowUpRight } from '@/components/Icons';
import { AnimatedRule } from '@/components/AnimatedRule';
import { SplitReveal } from '@/components/SplitReveal';
import { ParallaxFrame } from '@/components/ParallaxFrame';
import { MountRise, Reveal } from '@/components/motion';

export const metadata: Metadata = {
  title: `Contact | ${SITE.fullName}`,
  description: `Hubungi ${SITE.fullName} untuk peluang kerja, magang, atau diskusi seputar proyek yang pernah dikerjakan.`,
};

export default function ContactPage() {
  return (
    <div className="contact-page">
      {/* Contact Opening */}
      <section className="contact-opening">
        <div className="container">
          <div className="home-section__header">
            <p className="section-label">
              CONTACT · {SITE.status.toUpperCase()}
            </p>
            <AnimatedRule />
          </div>

          <div className="contact-grid">
            <div className="contact-copy">
              <SplitReveal
                as="h1"
                className="heading-display contact-heading"
                immediate
                accentDot
                stagger={0.07}
              >
                GET IN TOUCH.
              </SplitReveal>
              <Reveal preset="copy" immediate>
                <p className="body-copy body-copy--muted contact-desc">
                  Tertarik dengan latar belakang atau proyek yang pernah saya
                  kerjakan? Hubungi saya lewat email, WhatsApp, atau LinkedIn
                  untuk peluang kerja maupun magang.
                </p>
              </Reveal>
            </div>

            <div className="postal-artwork">
              <MountRise
                desktopY={32}
                desktopMs={960}
                mobileY={20}
                mobileMs={820}
                className="postal-artwork__bg"
                ariaHidden
              >
                <div className="postal-artwork__sun" />
              </MountRise>

              <Reveal preset="visual" immediate className="postal-artwork__img-wrap">
                <ParallaxFrame offset={14} className="postal-artwork__parallax">
                  <img
                    src="/images/contact-exchange.webp"
                    alt="Ilustrasi dua tangan bertukar amplop surat"
                    width={1536}
                    height={1024}
                    loading="lazy"
                    className="postal-artwork__img"
                  />
                </ParallaxFrame>
              </Reveal>

              <MountRise
                desktopY={12}
                desktopMs={920}
                mobileY={8}
                mobileMs={780}
                className="postal-artwork__corners"
                ariaHidden
              >
                <span className="reg-corner reg-corner--tl postal-corner" />
                <span className="reg-corner reg-corner--br postal-corner" />
              </MountRise>
            </div>

            {/* Contact Channels */}
            <div className="contact-channels">
              <ContactEmailButton />
              <a
                href={SITE.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-wa-bar"
              >
                <div className="contact-wa-bar__inner">
                  <span className="contact-wa-bar__label font-mono">
                    WHATSAPP · QUICK CHAT
                  </span>
                  <span className="contact-wa-bar__value font-display">
                    {SITE.whatsappDisplay}
                  </span>
                </div>
                <span className="contact-wa-bar__arrow" aria-hidden="true">
                  <ArrowUpRight size={22} strokeWidth={2.1} />
                </span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Elsewhere */}
      <section className="contact-section">
        <div className="container">
          <div className="home-section__header">
            <p className="section-label">ELSEWHERE</p>
            <AnimatedRule />
          </div>

          <ContactSocialRail />
        </div>
      </section>
    </div>
  );
}
