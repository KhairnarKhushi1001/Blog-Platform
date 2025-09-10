import { FaYoutube, FaLinkedin, FaGithub } from "react-icons/fa";

export default function ContactSection() {
  return (
    <section
      id="contact"
      className="pt-20 min-h-screen w-full flex flex-col items-center justify-between p-6 dark:bg-dark-background bg-light-background text-light-text-primary dark:text-dark-text-primary transition-all duration-300"
    >
      {/* Contact Heading */}
      <h2 className="text-5xl font-extrabold mb-10 mt-20">Contact</h2>

      <div className="flex w-full px-4 justify-evenly items-center">
        <div className="">
          <div className="px-6 flex flex-col items-center">
            <h3 className="text-5xl font-bold mb-1 whitespace-normal">
              Khushi Khairnar
            </h3>
            <p className="text-lg text-gray-500 dark:text-gray-400 mb-6">
              khushikhairnar8@gmail.com
            </p>

            {/* Social Links */}
            <div className="flex space-x-5">
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noreferrer"
                className="p-3 rounded-full bg-red-500/10 text-red-500 hover:bg-red-500 hover:text-white transition-all duration-300"
              >
                <FaYoutube size={22} />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noreferrer"
                className="p-3 rounded-full bg-blue-500/10 text-blue-500 hover:bg-blue-500 hover:text-white transition-all duration-300"
              >
                <FaLinkedin size={22} />
              </a>
              <a
                href="https://github.com"
                target="_blank"
                rel="noreferrer"
                className="p-3 rounded-full bg-gray-700/10 text-gray-800 dark:text-white hover:bg-gray-800 hover:text-white transition-all duration-300"
              >
                <FaGithub size={22} />
              </a>
            </div>
          </div>
        </div>

        <svg
          viewBox="0 0 170 187"
          xmlns="http://www.w3.org/2000/svg"
          className="z-0 w-[35%] mt-10" // increased size
        >
          <defs>
            <pattern
              id="imgPattern"
              patternUnits="userSpaceOnUse"
              width="570"
              height="587"
            >
              <image
                href="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                x="0"
                y="0"
                width="170"
                height="187"
                preserveAspectRatio="xMidYMid slice"
              />
            </pattern>
          </defs>

          <path
            d="M170 61C170 113.191 138.019 186.5 85 186.5C31.9807 186.5 0.5 153.191 0.5 101C0.5 48.8091 7.99998 26 79 4.99996C135.5 -6 170 1.99996 170 61Z"
            fill="url(#imgPattern)"
          />
        </svg>

        {/* Profile Card */}
      </div>

      {/* Footer */}
      <footer className="mt-10 w-full text-center border-t border-gradient-to-r from-pink-500 to-blue-500 py-4 text-sm text-gray-600 dark:text-gray-400">
        © {new Date().getFullYear()}{" "}
        <span className="font-semibold">StoryKraft</span>. All rights reserved.{" "}
        <br />
        Made with <span className="text-red-500">❤️</span> by{" "}
        <span className="font-semibold">Khushi Khairnar</span>.
      </footer>
    </section>
  );
}
