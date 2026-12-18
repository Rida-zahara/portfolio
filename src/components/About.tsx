import { Section } from './SectionHead'
import { DownloadResume } from './ResumeButtons'

const interests = ['Software development', 'Artificial Intelligence', 'Machine Learning', 'Natural language processing', 'Generative AI', 'Data analytics', 'Application development']

export function About() {
  return (
    <Section id="about" title="About" intro="A student engineer who likes shipping things that work.">
      <div className="about">
        <p className="lead">
          I am Rida Zahara N, a Computer Science and Engineering student passionate about software development, Artificial Intelligence, Machine Learning, and emerging technologies.
        </p>
        <p>
          My interests lie in building practical applications that solve real-world problems. Through academic projects, internships, technical competitions, and independent development, I have explored machine learning, data analytics, natural language processing, generative AI, and application development.
        </p>
        <p>
          I enjoy learning new technologies, experimenting with innovative ideas, collaborating with teams, and transforming concepts into working solutions.
        </p>
        <blockquote>I believe technology becomes meaningful when it creates genuine value for people.</blockquote>
        <dl className="facts">
          <div><dt>Education</dt><dd>B.Tech Computer Science and Engineering (2023 – 2027, expected), Adi Shankara Institute of Engineering and Technology. CGPA 8.18.</dd></div>
          <div><dt>Career interests</dt><dd>Software development, AI/ML engineering, data science. Open to internships and entry-level roles.</dd></div>
          <div><dt>How I learn</dt><dd>By building: read, prototype, test, then refine.</dd></div>
        </dl>
        <ul className="chips" aria-label="Technical interests">{interests.map((i) => <li key={i}>{i}</li>)}</ul>
        <div className="btn-row"><DownloadResume className="btn btn-line" /></div>
      </div>
    </Section>
  )
}
