"use client";
import Link from "next/link";

const Footer = () => {
  return (
    <footer className="px-8 py-4">
      <div className="flex flex-row flex-wrap items-center justify-center py-1 text-center md:justify-between">
        <img
          src="/usea.svg"
          alt="Un Stage Et Après Logo"
          className="md:w-[10%] md:block sm:hidden"
        />
        <ul className="flex flex-wrap items-end gap-x-8">
          <li>
            <Link
              href="/MentionLegale"
              className="font-normal transition-colors text-useabl hover:text-white focus:text-useabl"
            >
              Mentions légales
            </Link>
          </li>
        </ul>
      </div>
      <hr className="mb-4 border-white" />
      <p className="text-center font-light text-useabl py-2">
        &copy; 2025 Un Stage Et Après
      </p>
    </footer>
  );
}

export default Footer