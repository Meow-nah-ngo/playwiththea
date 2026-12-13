import {
  COMPETITIONS_LIST,
  EDUCATION_LIST,
  EXPERIENCE_LIST,
  LANGUAGES_TEXT,
  PROFILE_BIO_PARAGRAPHS,
  SOCIAL_LINKS,
} from "./profileData";

export default function ProfileBio() {
  return (
    <div className="px-1 sm:px-0 text-left">
      {/* Action & External Link Pills */}
      <div className="flex flex-wrap items-center gap-2 sm:gap-2.5 mt-2 lg:mt-6 mb-5">
        <a
          href={SOCIAL_LINKS.cvUrl}
          target="_blank"
          rel="noopener noreferrer"
          download
          className="inline-flex items-center gap-1.5 px-3.5 sm:px-4 py-2 rounded-full bg-primary text-white font-mono text-[11px] sm:text-xs tracking-wider uppercase hover:bg-secondary hover:text-secondary-foreground duration-500 transition-colors"
        >
          <span>Download CV</span>
          <span aria-hidden="true">↓</span>
        </a>

        <a
          href={SOCIAL_LINKS.github}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 px-3.5 sm:px-4 py-2 rounded-full bg-white border border-neutral-200/90 text-neutral-700 font-mono text-[11px] sm:text-xs tracking-wider uppercase hover:border-ring hover:text-neutral-950 duration-500 transition-colors"
        >
          <span>GitHub</span>
          <span aria-hidden="true">↗</span>
        </a>

        <a
          href={SOCIAL_LINKS.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 px-3.5 sm:px-4 py-2 rounded-full bg-white border border-neutral-200/90 text-neutral-700 font-mono text-[11px] sm:text-xs tracking-wider uppercase hover:border-ring hover:text-neutral-950 duration-500 transition-colors"
        >
          <span>LinkedIn</span>
          <span aria-hidden="true">↗</span>
        </a>
      </div>

      <h3 className="font-serif text-espresso italic text-2xl sm:text-3xl mb-4 sm:mb-5">
        About me
      </h3>

      <div className="space-y-3.5 text-xs sm:text-sm text-neutral-600 leading-relaxed max-w-prose">
        {PROFILE_BIO_PARAGRAPHS.map((p, idx) => (
          <p key={idx}>
            {p.before}
            {p.highlight && (
              <span className="text-foreground font-medium">{p.highlight}</span>
            )}
            {p.after}
          </p>
        ))}
      </div>

      {/* 2-Column Resume Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-6 sm:gap-y-7 mt-7 sm:mt-8 pt-6 sm:pt-7 border-t border-neutral-200/80">
        {/* Column 1: Education, Awards, Languages */}
        <div className="space-y-5 sm:space-y-6">
          <div>
            <h4 className="font-mono text-[10px] sm:text-[11px] uppercase tracking-wider text-neutral-400 mb-2">
              Education
            </h4>
            <div className="space-y-2 text-xs">
              {EDUCATION_LIST.map((edu) => (
                <div key={edu.degree}>
                  <p className="font-semibold text-neutral-800">{edu.degree}</p>
                  <p className="text-neutral-500 mt-0.5">{edu.school}</p>
                  <p className="font-mono text-[11px] text-neutral-400 mt-0.5">
                    {edu.year}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-mono text-[10px] sm:text-[11px] uppercase tracking-wider text-neutral-400 mb-2">
              Awards
            </h4>
            <div className="space-y-2.5 text-xs">
              {COMPETITIONS_LIST.map((award) => (
                <div key={award.title}>
                  <p className="font-semibold text-neutral-800">{award.title}</p>
                  <p className="text-neutral-500">{award.detail}</p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-mono text-[10px] sm:text-[11px] uppercase tracking-wider text-neutral-400 mb-1.5">
              Languages
            </h4>
            <p className="text-xs text-neutral-600">{LANGUAGES_TEXT}</p>
          </div>
        </div>

        {/* Column 2: Experience */}
        <div>
          <h4 className="font-mono text-[10px] sm:text-[11px] uppercase tracking-wider text-neutral-400 mb-2">
            Experience
          </h4>
          <div className="space-y-3.5 sm:space-y-4 text-xs">
            {EXPERIENCE_LIST.map((exp) => (
              <div key={exp.role}>
                <p className="font-semibold text-neutral-800">{exp.role}</p>
                <p className="text-neutral-500 mt-0.5">{exp.place}</p>
                <p className="font-mono text-[11px] text-neutral-400 mt-0.5">
                  {exp.period}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}