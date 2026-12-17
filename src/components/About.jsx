
function About() {
  return (
    <section
      id="about"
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
            01 / About Me
          </p>

          <h2 className="
            text-3xl
            md:text-5xl
            font-semibold
            tracking-tight
            text-[#242423]
            dark:text-[#F3F0E8]
          ">
            A little about me.
          </h2>
        </div>

        {/* Main Content */}
        <div className="
          grid
          grid-cols-1
          md:grid-cols-2
          gap-12
          lg:gap-20
          items-start
        ">

          {/* Left: Introduction */}
          <div>
            <p className="
              text-xl
              md:text-2xl
              leading-relaxed
              font-medium
              text-[#242423]
              dark:text-[#F3F0E8]
            ">
              I'm a Full-Stack Developer who enjoys
              turning ideas into practical, reliable
              web applications.
            </p>

            <p className="
              mt-6
              text-base
              leading-8
              text-[#66645C]
              dark:text-[#C5C2B9]
            ">
              I work across frontend and backend
              technologies, with an interest in building
              products that are useful, accessible and
              easy to use.
            </p>

            <p className="
              mt-5
              text-base
              leading-8
              text-[#66645C]
              dark:text-[#C5C2B9]
            ">
              During my internship at IIT Bombay (EdTech),
              I worked on backend development, REST APIs,
              database management and authentication.
              I enjoy learning new technologies and
              solving problems through code.
            </p>

            {/* Small Highlight */}
            <div className="
              mt-9
              flex items-center gap-4
              border-l-2
              border-[#77968A]
              pl-5
            ">
              <p className="
                text-sm
                leading-relaxed
                text-[#587765]
                dark:text-[#A9BDB0]
              ">
                Focused on building useful products
                and continuously growing as a developer.
              </p>
            </div>
          </div>

          {/* Right: Education and Experience */}
          <div className="
            rounded-xl
            bg-[#E9E6DC]
            dark:bg-[#292F2D]
            p-7 md:p-9
            border border-[#DDD8CB]
            dark:border-[#3B4841]
          ">

            {/* Education */}
            <div className="pb-8">
              <div className="flex items-center justify-between mb-5">
                <p className="
                  text-xs
                  tracking-[0.18em]
                  uppercase
                  text-[#587765]
                  dark:text-[#A9BDB0]
                ">
                  Education
                </p>

                <span className="
                  text-xs
                  text-[#777267]
                  dark:text-[#A9AFA8]
                ">
                  2022 – 2026
                </span>
              </div>

              <h3 className="
                text-lg
                md:text-xl
                font-semibold
                text-[#242423]
                dark:text-[#F3F0E8]
              ">
                B.Tech Computer Science
              </h3>

              <p className="
                text-sm
                mt-1
                text-[#587765]
                dark:text-[#A9BDB0]
              ">
                Artificial Intelligence & Machine Learning
              </p>

              <p className="
                text-sm
                mt-4
                leading-relaxed
                text-[#777267]
                dark:text-[#C5C2B9]
              ">
                D. Y. Patil College of Engineering
                and Technology, Kolhapur
              </p>

              {/* CGPA */}
              <p className="
                text-sm
                mt-2
                text-[#777267]
                dark:text-[#C5C2B9]
              ">
                CGPA: 8.32 / 10
              </p>
            </div>

            {/* Divider */}
            <div className="
              border-t
              border-[#D1CCBF]
              dark:border-[#45534B]
            "></div>

            {/* Experience */}
            <div className="pt-8">
              <p className="
                text-xs
                tracking-[0.18em]
                uppercase
                text-[#587765]
                dark:text-[#A9BDB0]
                mb-5
              ">
                Experience
              </p>

              <h3 className="
                text-lg
                md:text-xl
                font-semibold
                text-[#242423]
                dark:text-[#F3F0E8]
              ">
                Full-Stack Developer Intern
              </h3>

              <p className="
                text-sm
                mt-2
                text-[#587765]
                dark:text-[#A9BDB0]
              ">
                IIT Bombay (EdTech)
              </p>

              <p className="
                text-sm
                mt-3
                text-[#777267]
                dark:text-[#C5C2B9]
              ">
                June 2025 – October 2025
              </p>

              <p className="
                text-sm
                mt-4
                leading-relaxed
                text-[#777267]
                dark:text-[#C5C2B9]
              ">
                
              </p>
            </div>

          </div>
        </div>

      </div>
    </section>
  )
}

export default About
