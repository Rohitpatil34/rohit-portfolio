
const projects = [
  {
    number: '01',
    category: 'CAREER TECHNOLOGY',
    name: 'JobSensei',
    subtitle: 'Smart Career Navigator',
    description:
      'An AI-powered career platform that helps users analyse resumes, practise interview simulations and discover suitable job roles.',
    technologies: [
      'React.js',
      'Tailwind CSS',
      'Flask',
      'Node.js',
      'Express.js',
      'MongoDB',
      'JWT'
    ],
    image: '/images/jobsensei.png',
    github: 'https://github.com/Rohitpatil34/Jobsensai'
  },
  {
    number: '02',
    category: 'SAFETY & SECURITY',
    name: 'RideShield',
    subtitle: 'Bike Theft Protection',
    description:
      'A platform that visualizes crime data through interactive maps, helping users explore bike theft hotspots and incident information.',
    technologies: [
      'React.js',
      'Tailwind CSS',
      'Flask',
      'Leaflet.js',
      'MongoDB'
    ],
    image: '/images/rideshield.png',
    github: 'https://github.com/Ashana2004/Rideshield'
  },
  {
    number: '03',
    category: 'AI & ACCESSIBILITY',
    name: 'VoiceLens',
    subtitle: 'Image Captioning to Speech',
    description:
      'An application that converts image captions into speech, making visual information easier to access through audio.',
    technologies: [
      'Python',
      'HTML',
      'CSS',
      'JavaScript',
      'gTTS'
    ],
    image: '/images/voicelens.png',
    github: 'https://github.com/Rohitpatil34/VoiceLens'
  }
]

function Projects() {
  return (
    <section
      id="projects"
      className="
        bg-[#F3F0E8]
        dark:bg-[#202824]
        py-24 md:py-28
        transition-colors duration-500
      "
    >
      <div className="max-w-6xl mx-auto px-6">

        {/* Section Heading */}
        <div className="mb-14">

          <p className="
            text-xs
            tracking-[0.2em]
            uppercase
            text-[#587765]
            dark:text-[#A9BDB0]
            mb-4
          ">
            03 / Selected Work
          </p>

          <div className="
            flex
            flex-col
            md:flex-row
            md:items-end
            md:justify-between
            gap-5
          ">

            <h2 className="
              text-3xl
              md:text-5xl
              font-semibold
              tracking-tight
              text-[#242423]
              dark:text-[#F3F0E8]
            ">
              Things I've built.
            </h2>

            <p className="
              max-w-md
              text-sm
              md:text-base
              leading-relaxed
              text-[#777267]
              dark:text-[#C5C2B9]
            ">
              A selection of projects exploring full-stack
              development, artificial intelligence and
              practical problem-solving.
            </p>

          </div>
        </div>

        {/* Project Cards */}
        <div className="
          grid
          grid-cols-1
          md:grid-cols-2
          lg:grid-cols-3
          gap-7
          lg:gap-6
          items-stretch
        ">

          {projects.map((project) => (
            <article
              key={project.number}
              className="
                group
                flex
                flex-col
                rounded-xl
                overflow-hidden
                bg-[#EAE7DE]
                dark:bg-[#292F2D]
                border
                border-[#DDD8CB]
                dark:border-[#3B4841]
                transition-all
                duration-300
                hover:-translate-y-1
                hover:shadow-xl
              "
            >

              {/* Project Image */}
              <div className="
                aspect-[16/10]
                w-full
                overflow-hidden
                bg-[#E4E0D7]
                dark:bg-[#353D39]
              ">
                <img
                  src={project.image}
                  alt={`${project.name} project illustration`}
                  loading="lazy"
                  className="
                    w-full
                    h-full
                    object-cover
                    object-center
                    transition-transform
                    duration-700
                    group-hover:scale-105
                  "
                />
              </div>

              {/* Project Information */}
              <div className="
                flex
                flex-col
                flex-1
                p-6
              ">

                {/* Number and Category */}
                <div className="
                  flex
                  items-center
                  justify-between
                  gap-2
                  mb-5
                ">

                  <p className="
                    text-[10px]
                    md:text-xs
                    tracking-[0.12em]
                    uppercase
                    text-[#587765]
                    dark:text-[#A9BDB0]
                  ">
                    {project.category}
                  </p>

                  <span className="
                    text-xs
                    font-medium
                    text-[#777267]
                    dark:text-[#A9AFA8]
                  ">
                    {project.number}
                  </span>

                </div>

                {/* Name */}
                <h3 className="
                  text-2xl
                  font-semibold
                  tracking-tight
                  text-[#242423]
                  dark:text-[#F3F0E8]
                  group-hover:text-[#587765]
                  dark:group-hover:text-[#A9BDB0]
                  transition-colors duration-300
                ">
                  {project.name}
                </h3>

                <p className="
                  mt-1
                  text-sm
                  text-[#587765]
                  dark:text-[#A9BDB0]
                ">
                  {project.subtitle}
                </p>

                {/* Description */}
                <p className="
                  mt-5
                  text-sm
                  leading-7
                  text-[#66645C]
                  dark:text-[#C5C2B9]
                ">
                  {project.description}
                </p>

                {/* Technologies */}
                <div className="
                  flex
                  flex-wrap
                  gap-2
                  mt-6
                ">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="
                        px-2.5
                        py-1.5
                        text-[11px]
                        rounded-md
                        bg-[#F3F0E8]
                        dark:bg-[#35443C]
                        border
                        border-[#D8D2C6]
                        dark:border-[#45534B]
                        text-[#55534D]
                        dark:text-[#D0D8D0]
                      "
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* GitHub Link Only */}
                <div className="
                  flex
                  items-center
                  mt-auto
                  pt-7
                  border-t
                  border-[#D8D2C6]
                  dark:border-[#45534B]
                  mt-7
                ">

                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`View ${project.name} source code on GitHub`}
                    className="
                      inline-flex
                      items-center
                      gap-2
                      text-sm
                      font-medium
                      text-[#354F40]
                      dark:text-[#A9BDB0]
                      hover:underline
                      underline-offset-4
                      transition-colors
                    "
                  >
                    GitHub
                    <span aria-hidden="true">↗</span>
                  </a>

                </div>

              </div>
            </article>
          ))}

        </div>

        {/* Bottom Note */}
        <div className="
          mt-12
          pt-6
          border-t
          border-[#D8D2C6]
          dark:border-[#45534B]
        ">
          <p className="
            text-xs
            tracking-wide
            text-[#777267]
            dark:text-[#A9AFA8]
          ">
            A collection of ideas, experiments and
            solutions built through code.
          </p>
        </div>

      </div>
    </section>
  )
}

export default Projects
