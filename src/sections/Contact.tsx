import { FiPhone } from 'react-icons/fi'
import CopyEmail from '../components/CopyEmail'
import Section from '../components/Section'
import SectionHeading from '../components/SectionHeading'
import SocialLinks from '../components/SocialLinks'
import { profile } from '../data/profile'
import { github, linkedin } from '../data/socials'

export default function Contact() {
  return (
    <Section id="contact" className="py-24 sm:py-32">
      <div className="flex flex-col items-center text-center">
        <SectionHeading title="Let’s build something great together." align="center" size="lg" />
        <div>
          <CopyEmail email={profile.email} />
        </div>
        <a
          href={`tel:${profile.phone}`}
          className="mt-6 inline-flex items-center gap-2 text-fg-muted transition-colors hover:text-accent"
        >
          <FiPhone className="size-4" aria-hidden="true" />
          {profile.phoneDisplay}
        </a>
        <SocialLinks links={[github, linkedin]} className="mt-8" />
      </div>
    </Section>
  )
}
