import React from "react";
import Button from "./ui/Button";
import { Mail, Phone, MapPin, Send } from "lucide-react";
import { site } from "../data/site";

const Contact = () => {
  const [formStatus, setFormStatus] = React.useState("idle");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormStatus("submitting");

    const formData = new FormData(e.target);

    try {
      const response = await fetch(
        `https://formsubmit.co/ajax/${site.email}`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify(Object.fromEntries(formData)),
        },
      );

      if (response.ok) {
        setFormStatus("success");
        e.target.reset();
      } else {
        setFormStatus("error");
      }
    } catch {
      setFormStatus("error");
    }
  };

  return (
    <section
      id="contact"
      data-release-chapter="connect"
      className="release-chapter section-pad relative border-t border-line"
    >
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div data-reveal>
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-volt">
                Connect
              </p>
              <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.18em] text-mute">
                Patch Notes → You
              </p>
            </div>
            <h2 data-reveal className="mt-6 font-display text-4xl font-bold md:text-6xl">
              Get in touch
            </h2>
          </div>
          <p
            data-reveal
            className="max-w-sm text-mute lg:col-span-4 lg:col-start-9 lg:pt-12"
          >
            Interested in working together? Let&apos;s talk about your next
            project.
          </p>
        </div>

        <div className="mt-16 grid gap-12 lg:grid-cols-12">
          <div data-reveal className="space-y-8 lg:col-span-4">
            <h3 className="font-display text-2xl text-paper">
              Maintainer contact
            </h3>
            <p className="text-mute">
              I am available for freelance work and full-time opportunities.
            </p>

            <div className="space-y-5">
              <div className="flex items-center gap-4 text-paper">
                <Mail size={18} className="text-volt" aria-hidden />
                <a
                  href={`mailto:${site.email}`}
                  className="transition-colors hover:text-volt"
                >
                  {site.email}
                </a>
              </div>
              <div className="flex items-center gap-4 text-paper">
                <Phone size={18} className="text-volt" aria-hidden />
                <a
                  href={site.phoneHref}
                  className="transition-colors hover:text-volt"
                >
                  {site.phone}
                </a>
              </div>
              <div className="flex items-center gap-4 text-mute">
                <MapPin size={18} className="text-volt" aria-hidden />
                <span>{site.location}</span>
              </div>
            </div>
          </div>

          <div data-reveal className="border-t border-line/50 pt-8 lg:col-span-7 lg:col-start-6">
            <p className="mb-6 font-mono text-[10px] uppercase tracking-[0.16em] text-mute">
              Submit a patch note
            </p>
            <form className="space-y-4" onSubmit={handleSubmit}>
              <input
                type="hidden"
                name="_subject"
                value="New Portfolio Contact Message!"
              />
              <input type="hidden" name="_captcha" value="false" />

              <div>
                <label
                  htmlFor="contact-name"
                  className="mb-1 block font-mono text-xs uppercase tracking-[0.14em] text-mute"
                >
                  Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  name="name"
                  required
                  className="w-full rounded-none border border-line bg-ink px-4 py-3 text-paper transition-colors focus:border-volt focus:outline-none"
                  placeholder="Your name"
                />
              </div>
              <div>
                <label
                  htmlFor="contact-email"
                  className="mb-1 block font-mono text-xs uppercase tracking-[0.14em] text-mute"
                >
                  Email
                </label>
                <input
                  id="contact-email"
                  type="email"
                  name="email"
                  required
                  className="w-full rounded-none border border-line bg-ink px-4 py-3 text-paper transition-colors focus:border-volt focus:outline-none"
                  placeholder="you@example.com"
                />
              </div>
              <div>
                <label
                  htmlFor="contact-message"
                  className="mb-1 block font-mono text-xs uppercase tracking-[0.14em] text-mute"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  required
                  rows={4}
                  className="w-full rounded-none border border-line bg-ink px-4 py-3 text-paper transition-colors focus:border-volt focus:outline-none"
                  placeholder="Tell me about your project..."
                />
              </div>
              <Button
                type="submit"
                className="w-full rounded-none"
                disabled={formStatus === "submitting" || formStatus === "success"}
              >
                {formStatus === "submitting"
                  ? "Sending..."
                  : formStatus === "success"
                    ? "Message Sent!"
                    : "Send Message"}
                {formStatus === "idle" && <Send size={18} />}
              </Button>
              {formStatus === "success" && (
                <p className="text-center text-sm text-volt" role="status">
                  Thanks! I&apos;ll get back to you soon.
                </p>
              )}
              {formStatus === "error" && (
                <p className="text-center text-sm text-red-400" role="alert">
                  Something went wrong. Please try again.
                </p>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
