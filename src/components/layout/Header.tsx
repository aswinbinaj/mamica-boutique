"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import {
  ChevronDown,
  ChevronRight,
  Heart,
  Menu,
  Search,
  ShoppingBag,
  User,
  X,
} from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { CATEGORIES } from "@/data/categories";
import { useCartStore } from "@/store/cart";
import { useWishlistStore } from "@/store/wishlist";
import { useAuthStore } from "@/store/auth";
import { useUIStore } from "@/store/ui";

export function Header() {
  const router = useRouter();
  const [mounted, setMounted] = useState(false);
  const [desktopCatOpen, setDesktopCatOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileCatOpen, setMobileCatOpen] = useState(false);
  const [inlineQuery, setInlineQuery] = useState("");

  const cartItems = useCartStore((s) => s.items);
  const openDrawer = useCartStore((s) => s.openDrawer);
  const wishlistCount = useWishlistStore((s) => s.productIds.length);
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);
  const profile = useAuthStore((s) => s.profile);
  const openSearch = useUIStore((s) => s.openSearch);

  useEffect(() => {
    setMounted(true);
  }, []);

  const itemCount = mounted
    ? cartItems.reduce((sum, item) => sum + item.quantity, 0)
    : 0;
  const savedCount = mounted ? wishlistCount : 0;

  const handleInlineSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const q = inlineQuery.trim();
    if (!q) {
      openSearch();
      return;
    }
    router.push(`/search?q=${encodeURIComponent(q)}`);
    setInlineQuery("");
  };

  return (
    <>
      <header className="sticky top-0 z-50 bg-[#fbf9f4] text-[#0b4c25] border-b border-[#ece7db] shadow-[0_2px_10px_-6px_rgba(4,24,8,0.12)]">
        {/* Desktop Header */}
        <div className="hidden lg:flex items-center justify-between max-w-[1400px] mx-auto px-8 h-[72px] gap-6">
          {/* Left Navigation */}
          <nav className="flex-1 flex items-center justify-end gap-7 text-[13px] font-medium tracking-[0.06em]">
            <Link
              href="/"
              className="hover:text-[#806230] transition-colors whitespace-nowrap"
            >
              Home
            </Link>

            <Link
              href="/about"
              className="hover:text-[#806230] transition-colors whitespace-nowrap"
            >
              About Us
            </Link>

            <div
              className="relative"
              onMouseEnter={() => setDesktopCatOpen(true)}
              onMouseLeave={() => setDesktopCatOpen(false)}
            >
              <button
                type="button"
                onClick={() => setDesktopCatOpen((v) => !v)}
                className="inline-flex items-center gap-1 hover:text-[#806230] transition-colors whitespace-nowrap cursor-pointer py-2"
                aria-expanded={desktopCatOpen}
              >
                Categories
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-200 ${
                    desktopCatOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              <AnimatePresence>
                {desktopCatOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 6 }}
                    transition={{ duration: 0.16 }}
                    className="absolute left-1/2 -translate-x-1/2 top-full pt-1 w-64 z-50"
                  >
                    <div className="bg-white border border-[#e5ded0] shadow-[var(--shadow-soft)] py-2">
                      {CATEGORIES.map((cat) => (
                        <Link
                          key={cat.slug}
                          href={`/categories/${cat.slug}`}
                          onClick={() => setDesktopCatOpen(false)}
                          className="flex items-center justify-between px-5 py-2.5 text-[13px] text-[#16201a] hover:bg-[#fbf9f4] hover:text-[#0b4c25] transition-colors"
                        >
                          <span>{cat.name}</span>
                          <ChevronRight className="w-3.5 h-3.5 text-[#b79456]" />
                        </Link>
                      ))}
                      <div className="my-1.5 border-t border-[#ece7db]" />
                      <Link
                        href="/categories"
                        onClick={() => setDesktopCatOpen(false)}
                        className="block px-5 py-2.5 text-[11px] font-medium uppercase tracking-[0.2em] text-[#806230] hover:bg-[#fbf9f4]"
                      >
                        View All Categories
                      </Link>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </nav>

          {/* Center Logo */}
          <Link
            href="/"
            className="shrink-0 flex items-center justify-center px-2"
            aria-label="Mamica Boutique Home"
          >
            <Image
              src="/images/mamica-logo.png"
              alt="Mamica Boutique logo"
              width={180}
              height={116}
              priority
              className="h-14 w-auto object-contain"
            />
          </Link>

          {/* Right Navigation + Utility Cluster */}
          <div className="flex-1 flex items-center gap-6">
            <nav className="flex items-center gap-6 text-[13px] font-medium tracking-[0.06em]">
              <Link
                href="/featured"
                className="hover:text-[#806230] transition-colors whitespace-nowrap"
              >
                Featured
              </Link>
              <Link
                href="/new-arrivals"
                className="hover:text-[#806230] transition-colors whitespace-nowrap"
              >
                New Arrivals
              </Link>
            </nav>

            <div className="ml-auto flex items-center gap-3.5">
              <form
                onSubmit={handleInlineSearch}
                className="relative flex items-center"
              >
                <Search className="w-4 h-4 text-[#66695f] absolute left-3 pointer-events-none" />
                <input
                  type="search"
                  value={inlineQuery}
                  onChange={(e) => setInlineQuery(e.target.value)}
                  onFocus={() => {
                    if (!inlineQuery) openSearch();
                  }}
                  placeholder="Search..."
                  className="w-44 xl:w-56 h-9 pl-9 pr-3 text-[13px] bg-white border border-[#e5ded0] rounded-lg text-[#16201a] placeholder:text-[#66695f] focus:outline-none focus:border-[#0b4c25] transition-colors"
                  aria-label="Search products"
                />
              </form>

              <Link
                href="/wishlist"
                className="relative p-1.5 text-[#0b4c25] hover:text-[#806230] transition-colors"
                aria-label={`Wishlist (${savedCount} saved)`}
              >
                <Heart className="w-5 h-5 stroke-[1.6]" />
                {savedCount > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 min-w-[16px] h-4 px-1 rounded-full bg-[#b79456] text-white text-[9px] font-semibold flex items-center justify-center">
                    {savedCount}
                  </span>
                )}
              </Link>

              <button
                type="button"
                onClick={openDrawer}
                className="relative p-1.5 text-[#0b4c25] hover:text-[#806230] transition-colors cursor-pointer"
                aria-label={`Open shopping bag (${itemCount} items)`}
              >
                <ShoppingBag className="w-5 h-5 stroke-[1.6]" />
                {itemCount > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 min-w-[16px] h-4 px-1 rounded-full bg-[#0b4c25] text-[#ebd09d] text-[9px] font-semibold flex items-center justify-center">
                    {itemCount}
                  </span>
                )}
              </button>

              <Link
                href={mounted && isAuthenticated ? "/account" : "/account/login"}
                className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#0b4c25] hover:text-[#806230] transition-colors whitespace-nowrap"
                aria-label="Customer account"
              >
                <User className="w-[18px] h-[18px] stroke-[1.6]" />
                <span className="hidden xl:inline">
                  {mounted && isAuthenticated ? profile.firstName : "Login"}
                </span>
              </Link>
            </div>
          </div>
        </div>

        {/* Mobile & Tablet Header */}
        <div className="lg:hidden grid grid-cols-[auto_1fr_auto] items-center h-16 px-4 gap-2">
          <button
            type="button"
            onClick={() => setMobileMenuOpen(true)}
            className="p-2 -ml-2 text-[#0b4c25] cursor-pointer"
            aria-label="Open menu"
          >
            <Menu className="w-5 h-5" />
          </button>

          <Link
            href="/"
            className="flex items-center justify-center"
            aria-label="Mamica Boutique Home"
          >
            <Image
              src="/images/mamica-logo.png"
              alt="Mamica Boutique logo"
              width={140}
              height={90}
              priority
              className="h-11 w-auto object-contain"
            />
          </Link>

          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={openSearch}
              className="p-2 text-[#0b4c25] cursor-pointer"
              aria-label="Search"
            >
              <Search className="w-5 h-5 stroke-[1.7]" />
            </button>

            <Link
              href="/wishlist"
              className="relative p-2 text-[#0b4c25]"
              aria-label="Wishlist"
            >
              <Heart className="w-5 h-5 stroke-[1.7]" />
              {savedCount > 0 && (
                <span className="absolute top-1 right-1 min-w-[14px] h-3.5 px-0.5 rounded-full bg-[#b79456] text-white text-[9px] font-semibold flex items-center justify-center">
                  {savedCount}
                </span>
              )}
            </Link>

            <button
              type="button"
              onClick={openDrawer}
              className="relative p-2 -mr-1 text-[#0b4c25] cursor-pointer"
              aria-label="Open shopping bag"
            >
              <ShoppingBag className="w-5 h-5 stroke-[1.7]" />
              {itemCount > 0 && (
                <span className="absolute top-1 right-0.5 min-w-[14px] h-3.5 px-0.5 rounded-full bg-[#0b4c25] text-[#ebd09d] text-[9px] font-semibold flex items-center justify-center">
                  {itemCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 z-[70] bg-[#041808]/45 backdrop-blur-[2px]"
              onClick={() => setMobileMenuOpen(false)}
            />
            <motion.aside
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ duration: 0.26, ease: "easeOut" }}
              className="fixed top-0 left-0 bottom-0 z-[80] w-[min(360px,88vw)] bg-[#fbf9f4] flex flex-col shadow-[var(--shadow-soft)]"
            >
              <div className="flex items-center justify-between px-5 h-16 border-b border-[#e5ded0]">
                <span className="font-display text-2xl text-[#0b4c25]">Menu</span>
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(false)}
                  className="p-2 text-[#16201a] cursor-pointer"
                  aria-label="Close menu"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto px-5 py-4 divide-y divide-[#ece7db]">
                <nav className="flex flex-col">
                  <Link
                    href="/"
                    onClick={() => setMobileMenuOpen(false)}
                    className="py-3.5 text-sm font-medium tracking-[0.06em] text-[#16201a] flex items-center justify-between border-b border-[#ece7db]"
                  >
                    <span>Home</span>
                    <ChevronRight className="w-4 h-4 text-[#b79456]" />
                  </Link>

                  <div className="border-b border-[#ece7db]">
                    <button
                      type="button"
                      onClick={() => setMobileCatOpen((v) => !v)}
                      className="w-full py-3.5 text-sm font-medium tracking-[0.06em] text-[#16201a] flex items-center justify-between cursor-pointer"
                    >
                      <span>Categories</span>
                      <ChevronDown
                        className={`w-4 h-4 text-[#b79456] transition-transform ${
                          mobileCatOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                    {mobileCatOpen && (
                      <div className="pl-4 pb-3 flex flex-col gap-2">
                        {CATEGORIES.map((cat) => (
                          <Link
                            key={cat.slug}
                            href={`/categories/${cat.slug}`}
                            onClick={() => setMobileMenuOpen(false)}
                            className="py-1.5 text-sm text-[#474b43] hover:text-[#0b4c25]"
                          >
                            {cat.name}
                          </Link>
                        ))}
                        <Link
                          href="/categories"
                          onClick={() => setMobileMenuOpen(false)}
                          className="py-1.5 text-xs uppercase tracking-[0.18em] text-[#806230]"
                        >
                          View All Categories
                        </Link>
                      </div>
                    )}
                  </div>

                  <Link
                    href="/shop"
                    onClick={() => setMobileMenuOpen(false)}
                    className="py-3.5 text-sm font-medium tracking-[0.06em] text-[#16201a] flex items-center justify-between border-b border-[#ece7db]"
                  >
                    <span>Shop All</span>
                    <ChevronRight className="w-4 h-4 text-[#b79456]" />
                  </Link>

                  <Link
                    href="/featured"
                    onClick={() => setMobileMenuOpen(false)}
                    className="py-3.5 text-sm font-medium tracking-[0.06em] text-[#16201a] flex items-center justify-between border-b border-[#ece7db]"
                  >
                    <span>Featured</span>
                    <ChevronRight className="w-4 h-4 text-[#b79456]" />
                  </Link>

                  <Link
                    href="/new-arrivals"
                    onClick={() => setMobileMenuOpen(false)}
                    className="py-3.5 text-sm font-medium tracking-[0.06em] text-[#16201a] flex items-center justify-between border-b border-[#ece7db]"
                  >
                    <span>New Arrivals</span>
                    <ChevronRight className="w-4 h-4 text-[#b79456]" />
                  </Link>

                  <Link
                    href="/about"
                    onClick={() => setMobileMenuOpen(false)}
                    className="py-3.5 text-sm font-medium tracking-[0.06em] text-[#16201a] flex items-center justify-between"
                  >
                    <span>About Us</span>
                    <ChevronRight className="w-4 h-4 text-[#b79456]" />
                  </Link>
                </nav>

                <div className="pt-5 pb-3">
                  <p className="text-[10px] uppercase tracking-[0.26em] text-[#806230] mb-3">
                    Quick Links
                  </p>
                  <div className="flex flex-col gap-3 text-sm text-[#474b43]">
                    <Link
                      href="/cart"
                      onClick={() => setMobileMenuOpen(false)}
                      className="flex items-center gap-2.5"
                    >
                      <ShoppingBag className="w-4 h-4 text-[#0b4c25]" />
                      Shopping Bag ({itemCount})
                    </Link>
                    <Link
                      href="/wishlist"
                      onClick={() => setMobileMenuOpen(false)}
                      className="flex items-center gap-2.5"
                    >
                      <Heart className="w-4 h-4 text-[#0b4c25]" />
                      Wishlist ({savedCount})
                    </Link>
                    <Link
                      href="/shipping"
                      onClick={() => setMobileMenuOpen(false)}
                      className="text-sm hover:text-[#0b4c25]"
                    >
                      Shipping & Delivery
                    </Link>
                    <Link
                      href="/contact"
                      onClick={() => setMobileMenuOpen(false)}
                      className="text-sm hover:text-[#0b4c25]"
                    >
                      Contact Us
                    </Link>
                  </div>
                </div>
              </div>

              <div className="p-5 pr-20 border-t border-[#e5ded0] bg-white">
                <Link
                  href={mounted && isAuthenticated ? "/account" : "/account/login"}
                  onClick={() => setMobileMenuOpen(false)}
                  className="block w-full text-center py-3.5 bg-[#0b4c25] text-white text-xs uppercase tracking-[0.22em] font-medium hover:bg-[#176538] transition-colors"
                >
                  {mounted && isAuthenticated
                    ? `My Account (${profile.firstName})`
                    : "Login / Register"}
                </Link>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
