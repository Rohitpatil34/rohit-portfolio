
function Experience() {
  const responsibilities = [
    'Developed and enhanced backend modules and RESTful API endpoints using Node.js and Express.',
    'Designed and managed MongoDB and SQL database schemas.',
    'Implemented JWT-based authentication and authorization.',
    'Tested REST API endpoints using Postman to identify and debug defects.',
    'Collaborated with developers in a distributed Agile team using Git and GitHub.'
  ]

  const technologies = [
    'React.js',
    'Node.js',
    'Express.js',
    'MongoDB',
    'SQL',
    'JWT',
    'Postman',
    'Git',
    'GitHub'
  ]

  return (
    <section
      id="experience"
      className="
        bg-[#E5EBE5]
        dark:bg-[#29342F]
        py-24 md:py-28
        transition-colors duration-500
      "
    >
      <div className="max-w-6xl mx-auto px-6">

        {/* Section Heading */}
        <div className="mb-16">
          <p className="
            text-xs
            tracking-[0.2em]
            uppercase
            text-[#587765]
            dark:text-[#A9BDB0]
            mb-4
          ">
            02 / Experience
          </p>

          <h2 className="
            text-3xl
            md:text-5xl
            font-semibold
            tracking-tight
            text-[#242423]
            dark:text-[#F3F0E8]
          ">
            Where I've worked.
          </h2>

          <p className="
            mt-5
            text-base
            leading-relaxed
            max-w-xl
            text-[#66645C]
            dark:text-[#C5C2B9]
          ">
            My professional journey, the work I've
            contributed to and the technologies I've
            worked with.
          </p>
        </div>

        {/* Timeline Layout */}
        <div className="
          relative
          grid
          grid-cols-1
          md:grid-cols-[0.8fr_1.2fr]
          gap-10
          md:gap-16
        ">

          {/* Timeline Line */}
          <div className="
            hidden
            md:block
            absolute
            left-[calc(40%-0.5rem)]
            top-0
            bottom-0
            w-px
            bg-[#B9C9BC]
            dark:bg-[#52675A]
          "></div>

          {/* Left: Role Information */}
          <div className="relative md:pr-8">

            {/* Timeline Marker */}
            <div className="
              hidden
              md:block
              absolute
              -right-[calc(20%+0.5rem)]
              top-1
              w-4
              h-4
              rounded-full
              bg-[#587765]
              dark:bg-[#A9BDB0]
              border-4
              border-[#E5EBE5]
              dark:border-[#29342F]
              z-10
            "></div>

            <p className="
              text-xs
              tracking-[0.18em]
              uppercase
              text-[#587765]
              dark:text-[#A9BDB0]
            ">
              June 2025 — October 2025
            </p>

            <h3 className="
              text-2xl
              md:text-3xl
              font-semibold
              mt-6
              text-[#242423]
              dark:text-[#F3F0E8]
            ">
              IIT Bombay
            </h3>

            <p className="
              mt-3
              text-base
              font-medium
              text-[#587765]
              dark:text-[#A9BDB0]
            ">
              Full-Stack Developer Intern
            </p>

            <p className="
              mt-2
              text-sm
              text-[#777267]
              dark:text-[#C5C2B9]
            ">
              Remote · EdTech
            </p>

            {/* Internship Label */}
            <div className="
              inline-flex
              items-center
              gap-2
              mt-7
              px-4 py-2
              rounded-full
              bg-[#D5E1D7]
              dark:bg-[#35443C]
              border
              border-[#C2D2C4]
              dark:border-[#52675A]
            ">
              <span className="
                w-1.5 h-1.5
                rounded-full
                bg-[#587765]
                dark:bg-[#A9BDB0]
              "></span>

              <span className="
                text-xs
                text-[#456351]
                dark:text-[#D5E5D9]
              ">
                Internship
              </span>
            </div>

          </div>

          {/* Right: Responsibilities */}
          <div className="
            rounded-xl
            bg-[#F3F0E8]
            dark:bg-[#202824]
            border
            border-[#D5DED4]
            dark:border-[#3B4841]
            p-7 md:p-9
            shadow-sm
          ">

            <h4 className="
              text-xs
              font-semibold
              uppercase
              tracking-[0.18em]
              text-[#587765]
              dark:text-[#A9BDB0]
              mb-8
            ">
              What I worked on
            </h4>

            <ul className="space-y-6">

              {responsibilities.map((item, index) => (
                <li
                  key={index}
                  className="
                    flex
                    items-start
                    gap-4
                    text-sm
                    md:text-base
                    leading-relaxed
                    text-[#55534D]
                    dark:text-[#C5C2B9]
                    group
                  "
                >
                  <span className="
                    mt-1
                    flex
                    items-center
                    justify-center
                    w-6
                    h-6
                    shrink-0
                    rounded-full
                    bg-[#DCE5DF]
                    dark:bg-[#35443C]
                    text-xs
                    font-medium
                    text-[#456351]
                    dark:text-[#C2D5C8]
                  ">
                    {String(index + 1).padStart(2, '0')}
                  </span>

                  <span>{item}</span>
                </li>
              ))}

            </ul>

            {/* Technologies */}
            <div className="
              mt-10
              pt-7
              border-t
              border-[#D8D2C6]
              dark:border-[#45534B]
            ">

              <h4 className="
                text-xs
                tracking-[0.18em]
                uppercase
                text-[#587765]
                dark:text-[#A9BDB0]
                mb-5
              ">
                Technologies used
              </h4>

              <div className="flex flex-wrap gap-2">

                {technologies.map((tech) => (
                  <span
                    key={tech}
                    className="
                      px-3 py-2
                      text-xs
                      rounded-md
                      bg-[#E9E6DC]
                      dark:bg-[#303D36]
                      border
                      border-[#D8D2C6]
                      dark:border-[#45534B]
                      text-[#55534D]
                      dark:text-[#C5C2B9]
                      hover:border-[#77968A]
                      dark:hover:border-[#77968A]
                      transition-colors duration-300
                    "
                  >
                    {tech}
                  </span>
                ))}

              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  )
}

export default Experience
