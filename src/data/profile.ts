// Resized copy of sami_vector.png (800px WebP) so the page loads fast
import photo from '../assets/sami_vector.webp'
// Desk scene shown on tablets and larger (WebP copy of sami_vector_desk.png)
import deskPhoto from '../assets/sami_vector_desk.webp'
import resume from '../assets/resume.pdf'

export const profile = {
  greeting: 'Hello, I am',
  name: 'Redowan Billah Sami',
  shortName: 'Sami',
  title: 'Software Engineering Student & Full-Stack / AI Developer',
  // Each role carries its own article (a / an) so the sentence stays correct
  roles: ['A Software Engineer', 'An AI Enthusiast', 'A Learner', 'An Instructor'],
  photo,
  deskPhoto,
  deskPhotoAlt: 'Illustration of Redowan Billah Sami working at a laptop',
  photoAlt: 'Portrait of Redowan Billah Sami',
  resume,
  resumeFileName: 'Redowan-Billah-Sami-Resume.pdf',
  email: 'bsse1409@iit.du.ac.bd',
  /** Used in the tel: link */
  phone: '+8801818895334',
  /** Shown on the page */
  phoneDisplay: '+880 1818-895334',
  bio: [
    "I'm an undergraduate Software Engineering student at the University of Dhaka who enjoys building software that is clean on the inside and simple to use on the outside.",
    'My core is backend architecture with .NET and SQL, and I build full-stack web apps with React and Node.js on top of it.',
    "Alongside development, I research AI and LLM security, studying how language models can be attacked and how to defend them.",
    'A background in graphic design, which I also teach, gives me an eye for interfaces that look as good as they work.',
  ],
}
