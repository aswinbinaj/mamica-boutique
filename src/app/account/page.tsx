"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { LogOut, MapPin, Package, Plus, Trash2, User } from "lucide-react";
import { useAuthStore } from "@/store/auth";
import { useUIStore } from "@/store/ui";
import { formatPrice } from "@/lib/format";
import { Breadcrumbs } from "@/components/shop/Breadcrumbs";

export default function AccountPage() {
  const [mounted, setMounted] = useState(false);
  const [showAddrForm, setShowAddrForm] = useState(false);

  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);
  const profile = useAuthStore((s) => s.profile);
  const addresses = useAuthStore((s) => s.addresses);
  const orders = useAuthStore((s) => s.orders);
  const updateProfile = useAuthStore((s) => s.updateProfile);
  const addAddress = useAuthStore((s) => s.addAddress);
  const removeAddress = useAuthStore((s) => s.removeAddress);
  const setDefaultAddress = useAuthStore((s) => s.setDefaultAddress);
  const logout = useAuthStore((s) => s.logout);
  const showToast = useUIStore((s) => s.showToast);

  const [profileDraft, setProfileDraft] = useState(profile);
  const [addrDraft, setAddrDraft] = useState({
    label: "Home",
    fullName: "",
    line1: "",
    city: "",
    postcode: "",
    country: "United Kingdom",
  });

  useEffect(() => {
    setMounted(true);
    setProfileDraft(profile);
  }, [profile]);

  if (!mounted) return <div className="min-h-[60vh]" />;

  if (!isAuthenticated) {
    return (
      <div className="max-w-[600px] mx-auto px-5 py-20 text-center">
        <div className="w-16 h-16 rounded-full bg-[#efebe2] mx-auto flex items-center justify-center mb-4">
          <User className="w-7 h-7 text-[#806230] stroke-[1.5]" />
        </div>
        <h1 className="font-display text-4xl text-[#16201a]">Your Account</h1>
        <p className="mt-3 text-sm text-[#66695f]">
          Sign in to view your order history, saved addresses, and profile details.
        </p>
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <Link
            href="/account/login"
            className="px-8 py-3.5 bg-[#0b4c25] text-white text-xs uppercase tracking-[0.2em]"
          >
            Sign In
          </Link>
          <Link
            href="/account/register"
            className="px-8 py-3.5 border border-[#b79456] text-[#0b4c25] text-xs uppercase tracking-[0.2em]"
          >
            Create Account
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white min-h-[75vh] pb-20">
      <div className="bg-[#fbf9f4] border-b border-[#ece7db] py-10 md:py-12">
        <div className="max-w-[1320px] mx-auto px-5 md:px-10 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <Breadcrumbs
              items={[
                { name: "Home", href: "/" },
                { name: "My Account", href: "/account" },
              ]}
            />
            <h1 className="mt-4 font-display text-4xl md:text-5xl text-[#16201a]">
              Welcome, {profile.firstName}
            </h1>
            <p className="mt-1 text-xs text-[#66695f]">
              Mock customer session stored locally in your browser.
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              logout();
              showToast("You have signed out.", "info");
            }}
            className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-[#806230] hover:text-[#0b4c25] cursor-pointer self-start sm:self-auto"
          >
            <LogOut className="w-4 h-4" />
            Sign Out
          </button>
        </div>
      </div>

      <div className="max-w-[1320px] mx-auto px-5 md:px-10 pt-10 grid grid-cols-1 lg:grid-cols-2 gap-10">
        {/* Profile Details */}
        <section className="bg-[#fbf9f4] border border-[#e5ded0] p-6 md:p-8 space-y-5">
          <div className="flex items-center gap-2.5">
            <User className="w-4 h-4 text-[#0b4c25]" />
            <h2 className="font-display text-2xl text-[#0b4c25]">Profile Details</h2>
          </div>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              updateProfile(profileDraft);
              showToast("Profile updated.", "success");
            }}
            className="space-y-4"
          >
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-xs uppercase tracking-[0.14em] text-[#474b43] block mb-1">
                  First Name
                </label>
                <input
                  value={profileDraft.firstName}
                  onChange={(e) =>
                    setProfileDraft((p) => ({ ...p, firstName: e.target.value }))
                  }
                  className="w-full px-3 py-2 bg-white border border-[#d9d2c3] text-sm focus:outline-none focus:border-[#0b4c25]"
                />
              </div>
              <div>
                <label className="text-xs uppercase tracking-[0.14em] text-[#474b43] block mb-1">
                  Last Name
                </label>
                <input
                  value={profileDraft.lastName}
                  onChange={(e) =>
                    setProfileDraft((p) => ({ ...p, lastName: e.target.value }))
                  }
                  className="w-full px-3 py-2 bg-white border border-[#d9d2c3] text-sm focus:outline-none focus:border-[#0b4c25]"
                />
              </div>
            </div>
            <div>
              <label className="text-xs uppercase tracking-[0.14em] text-[#474b43] block mb-1">
                Email
              </label>
              <input
                type="email"
                value={profileDraft.email}
                onChange={(e) =>
                  setProfileDraft((p) => ({ ...p, email: e.target.value }))
                }
                className="w-full px-3 py-2 bg-white border border-[#d9d2c3] text-sm focus:outline-none focus:border-[#0b4c25]"
              />
            </div>
            <div>
              <label className="text-xs uppercase tracking-[0.14em] text-[#474b43] block mb-1">
                Phone
              </label>
              <input
                type="tel"
                value={profileDraft.phone}
                onChange={(e) =>
                  setProfileDraft((p) => ({ ...p, phone: e.target.value }))
                }
                className="w-full px-3 py-2 bg-white border border-[#d9d2c3] text-sm focus:outline-none focus:border-[#0b4c25]"
              />
            </div>
            <button
              type="submit"
              className="px-6 py-3 bg-[#0b4c25] text-white text-xs uppercase tracking-[0.2em] cursor-pointer hover:bg-[#176538]"
            >
              Save Changes
            </button>
          </form>
        </section>

        {/* Saved Addresses */}
        <section className="bg-[#fbf9f4] border border-[#e5ded0] p-6 md:p-8 space-y-5">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <MapPin className="w-4 h-4 text-[#0b4c25]" />
              <h2 className="font-display text-2xl text-[#0b4c25]">Saved Addresses</h2>
            </div>
            <button
              type="button"
              onClick={() => setShowAddrForm((v) => !v)}
              className="inline-flex items-center gap-1 text-xs uppercase tracking-[0.16em] text-[#0b4c25] hover:text-[#806230] cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              Add New
            </button>
          </div>

          {showAddrForm && (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (!addrDraft.line1 || !addrDraft.postcode) return;
                addAddress(addrDraft);
                setAddrDraft({
                  label: "Home",
                  fullName: "",
                  line1: "",
                  city: "",
                  postcode: "",
                  country: "United Kingdom",
                });
                setShowAddrForm(false);
                showToast("Address saved.", "success");
              }}
              className="bg-white border border-[#e5ded0] p-4 space-y-3"
            >
              <div className="grid grid-cols-2 gap-3">
                <input
                  placeholder="Label (Home, Work)"
                  value={addrDraft.label}
                  onChange={(e) =>
                    setAddrDraft((a) => ({ ...a, label: e.target.value }))
                  }
                  className="px-3 py-2 text-xs border border-[#d9d2c3]"
                />
                <input
                  placeholder="Full name"
                  value={addrDraft.fullName}
                  onChange={(e) =>
                    setAddrDraft((a) => ({ ...a, fullName: e.target.value }))
                  }
                  className="px-3 py-2 text-xs border border-[#d9d2c3]"
                />
              </div>
              <input
                placeholder="Address line 1 *"
                value={addrDraft.line1}
                onChange={(e) =>
                  setAddrDraft((a) => ({ ...a, line1: e.target.value }))
                }
                className="w-full px-3 py-2 text-xs border border-[#d9d2c3]"
                required
              />
              <div className="grid grid-cols-2 gap-3">
                <input
                  placeholder="City"
                  value={addrDraft.city}
                  onChange={(e) =>
                    setAddrDraft((a) => ({ ...a, city: e.target.value }))
                  }
                  className="px-3 py-2 text-xs border border-[#d9d2c3]"
                />
                <input
                  placeholder="Postcode *"
                  value={addrDraft.postcode}
                  onChange={(e) =>
                    setAddrDraft((a) => ({ ...a, postcode: e.target.value }))
                  }
                  className="px-3 py-2 text-xs border border-[#d9d2c3]"
                  required
                />
              </div>
              <button
                type="submit"
                className="px-5 py-2 bg-[#0b4c25] text-white text-[11px] uppercase tracking-[0.18em] cursor-pointer"
              >
                Save Address
              </button>
            </form>
          )}

          <div className="space-y-3">
            {addresses.map((addr) => (
              <div
                key={addr.id}
                className="bg-white border border-[#e5ded0] p-4 flex items-start justify-between gap-4"
              >
                <div className="text-xs text-[#474b43] space-y-0.5">
                  <p className="text-sm font-medium text-[#16201a]">
                    {addr.label}{" "}
                    {addr.isDefault && (
                      <span className="ml-2 px-2 py-0.5 bg-[#f4f0e8] text-[10px] uppercase tracking-[0.12em] text-[#0b4c25]">
                        Default
                      </span>
                    )}
                  </p>
                  <p>{addr.fullName}</p>
                  <p>{addr.line1}</p>
                  <p>
                    {addr.city}, {addr.postcode}
                  </p>
                  <p>{addr.country}</p>
                  {!addr.isDefault && (
                    <button
                      type="button"
                      onClick={() => setDefaultAddress(addr.id)}
                      className="mt-2 inline-block underline text-[#0b4c25] cursor-pointer"
                    >
                      Set as default
                    </button>
                  )}
                </div>
                <button
                  type="button"
                  onClick={() => removeAddress(addr.id)}
                  className="text-[#66695f] hover:text-red-700 cursor-pointer"
                  aria-label="Delete address"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </section>

        {/* Order History */}
        <section className="lg:col-span-2 bg-[#fbf9f4] border border-[#e5ded0] p-6 md:p-8 space-y-5">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <Package className="w-4 h-4 text-[#0b4c25]" />
              <h2 className="font-display text-2xl text-[#0b4c25]">Order History</h2>
            </div>
            <Link href="/wishlist" className="text-xs uppercase tracking-[0.16em] text-[#806230] hover:text-[#0b4c25]">
              View Saved Wishlist
            </Link>
          </div>

          <div className="overflow-x-auto bg-white border border-[#e5ded0]">
            <table className="w-full text-left border-collapse min-w-[560px]">
              <thead>
                <tr className="bg-[#0b4c25] text-[#ebd09d] text-[11px] uppercase tracking-[0.14em]">
                  <th className="py-3 px-4 font-medium">Order</th>
                  <th className="py-3 px-4 font-medium">Date</th>
                  <th className="py-3 px-4 font-medium">Status</th>
                  <th className="py-3 px-4 font-medium">Total</th>
                  <th className="py-3 px-4 font-medium text-right">Details</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#ece7db] text-sm">
                {orders.map((order) => (
                  <tr key={order.id} className="hover:bg-[#fbf9f4]">
                    <td className="py-3.5 px-4 font-medium text-[#16201a]">
                      {order.id}
                    </td>
                    <td className="py-3.5 px-4 text-[#474b43]">{order.createdAt}</td>
                    <td className="py-3.5 px-4">
                      <span className="px-2.5 py-0.5 text-[11px] bg-[#f4f0e8] border border-[#b79456]/40 text-[#0b4c25]">
                        {order.status}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 font-medium text-[#0b4c25]">
                      {formatPrice(order.total)}
                    </td>
                    <td className="py-3.5 px-4 text-right">
                      <Link
                        href={`/account/orders/${order.id}`}
                        className="text-xs uppercase tracking-[0.16em] text-[#0b4c25] underline underline-offset-4 hover:text-[#806230]"
                      >
                        View
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </div>
  );
}
