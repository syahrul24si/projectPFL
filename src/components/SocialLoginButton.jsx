import React from "react";

export default function SocialLoginButton({ children, onClick }) {
  return (
    <button 
      type="button"
      onClick={onClick}
      className="border border-gray-200 hover:bg-gray-50 transition rounded-lg py-3 text-sm font-medium flex items-center justify-center gap-2"
    >
      {children}
    </button>
  );
}