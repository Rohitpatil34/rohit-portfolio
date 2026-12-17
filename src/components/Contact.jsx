
import { useState } from 'react'
import emailjs from '@emailjs/browser'

function Contact() {

  // Store the values entered by the visitor
  const [formData, setFormData] = useState({
    from_name: '',
    from_email: '',
    subject: '',
    message: ''
  })

  // Track whether the form is being submitted
  const [loading, setLoading] = useState(false)

  // Store success or error messages
  const [status, setStatus] = useState({
    type: '',
    message: ''
  })

  // Update form data whenever the visitor types
  const handleChange = (event) => {
    const { name, value } = event.target

    setFormData((previousData) => ({
      ...previousData,
      [name]: value
    }))
  }

  // Submit the form through EmailJS
  const handleSubmit = async (event) => {
    event.preventDefault()

    setLoading(true)

    setStatus({
      type: '',
      message: ''
    })

    try {
      const serviceId =
        import.meta.env.VITE_EMAILJS_SERVICE_ID

      const templateId =
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID

      const publicKey =
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY

      if (!serviceId || !templateId || !publicKey) {
        throw new Error(
          'EmailJS configuration is missing. Check your .env file.'
        )
      }

      await emailjs.send(
        serviceId,
        templateId,
        formData,
        publicKey
      )

      setStatus({
        type: 'success',
        message: 'Your message has been sent successfully!'
      })

      // Clear the form after successful submission
      setFormData({
        from_name: '',
        from_email: '',
        subject: '',
        message: ''
      })

    } catch (error) {

      console.error('Email sending failed:', error)

      setStatus({
        type: 'error',
        message: 'Unable to send your message. Please try again.'
      })

    } finally {
      setLoading(false)
    }
  }

  const inputClasses = `
    w-full
    px-4 py-3.5
    rounded-lg
    border
    border-[#D8D2C6]
    dark:border-[#45534B]
    bg-[#F8F6F0]
    dark:bg-[#303D36]
    text-[#242423]
    dark:text-[#F3F0E8]
    placeholder:text-[#99958A]
    dark:placeholder:text-[#A9AFA8]
    outline-none
    focus:border-[#77968A]
    focus:ring-2
    focus:ring-[#77968A]/20
    transition-all duration-300
  `

  const labelClasses = `
    block
    text-sm
    font-medium
    text-[#55534D]
    dark:text-[#D5DDD5]
    mb-2.5
  `

  return (
    <section
      id="contact"
      className="
        bg-[#354F40]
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
            text-[#C2D5C8]
            mb-5
          ">
            05 / Get In Touch
          </p>

          <h2 className="
            text-3xl
            md:text-5xl
            lg:text-6xl
            font-semibold
            tracking-tight
            leading-tight
            text-[#F3F0E8]
          ">
            Let's build something
            <span className="block text-[#A9BDB0]">
              together.
            </span>
          </h2>

          <p className="
            mt-6
            max-w-xl
            text-base
            leading-relaxed
            text-[#D0D8D0]
          ">
            Have a project in mind, an opportunity to discuss,
            or just want to connect? I'd love to hear from you.
          </p>

        </div>

        {/* Contact Layout */}
        <div className="
          grid
          grid-cols-1
          md:grid-cols-[0.8fr_1.2fr]
          gap-10
          lg:gap-16
          items-start
        ">

          {/* Left: Contact Information */}
          <div className="pt-2">

            {/* Email */}
            <div className="
              border-t
              border-[#789080]
              dark:border-[#45534B]
              pt-6
            ">
              <p className="
                text-xs
                tracking-[0.18em]
                uppercase
                text-[#A9BDB0]
                mb-3
              ">
                Email
              </p>

              <a
                href="mailto:rohit5003patil@gmail.com"
                className="
                  text-base
                  md:text-lg
                  text-[#F3F0E8]
                  hover:text-[#A9BDB0]
                  transition-colors
                  break-all
                "
              >
                rohit5003patil@gmail.com
              </a>
            </div>

            {/* Availability */}
            <div className="
              border-t
              border-[#789080]
              dark:border-[#45534B]
              mt-9
              pt-6
            ">
              <p className="
                text-xs
                tracking-[0.18em]
                uppercase
                text-[#A9BDB0]
                mb-3
              ">
                Availability
              </p>

              <div className="flex items-center gap-3">
                <span className="
                  w-2
                  h-2
                  rounded-full
                  bg-[#A9BDB0]
                  shadow-[0_0_0_4px_rgba(169,189,176,0.15)]
                "></span>

                <p className="
                  text-base
                  text-[#F3F0E8]
                ">
                  Open to opportunities
                </p>
              </div>
            </div>

            {/* Location */}
            <div className="
              border-t
              border-[#789080]
              dark:border-[#45534B]
              mt-9
              pt-6
            ">
              <p className="
                text-xs
                tracking-[0.18em]
                uppercase
                text-[#A9BDB0]
                mb-3
              ">
                Location
              </p>

              <p className="
                text-base
                text-[#F3F0E8]
              ">
                Bengaluru, Karnataka
              </p>
            </div>

            {/* Contact Message */}
            <div className="
              mt-12
              p-5
              rounded-lg
              bg-[#456351]
              dark:bg-[#29342F]
              border
              border-[#789080]
              dark:border-[#45534B]
            ">
              <p className="
                text-sm
                leading-relaxed
                text-[#E0E8E0]
              ">
                Whether it's a development opportunity,
                collaboration or a simple conversation,
                feel free to reach out.
              </p>
            </div>

          </div>

          {/* Right: Contact Form */}
          <div className="
            bg-[#F3F0E8]
            dark:bg-[#292F2D]
            rounded-xl
            p-6
            md:p-9
            border
            border-[#DDD8CB]
            dark:border-[#3B4841]
            shadow-xl
          ">

            <div className="mb-8">
              <h3 className="
                text-xl
                font-semibold
                text-[#242423]
                dark:text-[#F3F0E8]
              ">
                Send me a message
              </h3>

              <p className="
                mt-2
                text-sm
                text-[#777267]
                dark:text-[#A9AFA8]
              ">
                Fill in the details below and I'll get back to you.
              </p>
            </div>

            <form
              onSubmit={handleSubmit}
              className="flex flex-col gap-5"
            >

              {/* Name */}
              <div>
                <label
                  htmlFor="from_name"
                  className={labelClasses}
                >
                  Your name
                </label>

                <input
                  type="text"
                  id="from_name"
                  name="from_name"
                  value={formData.from_name}
                  onChange={handleChange}
                  placeholder="Enter your name"
                  required
                  maxLength={100}
                  className={inputClasses}
                />
              </div>

              {/* Email */}
              <div>
                <label
                  htmlFor="from_email"
                  className={labelClasses}
                >
                  Your email
                </label>

                <input
                  type="email"
                  id="from_email"
                  name="from_email"
                  value={formData.from_email}
                  onChange={handleChange}
                  placeholder="Enter your email"
                  required
                  maxLength={254}
                  className={inputClasses}
                />
              </div>

              {/* Subject */}
              <div>
                <label
                  htmlFor="subject"
                  className={labelClasses}
                >
                  Subject
                </label>

                <input
                  type="text"
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="What is this about?"
                  required
                  maxLength={150}
                  className={inputClasses}
                />
              </div>

              {/* Message */}
              <div>
                <label
                  htmlFor="message"
                  className={labelClasses}
                >
                  Message
                </label>

                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Write your message..."
                  required
                  maxLength={3000}
                  rows={5}
                  className={`
                    ${inputClasses}
                    resize-y
                  `}
                />
              </div>

              {/* Success or Error Message */}
              {status.message && (
                <p
                  role="status"
                  aria-live="polite"
                  className={
                    status.type === 'success'
                      ? 'text-sm text-green-700 dark:text-green-400'
                      : 'text-sm text-red-700 dark:text-red-400'
                  }
                >
                  {status.message}
                </p>
              )}

              {/* Submit Button */}
              <button
                type="submit"
                disabled={loading}
                className="
                  w-full
                  px-6 py-4
                  bg-[#587765]
                  dark:bg-[#A9BDB0]
                  text-white
                  dark:text-[#202824]
                  rounded-lg
                  text-sm
                  font-semibold
                  hover:bg-[#456351]
                  dark:hover:bg-[#BDD0C4]
                  disabled:opacity-50
                  disabled:cursor-not-allowed
                  transition-all duration-300
                "
              >
                {loading ? 'Sending...' : 'Send Message ↗'}
              </button>

            </form>
          </div>

        </div>

        {/* Bottom Decoration */}
        <div className="
          mt-16
          pt-6
          border-t
          border-[#789080]
          dark:border-[#45534B]
          flex
          flex-wrap
          justify-between
          gap-3
        ">
          <p className="
            text-xs
            tracking-widest
            text-[#C2D5C8]
          ">
            THANK YOU FOR VISITING
          </p>

          <a
            href="#home"
            className="
              text-xs
              tracking-widest
              text-[#F3F0E8]
              hover:text-[#A9BDB0]
              transition-colors
            "
          >
            BACK TO TOP ↑
          </a>
        </div>

      </div>
    </section>
  )
}

export default Contact
