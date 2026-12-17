
const skillCategories = [
  {
    title: 'Programming Languages',
    number: '01',
    skills: [
      'Java',
      'Python',
      'JavaScript',
      'SQL',
      'HTML5',
      'CSS3'
    ]
  },
  {
    title: 'Frontend Development',
    number: '02',
    skills: [
      'React.js',
      'Tailwind CSS',
      'Leaflet.js'
    ]
  },
  {
    title: 'Backend Development',
    number: '03',
    skills: [
      'Node.js',
      'Express.js',
      'Flask',
      'RESTful APIs',
      'MVC Architecture'
    ]
  },
  {
    title: 'Databases',
    number: '04',
    skills: [
      'MongoDB',
      'MySQL',
      'SQL Queries',
      'Database Design',
      'Schema Design'
    ]
  },
  {
    title: 'Core CS & Security',
    number: '05',
    skills: [
      'Data Structures',
      'OOP',
      'JWT Authentication',
      'Authentication & Authorization',
      'API Security',
      'Software Debugging'
    ]
  },
  {
    title: 'Tools & Practices',
    number: '06',
    skills: [
      'Git',
      'GitHub',
      'Postman',
      'Docker (Basic)',
      'Agile Methodology',
      'gTTS'
    ]
  }
]

function Skills() {
  return (
    <section
      id="skills"
      className="
        bg-[#E5EBE5]
        dark:bg-[#29342F]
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
            04 / Technical Skills
          </p>

          <h2 className="
            text-3xl
            md:text-5xl
            font-semibold
            tracking-tight
            text-[#242423]
            dark:text-[#F3F0E8]
          ">
            Tools I work with.
          </h2>

          <p className="
            mt-5
            max-w-xl
            text-sm
            md:text-base
            leading-relaxed
            text-[#66645C]
            dark:text-[#C5C2B9]
          ">
            Technologies, frameworks and tools I use to
            build full-stack applications, develop backend
            systems and solve real-world problems.
          </p>

        </div>

        {/* Skill Categories */}
        <div className="
          grid
          grid-cols-1
          md:grid-cols-2
          gap-6
        ">

          {skillCategories.map((category) => (
            <article
              key={category.number}
              className="
                group
                bg-[#F3F0E8]
                dark:bg-[#202824]
                border
                border-[#D5DED4]
                dark:border-[#3B4841]
                rounded-xl
                p-7 md:p-8
                transition-all
                duration-300
                hover:-translate-y-1
                hover:shadow-lg
              "
            >

              {/* Category Heading */}
              <div className="
                flex
                items-center
                justify-between
                mb-8
              ">

                <div>
                  <p className="
                    text-xs
                    tracking-[0.16em]
                    uppercase
                    text-[#587765]
                    dark:text-[#A9BDB0]
                    mb-3
                  ">
                    Skill Category
                  </p>

                  <h3 className="
                    text-xl
                    font-semibold
                    tracking-tight
                    text-[#242423]
                    dark:text-[#F3F0E8]
                  ">
                    {category.title}
                  </h3>
                </div>

                <span className="
                  w-11
                  h-11
                  rounded-full
                  flex
                  items-center
                  justify-center
                  bg-[#DCE5DF]
                  dark:bg-[#35443C]
                  text-sm
                  font-medium
                  text-[#456351]
                  dark:text-[#C2D5C8]
                ">
                  {category.number}
                </span>

              </div>

              {/* Skills */}
              <div className="
                flex
                flex-wrap
                gap-2.5
              ">

                {category.skills.map((skill) => (
                  <span
                    key={skill}
                    className="
                      px-3.5
                      py-2.5
                      rounded-md
                      bg-[#E9E6DC]
                      dark:bg-[#303D36]
                      border
                      border-[#D8D2C6]
                      dark:border-[#45534B]
                      text-sm
                      text-[#55534D]
                      dark:text-[#D0D8D0]
                      transition-all
                      duration-300
                      hover:border-[#77968A]
                      hover:text-[#456351]
                      dark:hover:text-[#C2D5C8]
                    "
                  >
                    {skill}
                  </span>
                ))}

              </div>

            </article>
          ))}

        </div>

        {/* Bottom Note */}
        <div className="
          mt-12
          pt-6
          border-t
          border-[#C8D4C9]
          dark:border-[#45534B]
        ">
          <p className="
            text-xs
            tracking-wide
            text-[#777267]
            dark:text-[#A9AFA8]
          ">
            Always learning. Always building. Always improving.
          </p>
        </div>

      </div>
    </section>
  )
}

export default Skills
