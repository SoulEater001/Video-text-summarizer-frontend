import React from "react";

const FooterLink = ({ href, children }) => (
  <li>
    <a
      href={href}
      className="text-slate-400 hover:text-indigo-400 hover:pl-2 block transition-all duration-300 ease-in-out transform"
      aria-label={typeof children === "string" ? children : "Footer link"}
    >
      {children}
    </a>
  </li>
);

const SocialLink = ({ href, srText, children }) => (
  <a
    href={href}
    className="text-slate-400 hover:text-indigo-400 transform hover:scale-125 transition-all duration-300 ease-in-out"
    aria-label={srText}
  >
    <span className="sr-only">{srText}</span>
    {children}
  </a>
);

// Brand Icon
const BrandIcon = (props) => (
  <svg {...props} fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="2"
      d="M12 2L2 7l10 5 10-5-10-5z"
    />
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="2"
      d="M2 17l10 5 10-5"
    />
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="2"
      d="M2 12l10 5 10-5"
    />
  </svg>
);

// Twitter Icon
const TwitterIcon = (props) => (
  <svg {...props} fill="currentColor" viewBox="0 0 24 24">
    <path d="M23 3a10.9 10.9 0 01-3.14 1.53A4.48 4.48 0 0022.4 1.64a9 9 0 01-2.83 1.08A4.52 4.52 0 0016.15.94a4.5 4.5 0 00-4.39 5.53A12.94 12.94 0 013.1 2.1a4.5 4.5 0 001.57 7.3 4.4 4.4 0 01-2.05-.56v.06a4.51 4.51 0 003.6 4.42 4.48 4.48 0 01-2.04.08 4.5 4.5 0 004.2 3.13A9 9 0 012 19.54 12.84 12.84 0 008.29 21c7.55 0 11.68-6.26 11.68-11.68 0-.18 0-.36-.01-.54A8.35 8.35 0 0023 3z" />
  </svg>
);

// GitHub Icon
const GitHubIcon = (props) => (
  <svg {...props} fill="currentColor" viewBox="0 0 24 24">
    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.438 9.799 8.205 11.387.6.111.82-.26.82-.577v-2.256c-3.338.726-4.033-1.416-4.033-1.416-.546-1.385-1.333-1.754-1.333-1.754-1.09-.746.083-.73.083-.73 1.205.084 1.84 1.237 1.84 1.237 1.07 1.834 2.809 1.304 3.495.997.108-.776.419-1.304.762-1.604-2.665-.305-5.467-1.332-5.467-5.93 0-1.31.469-2.381 1.235-3.221-.123-.303-.535-1.527.117-3.176 0 0 1.008-.322 3.3 1.23a11.5 11.5 0 013-.405c1.02.004 2.045.138 3 .405 2.29-1.552 3.297-1.23 3.297-1.23.653 1.649.24 2.873.118 3.176.77.84 1.233 1.91 1.233 3.221 0 4.61-2.807 5.624-5.48 5.921.43.37.823 1.103.823 2.222v3.293c0 .319.218.694.825.576C20.565 21.796 24 17.298 24 12c0-6.63-5.37-12-12-12z" />
  </svg>
);

// ✅ Fixed LinkedIn Icon
const LinkedInIcon = (props) => (
  <svg {...props} viewBox="0 0 448 512" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
    <path d="M100.28 448H7.4V149.6h92.88zm-46.44-341C24 107 0 83 0 53.4S24 0 53.84 0s53.84 24 53.84 53.4-24 53.6-53.84 53.6zM447.9 448h-92.4V302.4c0-34.7-12.4-58.4-43.6-58.4-23.8 0-38 16-44.3 31.4-2.3 5.4-2.8 12.8-2.8 20.4V448h-92.8s1.2-265.4 0-292.4h92.8v41.4c-.2.3-.4.7-.5 1h.5v-1c12.3-19 34.3-46.2 83.5-46.2 60.9 0 106.6 39.8 106.6 125.2V448z" />
  </svg>
);

const Footer = () => {
  return (
    <footer className="bg-gradient-to-tr from-gray-900 via-slate-800 to-indigo-900 text-slate-200">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-10 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          <div className="space-y-4 md:col-span-2 lg:col-span-1">
            <div className="flex items-center space-x-3">
              <BrandIcon className="h-10 w-10 text-indigo-400" />
              <span className="text-2xl font-bold text-white">LightScript</span>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed">
              Transforming video content into actionable insights with cutting-edge AI technology.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white">Resources</h3>
            <div className="mt-2 mb-4 h-px w-10 bg-indigo-500 opacity-75 rounded-full"></div>
            <ul className="space-y-3">
              <FooterLink href="#">Documentation</FooterLink>
              <FooterLink href="#">API Reference</FooterLink>
              <FooterLink href="#">Blog & Updates</FooterLink>
              <FooterLink href="#">Support Center</FooterLink>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white">Company</h3>
            <div className="mt-2 mb-4 h-px w-10 bg-indigo-500 opacity-75 rounded-full"></div>
            <ul className="space-y-3">
              <FooterLink href="#">About Us</FooterLink>
              <FooterLink href="#">Careers</FooterLink>
              <FooterLink href="#">Press Kit</FooterLink>
              <FooterLink href="#">Contact Us</FooterLink>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white">Legal</h3>
            <div className="mt-2 mb-4 h-px w-10 bg-indigo-500 opacity-75 rounded-full"></div>
            <ul className="space-y-3">
              <FooterLink href="#">Privacy Policy</FooterLink>
              <FooterLink href="#">Terms of Service</FooterLink>
              <FooterLink href="#">Cookie Policy</FooterLink>
              <FooterLink href="#">Accessibility</FooterLink>
            </ul>
          </div>
        </div>

        <div className="mt-16 pt-10 border-t border-slate-700">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-slate-500 text-sm">
              &copy; {new Date().getFullYear()} LightScript Technologies. All rights reserved.
            </p>
            <div className="mt-6 md:mt-0 flex space-x-6">
              <SocialLink href="#" srText="Twitter">
                <TwitterIcon className="h-6 w-6" />
              </SocialLink>
              <SocialLink href="#" srText="GitHub">
                <GitHubIcon className="h-6 w-6" />
              </SocialLink>
              <SocialLink href="#" srText="LinkedIn">
                <LinkedInIcon className="h-6 w-6" />
              </SocialLink>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
