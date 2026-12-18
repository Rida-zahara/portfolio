import { Section } from './SectionHead'

export function Education() {
  return (
    <Section id="education" title="Education">
      <div className="edu">
        <h3>Adi Shankara Institute of Engineering and Technology, Kalady</h3>
        <p className="edu-deg">B.Tech, Computer Science and Engineering</p>
        <dl className="facts">
          <div><dt>Years</dt><dd>2023 – 2027 (expected)</dd></div>
          <div><dt>CGPA</dt><dd>8.18</dd></div>
          <div><dt>Status</dt><dd>Currently a final-year student.</dd></div>
          <div><dt>Beyond the classroom</dt><dd>Internships, technical competitions, hackathons and project exhibitions. See Experience and Achievements.</dd></div>
          <div><dt>Languages</dt><dd>English, Malayalam (native), Hindi and Tamil (elementary).</dd></div>
        </dl>
      </div>
    </Section>
  )
}
