import "./contact.css";
import { useState } from "react";
import emailjs from "@emailjs/browser";
import toast from "react-hot-toast";
import Reveal from "../common/Reveal";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      await emailjs.send(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        {
          name: formData.name,
          email: formData.email,
          message: formData.message,
        },
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY
      );

      toast.success("Message sent successfully!");
      setFormData({
        name: "",
        email: "",
        message: "",
      });
    } catch (error) {
      console.error(error);
      toast.error("Failed to send message.");
    }

    setLoading(false);
  };

  const copyEmail = () => {
    navigator.clipboard?.writeText("krishnakumarb.dev@gmail.com");
    toast.success("Email copied!");
  };

  const copyPhone = () => {
    navigator.clipboard?.writeText("+919080980481");
    toast.success("Phone number copied!");
  };

  return (
    <Reveal>
      <section
        id="contact"
        className="py-12 sm:py-16 lg:py-24 px-5 sm:px-6 lg:px-12 max-w-7xl mx-auto overflow-x-hidden"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column (6 cols) */}
          <div className="lg:col-span-6 flex flex-col gap-7">
            <div className="flex flex-col items-start gap-4">
              <div className="flex items-center gap-3">
                <span
                  className="w-6 h-0.5 bg-light-primary dark:bg-dark-primary inline-block"
                  aria-hidden="true"
                />
                <span className="font-label text-[12px] leading-[16px] tracking-[0.4px] font-medium text-light-on-surface-muted dark:text-dark-on-surface-muted uppercase">
                  Contact
                </span>
              </div>

              <h2 className="font-headline text-[32px] leading-[38px] tracking-[-0.75px] lg:text-[58px] lg:leading-[62px] lg:tracking-[-1.8px] font-bold text-light-on-surface dark:text-dark-on-surface text-balance">
                Let&apos;s Work Together
              </h2>

              <p className="font-body text-[15px] leading-[24px] text-light-on-surface-muted dark:text-dark-on-surface-muted max-w-prose text-pretty">
                I&apos;m open to software development opportunities, internships,
                and freelance projects across web and mobile application
                development. If you&apos;re interested in collaborating,
                building something meaningful, or discussing an idea, feel free
                to reach out. I&apos;d love to connect!
              </p>
            </div>

            {/* Contact Details Bento List */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {/* Email */}
              <button
                type="button"
                onClick={copyEmail}
                className="sm:col-span-2 rounded-xl bg-light-surface-card dark:bg-dark-surface-card border border-light-outline-subtle dark:border-dark-outline-subtle hover:border-light-primary dark:hover:border-dark-primary p-3.5 flex items-center gap-3.5 transition-colors duration-150 text-left cursor-pointer"
              >
                <span className="w-10 h-10 rounded-lg bg-light-surface-bento dark:bg-dark-surface-bento text-light-primary dark:text-dark-primary inline-flex items-center justify-center shrink-0">
                  <span
                    className="material-symbols-outlined text-[16px]"
                    aria-hidden="true"
                  >
                    mail
                  </span>
                </span>
                <div className="flex flex-col min-w-0">
                  <span className="font-label text-[12px] leading-[16px] tracking-[0.4px] font-medium text-light-on-surface-muted dark:text-dark-on-surface-muted uppercase">
                    Email
                  </span>
                  <span className="font-body text-[15px] leading-[24px] text-light-on-surface dark:text-dark-on-surface truncate">
                    krishnakumarb.dev@gmail.com
                  </span>
                </div>
              </button>

              {/* Phone */}
              <button
                type="button"
                onClick={copyPhone}
                className="rounded-xl bg-light-surface-card dark:bg-dark-surface-card border border-light-outline-subtle dark:border-dark-outline-subtle hover:border-light-primary dark:hover:border-dark-primary p-3.5 flex items-center gap-3.5 transition-colors duration-150 text-left cursor-pointer"
              >
                <span className="w-10 h-10 rounded-lg bg-light-surface-bento dark:bg-dark-surface-bento text-light-primary dark:text-dark-primary inline-flex items-center justify-center shrink-0">
                  <span
                    className="material-symbols-outlined text-[16px]"
                    aria-hidden="true"
                  >
                    call
                  </span>
                </span>
                <div className="flex flex-col min-w-0">
                  <span className="font-label text-[12px] leading-[16px] tracking-[0.4px] font-medium text-light-on-surface-muted dark:text-dark-on-surface-muted uppercase">
                    Phone
                  </span>
                  <span className="font-body text-[13px] leading-[20px] text-light-on-surface dark:text-dark-on-surface tabular-nums">
                    +91 9080980481
                  </span>
                </div>
              </button>

              {/* Location */}
              <div className="rounded-xl bg-light-surface-card dark:bg-dark-surface-card border border-light-outline-subtle dark:border-dark-outline-subtle p-3.5 flex items-center gap-3.5">
                <span className="w-10 h-10 rounded-lg bg-light-surface-bento dark:bg-dark-surface-bento text-light-primary dark:text-dark-primary inline-flex items-center justify-center shrink-0">
                  <span
                    className="material-symbols-outlined text-[16px]"
                    aria-hidden="true"
                  >
                    location_on
                  </span>
                </span>
                <div className="flex flex-col min-w-0">
                  <span className="font-label text-[12px] leading-[16px] tracking-[0.4px] font-medium text-light-on-surface-muted dark:text-dark-on-surface-muted uppercase">
                    Location
                  </span>
                  <span className="font-body text-[13px] leading-[20px] text-light-on-surface dark:text-dark-on-surface">
                    Madurai, Tamil Nadu, India
                  </span>
                </div>
              </div>

              {/* GitHub */}
              <a
                href="https://github.com/krishnakumarb-dev"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-xl bg-light-surface-card dark:bg-dark-surface-card border border-light-outline-subtle dark:border-dark-outline-subtle hover:border-light-primary dark:hover:border-dark-primary p-3.5 flex items-center gap-3.5 transition-colors duration-150"
              >
                <span className="w-10 h-10 rounded-lg bg-light-surface-bento dark:bg-dark-surface-bento text-light-primary dark:text-dark-primary inline-flex items-center justify-center shrink-0">
                  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path
                      fillRule="evenodd"
                      clipRule="evenodd"
                      d="M12 2.5a9.5 9.5 0 0 0-3 18.5c.5.1.7-.2.7-.5v-1.8c-2.7.6-3.3-1.3-3.3-1.3-.4-1.1-1.1-1.4-1.1-1.4-.9-.6.1-.6.1-.6 1 .1 1.5 1 1.5 1 .9 1.5 2.3 1.1 2.9.8.1-.6.3-1.1.6-1.3-2.2-.2-4.5-1.1-4.5-4.8 0-1.1.4-1.9 1-2.6-.1-.2-.4-1.2.1-2.5 0 0 .8-.3 2.6 1a9 9 0 0 1 4.8 0c1.8-1.3 2.6-1 2.6-1 .5 1.3.2 2.3.1 2.5.6.7 1 1.5 1 2.6 0 3.7-2.3 4.6-4.5 4.8.4.3.7.9.7 1.8v2.7c0 .3.2.6.7.5A9.5 9.5 0 0 0 12 2.5z"
                    />
                  </svg>
                </span>
                <div className="flex flex-col min-w-0">
                  <span className="font-label text-[12px] leading-[16px] tracking-[0.4px] font-medium text-light-on-surface-muted dark:text-dark-on-surface-muted uppercase">
                    GitHub
                  </span>
                  <span className="font-body text-[13px] leading-[20px] text-light-on-surface dark:text-dark-on-surface truncate">
                    krishnakumarb-dev
                  </span>
                </div>
              </a>

              {/* LinkedIn */}
              <a
                href="https://www.linkedin.com/in/krishna-kumar-b-b01278414/"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-xl bg-light-surface-card dark:bg-dark-surface-card border border-light-outline-subtle dark:border-dark-outline-subtle hover:border-light-primary dark:hover:border-dark-primary p-3.5 flex items-center gap-3.5 transition-colors duration-150"
              >
                <span className="w-10 h-10 rounded-lg bg-light-surface-bento dark:bg-dark-surface-bento text-light-primary dark:text-dark-primary inline-flex items-center justify-center shrink-0">
                  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M6.9 8.5H3.5V19.5H6.9V8.5ZM5.2 3.5C4.1 3.5 3.3 4.3 3.3 5.3C3.3 6.3 4.1 7.1 5.2 7.1C6.3 7.1 7.1 6.3 7.1 5.3C7.1 4.3 6.3 3.5 5.2 3.5ZM20.5 13.1C20.5 9.9 18.8 8.2 16.2 8.2C14.3 8.2 13.4 9.2 12.9 10V8.5H9.6V19.5H13V13.6C13 12 13.3 10.5 15.2 10.5C17 10.5 17.1 12.2 17.1 13.7V19.5H20.5V13.1Z" />
                  </svg>
                </span>
                <div className="flex flex-col min-w-0">
                  <span className="font-label text-[12px] leading-[16px] tracking-[0.4px] font-medium text-light-on-surface-muted dark:text-dark-on-surface-muted uppercase">
                    LinkedIn
                  </span>
                  <span className="font-body text-[13px] leading-[20px] text-light-on-surface dark:text-dark-on-surface truncate">
                    krishna-kumar-b
                  </span>
                </div>
              </a>
            </div>
          </div>

          {/* Right Column (6 cols): Sculptural Send a Message Card */}
          <div className="lg:col-span-6">
            <div className="relative pr-2.5 pb-2.5 sm:pr-0 sm:pb-0">
              <div
                className="absolute inset-0 sm:-inset-1 translate-x-2.5 translate-y-2.5 sm:translate-x-3 sm:translate-y-3 rounded-2xl bg-light-surface-bento dark:bg-dark-ink-divider dark:border dark:border-dark-outline"
                aria-hidden="true"
              />

              <div className="relative rounded-2xl bg-light-surface-card dark:bg-dark-surface-card border border-light-outline-subtle dark:border-dark-ink-divider p-6 sm:p-7 flex flex-col gap-5 sm:gap-6">
                <div className="flex flex-col gap-1">
                  <span className="font-label text-[12px] leading-[16px] tracking-[0.4px] font-medium text-light-on-surface-muted dark:text-dark-on-surface-muted uppercase">
                    Direct Inquiry
                  </span>
                  <h3 className="font-headline text-[22px] leading-[28px] tracking-[-0.4px] font-bold text-light-on-surface dark:text-dark-on-surface">
                    Send a Message
                  </h3>
                </div>

                <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                  <div className="flex flex-col gap-1.5">
                    <label
                      htmlFor="contact-name"
                      className="font-label text-[12px] leading-[16px] tracking-[0.4px] font-medium text-light-on-surface-muted dark:text-dark-on-surface-muted uppercase"
                    >
                      Your Name
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      required
                      placeholder="Your Name"
                      value={formData.name}
                      onChange={handleChange}
                      className="w-full rounded-xl bg-light-surface dark:bg-dark-surface-bento border border-light-outline-subtle dark:border-dark-outline px-4 py-3 font-body text-[15px] leading-[24px] text-light-on-surface dark:text-dark-on-surface placeholder:text-light-on-surface-muted dark:placeholder:text-dark-on-surface-muted focus:border-light-primary dark:focus:border-dark-primary focus:outline-none"
                    />
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label
                      htmlFor="contact-email"
                      className="font-label text-[12px] leading-[16px] tracking-[0.4px] font-medium text-light-on-surface-muted dark:text-dark-on-surface-muted uppercase"
                    >
                      Email Address
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      required
                      placeholder="Email Address"
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full rounded-xl bg-light-surface dark:bg-dark-surface-bento border border-light-outline-subtle dark:border-dark-outline px-4 py-3 font-body text-[15px] leading-[24px] text-light-on-surface dark:text-dark-on-surface placeholder:text-light-on-surface-muted dark:placeholder:text-dark-on-surface-muted focus:border-light-primary dark:focus:border-dark-primary focus:outline-none"
                    />
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label
                      htmlFor="contact-message"
                      className="font-label text-[12px] leading-[16px] tracking-[0.4px] font-medium text-light-on-surface-muted dark:text-dark-on-surface-muted uppercase"
                    >
                      Your Message
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={4}
                      required
                      placeholder="Your Message"
                      value={formData.message}
                      onChange={handleChange}
                      className="w-full rounded-xl bg-light-surface dark:bg-dark-surface-bento border border-light-outline-subtle dark:border-dark-outline px-4 py-3 font-body text-[15px] leading-[24px] text-light-on-surface dark:text-dark-on-surface placeholder:text-light-on-surface-muted dark:placeholder:text-dark-on-surface-muted focus:border-light-primary dark:focus:border-dark-primary focus:outline-none resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full px-5 py-3.5 rounded-xl bg-light-ink-card dark:bg-dark-primary text-light-on-ink dark:text-dark-on-primary hover:bg-light-primary-hover dark:hover:bg-dark-primary-hover transition-colors duration-150 inline-flex items-center justify-between gap-2 cursor-pointer disabled:opacity-60"
                  >
                    <span className="font-body text-[14px] leading-[20px] font-semibold">
                      {loading ? "Sending..." : "Send Message"}
                    </span>
                    <span
                      className="material-symbols-outlined text-[16px]"
                      aria-hidden="true"
                    >
                      arrow_outward
                    </span>
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Reveal>
  );
}

export default Contact;
