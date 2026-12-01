"use client";

import Icon from "./Icon";
import { asset } from "@/lib/asset";

const FORM_ID = "register"; // the "Sign up for a Free Profile Assessment" form section (WhyChoose.js)

const sizes = {
  sm: "h-9 px-4 text-xs",
  md: "h-11 px-6 text-sm",
  lg: "h-12 px-5 text-[15px] sm:h-13 sm:px-8 sm:text-base",
};

const variants = {
  solid:
    "bg-accent text-white shadow-[0_8px_24px_-8px_rgba(232,75,55,0.7)] hover:bg-accent-600 hover:shadow-[0_14px_32px_-10px_rgba(232,75,55,0.85)]",
  outline:
    "border border-accent bg-white text-accent hover:bg-accent hover:text-white hover:shadow-[0_14px_32px_-12px_rgba(232,75,55,0.7)]",
};

// Scrolls to the registration form. On pages without the form (e.g. thank-you),
// the link takes the visitor to the landing page's form section instead.
export default function CtaButton({ children = "Register for Free", size = "md", arrow = true, variant = "solid", className = "" }) {
  function goToForm(e) {
    const form = document.getElementById(FORM_ID);
    if (!form) return; // not on this page — follow the link to the landing page
    e.preventDefault();
    form.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  return (
    <a
      href={`${asset("/")}#${FORM_ID}`}
      onClick={goToForm}
      className={`group/btn inline-flex shrink-0 cursor-pointer whitespace-nowrap items-center justify-center gap-2 rounded-lg font-semibold transition-all duration-300 hover:-translate-y-0.5 ${variants[variant]} focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${sizes[size]} ${className}`}
    >
      {children}
      {arrow && <Icon name="arrow" className="size-4 transition-transform duration-300 group-hover/btn:translate-x-1" />}
    </a>
  );
}
