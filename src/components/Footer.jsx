
function Footer() {

  const footerLinks = [
    {
      name: 'GitHub',
      url: 'https://github.com/Rohitpatil34',
      icon: (
        <svg
          viewBox="0 0 24 24"
          className="w-6 h-6"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.1.79-.25.79-.56v-2.1c-3.2.7-3.87-1.36-3.87-1.36-.53-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.71.08-.71 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.71 1.26 3.37.96.1-.75.4-1.26.73-1.55-2.56-.29-5.25-1.28-5.25-5.69 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.47.11-3.06 0 0 .97-.31 3.17 1.18a11.03 11.03 0 0 1 5.77 0c2.2-1.49 3.16-1.18 3.16-1.18.63 1.59.24 2.77.12 3.06.74.81 1.18 1.84 1.18 3.1 0 4.42-2.7 5.39-5.27 5.68.42.36.78 1.06.78 2.14v3.18c0 .31.21.67.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
        </svg>
      )
    },
    {
      name: 'LinkedIn',
      url: 'https://linkedin.com/in/rohit-patil-425867250',
      icon: (
        <svg
          viewBox="0 0 24 24"
          className="w-6 h-6"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M20.45 2H3.55C2.69 2 2 2.68 2 3.52v16.96c0 .84.69 1.52 1.55 1.52h16.9c.86 0 1.55-.68 1.55-1.52V3.52c0-.84-.69-1.52-1.55-1.52ZM7.93 18.34H4.96V9.02h2.97v9.32ZM6.44 7.75a1.72 1.72 0 1 1 0-3.44 1.72 1.72 0 0 1 0 3.44Zm12 10.59h-2.97v-4.53c0-1.08-.02-2.47-1.5-2.47-1.5 0-1.73 1.17-1.73 2.39v4.61H9.27V9.02h2.85v1.27h.04c.4-.75 1.37-1.54 2.82-1.54 3.01 0 3.56 1.98 3.56 4.56v5.03Z" />
        </svg>
      )
    },
    {
      name: 'Email',
      url: 'mailto:rohit5003patil@gmail.com',
      icon: (
        <svg
          viewBox="0 0 24 24"
          className="w-6 h-6"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <rect x="3" y="5" width="18" height="14" rx="2" />
          <path d="m3 7 9 6 9-6" />
        </svg>
      )
    }
  ]

  const currentYear = new Date().getFullYear()

  return (
    <footer className="
      bg-[#242423]
      dark:bg-[#171D1A]
      text-[#F3F0E8]
      transition-colors duration-500
    ">

      <div className="
        max-w-6xl mx-auto
        px-6
        py-14
      ">

        {/* Footer Main Content */}
        <div className="
          flex
          flex-col
          md:flex-row
          justify-between
          items-start
          gap-12
        ">

          {/* Brand */}
          <div className="max-w-md">

            <a
              href="#home"
              className="
                text-2xl
                font-semibold
                tracking-tight
                hover:text-[#A9BDB0]
                transition-colors duration-300
              "
            >
              Rohit Patil.
            </a>

            <p className="
              mt-5
              max-w-sm
              text-sm
              leading-7
              text-[#C5C2B9]
            ">
              Full-Stack Developer passionate about
              building useful products through code,
              creativity and continuous learning.
            </p>

            <p className="
              mt-5
              text-xs
              tracking-widest
              uppercase
              text-[#A9BDB0]
            ">
              Let's connect and build something meaningful.
            </p>

          </div>

          {/* Social Links */}
          <div>

            <h3 className="
              text-xs
              font-semibold
              tracking-[0.18em]
              uppercase
              text-[#A9BDB0]
              mb-6
            ">
              Connect with me
            </h3>

            <div className="flex items-center gap-4">

              {footerLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.url}
                  target={
                    link.name === 'Email'
                      ? undefined
                      : '_blank'
                  }
                  rel={
                    link.name === 'Email'
                      ? undefined
                      : 'noopener noreferrer'
                  }
                  aria-label={link.name}
                  title={link.name}
                  className={`
                    w-12
                    h-12
                    rounded-full
                    flex
                    items-center
                    justify-center
                    bg-[#353B36]
                    dark:bg-[#29342F]
                    border
                    border-[#555E56]
                    dark:border-[#45534B]
                    transition-all
                    duration-300
                    hover:-translate-y-1
                    hover:bg-[#45534B]
                    dark:hover:bg-[#35443C]
                    ${
                      link.name === 'GitHub'
                        ? 'text-[#F3F0E8] dark:text-white'
                        : link.name === 'LinkedIn'
                          ? 'text-[#70A9E8]'
                          : 'text-[#A9BDB0]'
                    }
                  `}
                >
                  {link.icon}
                </a>
              ))}

            </div>

            <p className="
              mt-4
              text-xs
              text-[#A9A59B]
            ">
              GitHub · LinkedIn · Email
            </p>

          </div>

        </div>

        {/* Footer Bottom */}
        <div className="
          border-t
          border-[#55534D]
          dark:border-[#35443C]
          mt-14
          pt-7
          flex
          flex-col
          md:flex-row
          justify-between
          items-start
          md:items-center
          gap-5
        ">

          <p className="
            text-xs
            text-[#A9A59B]
          ">
            © {currentYear} Rohit Patil. All rights reserved.
          </p>

          <a
            href="#home"
            className="
              text-sm
              text-[#F3F0E8]
              hover:text-[#A9BDB0]
              transition-colors duration-300
            "
          >
            Back to top ↑
          </a>

        </div>

      </div>

    </footer>
  )
}

export default Footer
