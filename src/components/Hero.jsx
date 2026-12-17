
function Hero() {
  return (
    <section
      id="home"
      className="
        max-w-6xl mx-auto
        px-6
        pt-20 pb-16
      "
    >

      <div className="
        grid
        grid-cols-1
        md:grid-cols-2
        gap-12
        lg:gap-16
        items-center
      ">

        {/* Left Side: Introduction */}
        <div className="relative">

          {/* Professional Label */}
          <div className="
            flex items-center gap-3
            mb-8
          ">
            <p className="
              text-xs
              tracking-[0.25em]
              uppercase
              font-medium
              text-[#55534D]
              dark:text-[#C5C2B9]
            ">
              Software Engineer
            </p>

            <span className="
              w-10 h-px
              bg-[#77968A]
            "></span>
          </div>

          {/* Main Heading */}
          <h1 className="
            text-4xl
            md:text-5xl
            lg:text-6xl
            font-semibold
            tracking-tight
            leading-[1.15]
            text-[#242423]
            dark:text-[#F3F0E8]
          ">
            I build web applications that
            <span className="
              block
              text-[#587765]
              dark:text-[#A9BDB0]
            ">
              solve real problems.
            </span>
          </h1>

          {/* Introduction */}
          <p className="
            mt-7
            text-base
            md:text-lg
            leading-relaxed
            text-[#55534D]
            dark:text-[#C5C2B9]
            max-w-lg
          ">
            I'm a Full-Stack Developer passionate about
            building useful products, developing reliable
            backend systems and exploring technologies
            that turn ideas into reality.
          </p>

          {/* Availability */}
          <div className="
            flex items-center gap-3
            mt-7
          ">
            <span className="
              w-2.5 h-2.5
              rounded-full
              bg-[#22C55E]
              shadow-[0_0_10px_rgba(34,197,94,0.8)]
              animate-pulse
            "></span>

            <p className="
              text-sm
              font-medium
              text-[#15803D]
              dark:text-[#86EFAC]
            ">
              Open to opportunities
            </p>
          </div>

          {/* Action Buttons */}
          <div className="
            flex flex-wrap
            items-center
            gap-4
            mt-9
          ">

            <a
              href="#projects"
              className="
                px-6 py-3
                bg-[#587765]
                dark:bg-[#A9BDB0]
                text-white
                dark:text-[#202824]
                rounded-md
                text-sm font-medium
                hover:bg-[#456351]
                dark:hover:bg-[#BDD0C4]
                transition-colors duration-300
              "
            >
              View Projects ↗
            </a>

            <a
              href="/Rohit_Patil_Resume.pdf"
              download
              className="
                px-6 py-3
                border border-[#A9BDB0]
                dark:border-[#587765]
                text-[#242423]
                dark:text-[#F3F0E8]
                rounded-md
                text-sm font-medium
                hover:bg-[#E5EBE5]
                dark:hover:bg-[#303D36]
                transition-colors duration-300
              "
            >
              Download Resume ↓
            </a>

          </div>

          {/* Technology Identity */}
          <div className="
            flex items-center gap-3
            mt-9
            text-xs
            tracking-wide
            text-[#777267]
            dark:text-[#A9BDB0]
          ">
            <span>React</span>
            <span className="text-[#A9BDB0]">/</span>
            <span>Node.js</span>
            <span className="text-[#A9BDB0]">/</span>
            <span>Java</span>
          </div>

        </div>

        {/* Right Side: Profile Composition */}
        <div className="
          flex justify-center
          md:justify-end
        ">

          <div className="
            relative
            w-full
            max-w-md
          ">

            {/* Decorative Circle */}
            <div className="
              absolute
              w-[85%]
              aspect-square
              rounded-full
              border
              border-[#A9BDB0]
              top-1/2
              left-1/2
              -translate-x-1/2
              -translate-y-1/2
            "></div>

            {/* Profile Photo */}
            <div className="
              relative
              w-[88%]
              mx-auto
              aspect-[4/5]
              overflow-hidden
              rounded-t-[48%]
              rounded-b-lg
              bg-[#E5E7DE]
              dark:bg-[#303D36]
              border
              border-[#D8D2C6]
              dark:border-[#45574C]
              flex items-center
              justify-center
            ">

              <img
                src="/images/me.png"
                alt="Rohit Patil - Full Stack Developer"
                className="
                  w-full
                  h-full
                  object-cover
                  object-center
                "
              />

            </div>

            {/* Floating Technology Label */}
            <div className="
              absolute
              bottom-8
              left-1/2
              -translate-x-1/2
              whitespace-nowrap
              px-5 py-3
              rounded-full
              bg-[#F3F0E8]
              dark:bg-[#35443C]
              border
              border-[#D8D2C6]
              dark:border-[#52675A]
              shadow-lg
              text-xs
              text-[#242423]
              dark:text-[#F3F0E8]
            ">
              Full-Stack Development · AI · Automation
            </div>

          </div>

        </div>

      </div>

      {/* Bottom Editorial Divider */}
      <div className="
        mt-20
        pt-5
        border-t
        border-[#D8D2C6]
        dark:border-[#45574C]
        flex justify-between
        flex-wrap gap-3
      ">
        <p className="
          text-xs tracking-widest
          text-[#777267]
          dark:text-[#A9BDB0]
        ">
          FULL-STACK DEVELOPMENT
        </p>

        <a
          href="#about"
          className="
            text-xs tracking-widest
            text-[#587765]
            dark:text-[#A9BDB0]
            hover:underline
            underline-offset-4
          "
        >
          SCROLL TO EXPLORE ↓
        </a>
      </div>

    </section>
  )
}

export default Hero
