import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Github, Linkedin, Mail } from "lucide-react";
import { navLinks, site } from "../data/site";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav
      aria-label="Primary"
      className="fixed top-0 left-0 right-0 z-50 border-b border-line/80 bg-ink/85 px-6 py-4 backdrop-blur-md"
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between">
        <a
          href="#main"
          className="font-display text-xl font-bold tracking-tight text-paper md:text-2xl"
        >
          {site.shortName}
          <span className="text-volt">.dev</span>
        </a>

        <div className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="font-mono text-xs uppercase tracking-[0.14em] text-mute transition-colors hover:text-paper"
            >
              {link.name}
            </a>
          ))}
          <div className="ml-2 flex gap-4">
            <a
              href={site.socials.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="text-mute transition-colors hover:text-volt"
            >
              <Github size={18} />
            </a>
            <a
              href={site.socials.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="text-mute transition-colors hover:text-volt"
            >
              <Linkedin size={18} />
            </a>
          </div>
        </div>

        <button
          type="button"
          className="text-mute transition-colors hover:text-paper md:hidden"
          aria-expanded={isOpen}
          aria-controls="mobile-nav"
          aria-label={isOpen ? "Close menu" : "Open menu"}
          onClick={() => setIsOpen((v) => !v)}
        >
          {isOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            id="mobile-nav"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden border-t border-line bg-ink md:hidden"
          >
            <div className="flex flex-col gap-4 p-6">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="font-display text-lg text-paper"
                >
                  {link.name}
                </a>
              ))}
              <div className="mt-2 flex gap-6 border-t border-line pt-4">
                <a
                  href={site.socials.github}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub"
                  className="text-mute hover:text-volt"
                >
                  <Github size={20} />
                </a>
                <a
                  href={site.socials.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn"
                  className="text-mute hover:text-volt"
                >
                  <Linkedin size={20} />
                </a>
                <a
                  href={`mailto:${site.email}`}
                  aria-label="Email"
                  className="text-mute hover:text-volt"
                >
                  <Mail size={20} />
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
