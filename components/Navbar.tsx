"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useAuthStore } from "@/globalStates/useAuthStore";
import {
  ShoppingCart,
  Package,
  LayoutDashboard,
  LogOut,
  Menu,
  X,
  UserCircle,
} from "lucide-react";
import {
  BackendCartItem,
  mapBackendCart,
  useCartStore,
} from "@/globalStates/useCartStore";
import { getCart } from "@/services/Cart/cart.service";

const API_URL = "http://localhost:3100";

const Navbar: React.FC = () => {
  const pathname = usePathname();

  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const User = useAuthStore((state) => state.User);
  const updateUser = useAuthStore((state) => state.updateUser);
  const count = useCartStore((state) => state.count);
  const UpdateCart = useCartStore((state) => state.UpdateCart);
  const clearCart = useCartStore((state) => state.clearCart);

  useEffect(() => {
    let cancelled = false;

    const loadCart = async () => {
      if (!User) {
        clearCart();
        return;
      }

      try {
        const data: { cart: BackendCartItem[]; count?: number } =
          await getCart();
        if (cancelled) return;

        const mappedCart = mapBackendCart(data.cart);
        const serverCount =
          data.count ??
          mappedCart.reduce((sum, item) => sum + item.quantity, 0);

        UpdateCart({ cart: mappedCart, count: serverCount });
      } catch (error) {
        if (!cancelled) {
          console.error("Failed to load cart:", error);
        }
      }
    };

    loadCart();

    return () => {
      cancelled = true;
    };
  }, [User, UpdateCart, clearCart]);

  const logout = () => {
    localStorage.removeItem("token");
    updateUser(null);
    setIsMenuOpen(false);
  };

  const navLinks = [
    {
      name: "Products",
      href: "/products",
    },
    {
      name: "Cart",
      href: "/cart",
      icon: ShoppingCart,
    },
    {
      name: "Orders",
      href: "/orderhistory",
      icon: Package,
    },
  ];

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  const profileImage = User?.userProfile?.image;

  const profileImageUrl = profileImage
    ? `${API_URL}/uploads/${profileImage}`
    : null;

  const userInitial = User?.name?.charAt(0).toUpperCase();

  return (
    <header className="sticky top-0 z-50 border-b border-gray-200 bg-white/90 backdrop-blur-md">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        {/* ================= HEADER ================= */}

        <div className="flex h-16 items-center justify-between">
          {/* ================= LOGO ================= */}

          <Link
            href="/"
            onClick={closeMenu}
            className="group flex shrink-0 items-center gap-3"
          >
            <div className="flex h-11 w-11 items-center justify-center overflow-hidden rounded-xl bg-orange-50 ring-1 ring-orange-100 transition-all duration-300 group-hover:scale-105 group-hover:shadow-md group-hover:shadow-orange-100">
              <img
                src="/shine.png"
                alt="Shine logo"
                className="h-full w-full object-contain p-1.5 transition-transform duration-300 group-hover:rotate-3"
              />
            </div>

            <div className="flex flex-col">
              <span className="text-xl font-extrabold tracking-tight text-slate-900 transition-colors group-hover:text-orange-600">
                Shine
              </span>

              <span className="text-[9px] font-semibold uppercase tracking-[0.2em] text-slate-400">
                Style Your Life
              </span>
            </div>
          </Link>

          {/* ================= DESKTOP NAV ================= */}

          <nav className="hidden items-center gap-2 md:flex">
            {navLinks.map((link) => {
              const Icon = link.icon;

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`group relative flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition-all duration-200 ${
                    pathname === link.href
                      ? "bg-orange-50 text-orange-600"
                      : "text-slate-600 hover:bg-slate-50 hover:text-orange-600"
                  }`}
                >
                  {Icon && (
                    <span className="relative">
                      <Icon
                        size={19}
                        strokeWidth={pathname === link.href ? 2.5 : 2}
                        className="transition-transform duration-200 group-hover:scale-110"
                      />

                      {link.name === "Cart" && count > 0 && (
                        <span className="absolute -right-2 -top-2 flex h-4 min-w-4 items-center justify-center rounded-full bg-orange-500 px-1 text-[10px] font-bold text-white ring-2 ring-white">
                          {count}
                        </span>
                      )}
                    </span>
                  )}

                  <span>{link.name}</span>

                  {pathname === link.href && (
                    <span className="absolute bottom-1 left-4 right-4 h-0.5 rounded-full bg-orange-500" />
                  )}
                </Link>
              );
            })}

            {/* ================= ADMIN ================= */}

            {User?.role === "ADMIN" && (
              <Link
                href="/admin"
                className={`group relative flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition-all duration-200 ${
                  pathname === "/admin"
                    ? "bg-orange-50 text-orange-600"
                    : "text-slate-600 hover:bg-slate-50 hover:text-orange-600"
                }`}
              >
                <LayoutDashboard
                  size={19}
                  strokeWidth={pathname === "/admin" ? 2.5 : 2}
                  className="transition-transform duration-200 group-hover:scale-110"
                />

                <span>Admin</span>

                {pathname === "/admin" && (
                  <span className="absolute bottom-1 left-4 right-4 h-0.5 rounded-full bg-orange-500" />
                )}
              </Link>
            )}
          </nav>

          {/* ================= DESKTOP RIGHT ================= */}

          <div className="hidden items-center gap-3 md:flex">
            {User ? (
              <>
                {/* Profile */}
                <Link
                  href="/profile"
                  className={`group flex items-center gap-3 rounded-full border p-1.5 pr-4 transition-all duration-200 ${
                    pathname === "/profile"
                      ? "border-orange-200 bg-orange-50"
                      : "border-slate-200 bg-white hover:border-orange-200 hover:bg-orange-50/50"
                  }`}
                >
                  {/* Avatar */}
                  <div className="relative shrink-0">
                    {profileImageUrl ? (
                      <img
                        src={profileImageUrl}
                        alt={User.name}
                        className="h-10 w-10 rounded-full border border-slate-100 object-cover"
                      />
                    ) : (
                      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-orange-500 text-sm font-bold text-white">
                        {userInitial}
                      </div>
                    )}

                    <span className="absolute bottom-0 right-0 h-3 w-3 rounded-full border-2 border-white bg-emerald-500" />
                  </div>

                  {/* User information */}
                  <div className="max-w-32">
                    <p className="truncate text-sm font-bold text-slate-800 transition-colors group-hover:text-orange-600">
                      {User.name}
                    </p>

                    <p className="text-[11px] font-medium text-slate-400">
                      View profile
                    </p>
                  </div>
                </Link>

                {/* Logout */}
                <button
                  onClick={logout}
                  className="group flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-600 transition-all duration-200 hover:border-red-200 hover:bg-red-50 hover:text-red-600"
                >
                  <LogOut
                    size={17}
                    className="transition-transform duration-200 group-hover:-translate-x-0.5"
                  />
                  Logout
                </button>
              </>
            ) : (
              <>
                {/* Login */}
                <Link
                  href="/login"
                  className="rounded-xl border border-slate-200 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 transition-all duration-200 hover:border-orange-200 hover:bg-orange-50 hover:text-orange-600"
                >
                  Login
                </Link>

                {/* Register */}
                <Link
                  href="/register"
                  className="rounded-xl bg-orange-500 px-5 py-2.5 text-sm font-semibold text-white shadow-sm shadow-orange-200 transition-all duration-200 hover:-translate-y-0.5 hover:bg-orange-600 hover:shadow-md"
                >
                  Create Account
                </Link>
              </>
            )}
          </div>

          {/* ================= MOBILE MENU BUTTON ================= */}

          <button
            onClick={() => setIsMenuOpen((prev) => !prev)}
            className="flex h-10 w-10 items-center justify-center rounded-lg border border-gray-200 text-gray-700 transition hover:bg-gray-100 md:hidden"
            aria-label="Toggle navigation menu"
          >
            {isMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        {/* ================= MOBILE MENU ================= */}

        {isMenuOpen && (
          <div className="border-t border-gray-100 py-4 md:hidden">
            {/* Navigation */}

            <nav className="flex flex-col gap-1">
              {navLinks.map((link) => {
                const Icon = link.icon;

                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={closeMenu}
                    className={`flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition ${
                      pathname === link.href
                        ? "bg-gray-100 text-black"
                        : "text-gray-600 hover:bg-gray-100 hover:text-black"
                    }`}
                  >
                    {Icon && <Icon size={18} />}
                    {link.name}
                  </Link>
                );
              })}

              {/* Mobile Admin */}

              {User?.role === "ADMIN" && (
                <Link
                  href="/admin"
                  onClick={closeMenu}
                  className={`flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition ${
                    pathname === "/admin"
                      ? "bg-black text-white"
                      : "text-gray-600 hover:bg-gray-100 hover:text-black"
                  }`}
                >
                  <LayoutDashboard size={18} />
                  Admin
                </Link>
              )}
            </nav>

            {/* ================= MOBILE USER ================= */}

            <div className="mt-5 border-t border-slate-100 pt-5">
              {User ? (
                <div className="space-y-3">
                  {/* Profile Card */}
                  <Link
                    href="/profile"
                    onClick={closeMenu}
                    className={`group flex items-center gap-3 rounded-2xl border p-3 transition-all duration-200 ${
                      pathname === "/profile"
                        ? "border-orange-200 bg-orange-50"
                        : "border-slate-200 bg-white hover:border-orange-200 hover:bg-orange-50/50"
                    }`}
                  >
                    {/* Avatar */}
                    <div className="relative shrink-0">
                      {profileImageUrl ? (
                        <img
                          src={profileImageUrl}
                          alt={User.name}
                          className="h-12 w-12 rounded-full border-2 border-white object-cover shadow-sm"
                        />
                      ) : (
                        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-orange-500 text-base font-bold text-white shadow-sm">
                          {userInitial}
                        </div>
                      )}

                      <span className="absolute bottom-0 right-0 h-3 w-3 rounded-full border-2 border-white bg-emerald-500" />
                    </div>

                    {/* User Info */}
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-bold text-slate-900 transition-colors group-hover:text-orange-600">
                        {User.name}
                      </p>

                      <p className="mt-0.5 text-xs font-medium text-slate-400">
                        Manage your account
                      </p>
                    </div>

                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-slate-50 text-slate-400 transition-all group-hover:bg-orange-100 group-hover:text-orange-600">
                      <UserCircle size={19} />
                    </div>
                  </Link>

                  {/* Logout */}
                  <button
                    onClick={logout}
                    className="group flex w-full items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-600 transition-all duration-200 hover:border-red-200 hover:bg-red-50 hover:text-red-600"
                  >
                    <LogOut
                      size={17}
                      className="transition-transform group-hover:-translate-x-0.5"
                    />
                    Logout
                  </button>
                </div>
              ) : (
                /* Login / Register */
                <div className="grid grid-cols-2 gap-3">
                  <Link
                    href="/login"
                    onClick={closeMenu}
                    className="flex items-center justify-center rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-700 transition-all duration-200 hover:border-orange-200 hover:bg-orange-50 hover:text-orange-600"
                  >
                    Login
                  </Link>

                  <Link
                    href="/register"
                    onClick={closeMenu}
                    className="flex items-center justify-center rounded-xl bg-orange-500 px-4 py-3 text-sm font-semibold text-white shadow-sm shadow-orange-200 transition-all duration-200 hover:bg-orange-600"
                  >
                    Create Account
                  </Link>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Navbar;
