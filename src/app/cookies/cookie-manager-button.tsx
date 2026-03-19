"use client";

export function CookieManagerButton() {
  const openManager = () => {
    if (typeof window !== "undefined") {
      localStorage.removeItem("bo_cookie_consent");
      window.location.reload();
    }
  };

  return (
    <button
      onClick={openManager}
      className="px-4 py-2 text-sm font-medium text-white bg-blue-600 hover:bg-blue-500 rounded-lg transition-colors"
    >
      Abrir gestor de cookies
    </button>
  );
}
