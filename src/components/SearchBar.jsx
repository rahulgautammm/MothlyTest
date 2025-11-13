import React from "react";

export default function SearchBar({ value, onChange, small = false }) {
  const base = "rounded-md border border-gray-200 bg-white shadow-sm focus:outline-none focus:ring-2 focus:ring-offset-1 focus:ring-gray-200";
  const inputClass = small ? `${base} px-3 py-1.5 text-sm w-full` : `${base} px-3 py-2 text-sm w-full`;

  return (
    <label className="relative block">
      <span className="sr-only">Search products</span>
      <input
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Search products..."
        className={inputClass}
      />
      <svg
        className={`absolute right-3 top-1/2 -translate-y-1/2 ${small ? "h-4 w-4" : "h-5 w-5"} text-gray-400 pointer-events-none`}
        xmlns="http://www.w3.org/2000/svg"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
      >
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-4.35-4.35M10.5 18a7.5 7.5 0 100-15 7.5 7.5 0 000 15z" />
      </svg>
    </label>
  );
}
