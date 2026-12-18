import { FileText } from 'lucide-react'
import { DownloadResume, ViewResume } from './ResumeButtons'
import { useResumeAvailable } from '../hooks/useResumeAvailable'
import { profile } from '../data/profile'

export function Resume() {
  const ok = useResumeAvailable()
  return (
    <section id="resume" className="section resume" aria-labelledby="resume-title">
      <div className="wrap resume-grid">
        <div>
          <h2 id="resume-title">Resume</h2>
          <p>A one-stop summary of my education, internships, skills and projects.</p>
          <div className="btn-row"><DownloadResume /><ViewResume /></div>
        </div>
        <div className="resume-preview">
          {ok ? (
            <object data={`${profile.resumeFile}#toolbar=0&view=FitH`} type="application/pdf" aria-label="Resume preview">
              <p className="note">Your browser can&rsquo;t preview PDFs here. Use the buttons to download or open the resume.</p>
            </object>
          ) : (
            <div className="resume-empty"><FileText size={32} aria-hidden /><p>Resume preview appears here once <code>public/resume.pdf</code> is added.</p></div>
          )}
        </div>
      </div>
    </section>
  )
}
