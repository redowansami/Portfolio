import { FiArrowDown, FiDownload } from 'react-icons/fi'
import Button from '../components/Button'
import FloatingIcons from '../components/FloatingIcons'
import Grid from '../components/Grid'
import HeroArt from '../components/HeroArt'
import ProfilePhoto from '../components/ProfilePhoto'
import SocialLinks from '../components/SocialLinks'
import Typewriter from '../components/Typewriter'
import { heroIcons } from '../data/heroIcons'
import { profile } from '../data/profile'
import { socials } from '../data/socials'

export default function Hero() {
  return (
    <section id="hero" className="relative isolate flex min-h-[calc(100svh-10rem)] items-center py-16">
      <FloatingIcons icons={heroIcons} />
      <HeroArt src={profile.deskPhoto} alt={profile.deskPhotoAlt} />
      <Grid width="wide" className="relative items-center gap-y-12">
        <div className="col-span-12 text-center md:col-span-6 md:text-left">
          <p className="text-2xl font-medium text-fg-muted">{profile.greeting}</p>
          {/* Phones only: circular portrait between the greeting and the name */}
          <ProfilePhoto src={profile.photo} alt={profile.photoAlt} className="my-6 md:hidden" />
          <h1 className="mt-2 text-5xl font-bold tracking-tight text-fg sm:text-6xl xl:text-7xl">{profile.name}</h1>
          <p className="mt-4 min-h-[1.25em] font-heading text-2xl font-semibold sm:text-3xl">
            <Typewriter words={profile.roles} className="text-accent" />
          </p>
          <p className="mx-auto mt-4 max-w-xl text-lg text-fg-muted md:mx-0">{profile.title}</p>
          <div className="mt-10 flex flex-wrap justify-center gap-4 md:justify-start">
            <Button href="#projects">
              View Projects
              <FiArrowDown className="size-4" aria-hidden="true" />
            </Button>
            <Button href={profile.resume} download={profile.resumeFileName} variant="outline">
              <FiDownload className="size-4" aria-hidden="true" />
              Download Resume
            </Button>
          </div>
          <SocialLinks links={socials} className="mt-8 justify-center md:justify-start" />
        </div>
      </Grid>
    </section>
  )
}
