"use client";

import { useState } from "react";
import NextImage from "next/image";
import type { Banner, BlogPost, Coupon, InstagramPost, Order, Product, Quote, Review, Settings } from "@/lib/types";
import { uid } from "@/lib/format";
import { OCCASIONS } from "./adminOccasions";
import { logoutAction, saveCms, uploadImage } from "@/app/admin/actions";

type Data = {
  products: Product[];
  banners: Banner[];
  quotes: Quote[];
  reviews: Review[];
  blog: BlogPost[];
  coupons: Coupon[];
  orders: Order[];
  instagram: InstagramPost[];
  settings: Settings;
};

const TABS = ["Products", "Banners", "Coupons", "Reviews", "Quotes", "Journal", "Orders", "Instagram", "Settings"] as const;

export function AdminDashboard({ initial }: { initial: Data }) {
  const [tab, setTab] = useState<(typeof TABS)[number]>("Products");
  const [data, setData] = useState(initial);
  const [msg, setMsg] = useState("");

  async function save(col: keyof Data, payload: unknown) {
    setMsg("Saving...");
    try {
      const res = await saveCms(col, payload);
      const text = res.ok ? "Saved. Your website is updated." : res.error || "Could not save. Please try again.";
      setMsg(text);
      window.setTimeout(() => setMsg(""), res.ok ? 4000 : 7000);
    } catch {
      setMsg("Could not save. Check the image URL or your connection and try again.");
      window.setTimeout(() => setMsg(""), 7000);
    }
  }

  async function upload(file: File) {
    const fd = new FormData();
    fd.set("file", file);
    const d = await uploadImage(fd);
    if (d.ok) return d.url;
    setMsg(d.error);
    return "";
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-serif text-4xl">Studio dashboard</h1>
          <p className="text-sm text-muted">Change anything with simple forms. No coding required.</p>
        </div>
        <form action={logoutAction}>
          <button className="text-sm" type="submit">
            Log out
          </button>
        </form>
      </div>
      {msg && <p role="status" aria-live="polite" className="fixed right-5 top-5 z-100 max-w-sm rounded-2xl bg-forest px-5 py-3 text-sm text-ivory shadow-2xl">{msg}</p>}
      <div className="mt-6 flex flex-wrap gap-2">
        {TABS.map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`rounded-full px-4 py-2 text-sm ${tab === t ? "btn-gold" : "btn-outline"}`}
          >
            {t}
          </button>
        ))}
      </div>

      {tab === "Products" && (
        <ProductsTab
          products={data.products}
          onChange={(products) => setData({ ...data, products })}
          onSave={() => save("products", data.products)}
          upload={upload}
        />
      )}
      {tab === "Banners" && (
        <SimpleList
          title="Homepage banners & offers"
          items={data.banners}
          blank={() => ({
            id: uid("b"),
            title: "New offer",
            subtitle: "",
            cta: "Shop",
            href: "/shop",
            image: data.settings.heroImage,
            type: "weekly" as const,
            active: true,
          })}
          fields={["title", "subtitle", "cta", "href", "image", "type"]}
          onChange={(banners) => setData({ ...data, banners })}
          onSave={() => save("banners", data.banners)}
        />
      )}
      {tab === "Coupons" && (
        <SimpleList
          title="Discount coupons"
          items={data.coupons}
          blank={() => ({
            id: uid("c"),
            code: "NEW10",
            type: "percent" as const,
            value: 10,
            minOrder: 0,
            active: true,
          })}
          fields={["code", "type", "value", "minOrder", "expiresAt"]}
          onChange={(coupons) => setData({ ...data, coupons })}
          onSave={() => save("coupons", data.coupons)}
        />
      )}
      {tab === "Reviews" && (
        <SimpleList
          title="Customer reviews"
          items={data.reviews}
          blank={() => ({
            id: uid("r"),
            name: "",
            location: "",
            rating: 5,
            text: "",
            featured: true,
            date: new Date().toISOString().slice(0, 10),
          })}
          fields={["name", "location", "rating", "text", "image", "videoUrl", "date"]}
          onChange={(reviews) => setData({ ...data, reviews })}
          onSave={() => save("reviews", data.reviews)}
        />
      )}
      {tab === "Quotes" && (
        <SimpleList
          title="Love quotes"
          items={data.quotes}
          blank={() => ({ id: uid("q"), text: "", author: "", active: true })}
          fields={["text", "author"]}
          onChange={(quotes) => setData({ ...data, quotes })}
          onSave={() => save("quotes", data.quotes)}
        />
      )}
      {tab === "Journal" && (
        <SimpleList
          title="Blog posts"
          items={data.blog}
          blank={() => ({
            id: uid("bl"),
            slug: "new-story",
            title: "",
            excerpt: "",
            content: "",
            image: data.settings.heroImage,
            date: new Date().toISOString().slice(0, 10),
            published: true,
          })}
          fields={["title", "slug", "excerpt", "content", "image", "date"]}
          onChange={(blog) => setData({ ...data, blog })}
          onSave={() => save("blog", data.blog)}
        />
      )}
      {tab === "Instagram" && (
        <SimpleList
          title="Instagram gallery (paste image links or upload via Products then copy URL)"
          items={data.instagram}
          blank={() => ({ id: uid("ig"), image: "", href: "https://instagram.com/bloomsheaven", caption: "" })}
          fields={["image", "href", "caption"]}
          onChange={(instagram) => setData({ ...data, instagram })}
          onSave={() => save("instagram", data.instagram)}
        />
      )}
      {tab === "Orders" && (
        <div className="mt-8 space-y-4">
          <h2 className="font-serif text-2xl">Orders</h2>
          {data.orders.map((o, i) => (
            <div key={o.id} className="luxury-card rounded-2xl p-4 text-sm">
              <p className="font-serif text-lg">
                {o.customerName || "WhatsApp / web"} · {o.status} · {o.channel}
              </p>
              <p>{o.address}</p>
              <p>{o.items.map((it) => `${it.name} x${it.quantity}`).join(", ")}</p>
              <p>Total {o.total}</p>
              <select
                value={o.status}
                onChange={(e) => {
                  const orders = [...data.orders];
                  orders[i] = { ...o, status: e.target.value as Order["status"] };
                  setData({ ...data, orders });
                }}
              >
                {["new", "confirmed", "delivered", "cancelled"].map((st) => (
                  <option key={st}>{st}</option>
                ))}
              </select>
            </div>
          ))}
          {!data.orders.length && <p className="text-muted">No web checkout orders yet. WhatsApp orders appear in your phone.</p>}
          <Save onClick={() => save("orders", data.orders)} />
        </div>
      )}
      {tab === "Settings" && (
        <SettingsTab
          settings={data.settings}
          onChange={(settings) => setData({ ...data, settings })}
          onSave={() => save("settings", data.settings)}
          upload={upload}
        />
      )}
    </div>
  );
}

function Save({ onClick, disabled }: { onClick: () => void; disabled?: boolean }) {
  return (
    <button disabled={disabled} className="btn-gold mt-4 rounded-full px-8 py-3 disabled:cursor-not-allowed disabled:opacity-50" onClick={onClick}>
      Save changes
    </button>
  );
}

function Field({
  label,
  value,
  onChange,
  area,
}: {
  label: string;
  value: string | number | undefined;
  onChange: (v: string) => void;
  area?: boolean;
}) {
  return (
    <label className="block text-xs uppercase tracking-widest text-muted">
      {label}
      {area ? (
        <textarea className="mt-1 w-full rounded-xl border border-rose/20 p-2 text-sm text-ink" rows={4} value={value ?? ""} onChange={(e) => onChange(e.target.value)} />
      ) : (
        <input className="mt-1 w-full rounded-xl border border-rose/20 p-2 text-sm text-ink" value={value ?? ""} onChange={(e) => onChange(e.target.value)} />
      )}
    </label>
  );
}

function SimpleList<T extends { id: string }>({
  title,
  items,
  blank,
  fields,
  onChange,
  onSave,
}: {
  title: string;
  items: T[];
  blank: () => T;
  fields: string[];
  onChange: (items: T[]) => void;
  onSave: () => void;
}) {
  return (
    <div className="mt-8">
      <h2 className="font-serif text-2xl">{title}</h2>
      <button className="btn-outline mt-4 rounded-full px-4 py-2 text-sm" onClick={() => onChange([blank(), ...items])}>
        Add new
      </button>
      <div className="mt-4 space-y-6">
        {items.map((item, i) => (
          <div key={item.id} className="luxury-card grid gap-3 rounded-2xl p-4 md:grid-cols-2">
            {fields.map((f) => (
              <Field
                key={f}
                label={f}
                area={f === "text" || f === "content" || f === "excerpt"}
                value={(item as Record<string, unknown>)[f] as string}
                onChange={(v) => {
                  const next = [...items];
                  next[i] = { ...item, [f]: f === "rating" || f === "value" || f === "minOrder" ? Number(v) : v };
                  onChange(next);
                }}
              />
            ))}
            <button className="text-left text-sm text-rose" onClick={() => onChange(items.filter((_, j) => j !== i))}>
              Remove
            </button>
          </div>
        ))}
      </div>
      <Save onClick={onSave} />
    </div>
  );
}

function ProductsTab({
  products,
  onChange,
  onSave,
  upload,
}: {
  products: Product[];
  onChange: (p: Product[]) => void;
  onSave: () => void;
  upload: (f: File) => Promise<string>;
}) {
  const [open, setOpen] = useState<string | null>(products[0]?.id || null);
  return (
    <div className="mt-8">
      <button
        className="btn-outline rounded-full px-4 py-2 text-sm"
        onClick={() => {
          const p: Product = {
            id: uid("p"),
            slug: "new-bouquet",
            name: "New Bouquet",
            price: 3000,
            images: [],
            category: "Bouquets",
            occasions: [],
            description: "",
            shortDescription: "",
            variants: [{ id: uid("v"), name: "Standard", price: 3000, stock: 10 }],
            stock: 10,
            featured: false,
            bestseller: false,
            tags: [],
            colors: [],
            relatedIds: [],
          };
          onChange([p, ...products]);
          setOpen(p.id);
        }}
      >
        Add new product
      </button>
      <div className="mt-4 space-y-3">
        {products.map((p, i) => (
          <div key={p.id} className="luxury-card rounded-2xl p-4">
            <button className="flex w-full justify-between text-left" onClick={() => setOpen(open === p.id ? null : p.id)}>
              <span className="font-serif text-xl">{p.name}</span>
              <span className="text-sm text-muted">{p.price}</span>
            </button>
            {open === p.id && (
              <div className="mt-4 grid gap-3 md:grid-cols-2">
                <Field label="Name" value={p.name} onChange={(v) => patch(i, { name: v })} />
                <Field label="URL name (slug)" value={p.slug} onChange={(v) => patch(i, { slug: v })} />
                <Field label="Price" value={p.price} onChange={(v) => patch(i, { price: Number(v) })} />
                <Field label="Compare at price" value={p.compareAtPrice || ""} onChange={(v) => patch(i, { compareAtPrice: v ? Number(v) : undefined })} />
                <Field label="Stock" value={p.stock} onChange={(v) => patch(i, { stock: Number(v) })} />
                <Field label="Category" value={p.category} onChange={(v) => patch(i, { category: v })} />
                <Field label="Short description" value={p.shortDescription} onChange={(v) => patch(i, { shortDescription: v })} />
                <div className="md:col-span-2">
                  <Field label="Full description" area value={p.description} onChange={(v) => patch(i, { description: v })} />
                </div>
                <Field
                  label="Image URLs (comma separated)"
                  area
                  value={p.images.join(", ")}
                  onChange={(v) => patch(i, { images: v.split(",").map((s) => s.trim()).filter(Boolean) })}
                />
                <label className="text-xs uppercase tracking-widest text-muted">
                  Upload image
                  <input
                    type="file"
                    accept="image/*"
                    className="mt-1 block"
                    onChange={async (e) => {
                      const f = e.target.files?.[0];
                      if (!f) return;
                      const url = await upload(f);
                      if (url) patch(i, { images: [...p.images, url] });
                    }}
                  />
                </label>
                <label className="flex items-center gap-2 text-sm">
                  <input type="checkbox" checked={p.featured} onChange={(e) => patch(i, { featured: e.target.checked })} /> Featured
                </label>
                <label className="flex items-center gap-2 text-sm">
                  <input type="checkbox" checked={p.bestseller} onChange={(e) => patch(i, { bestseller: e.target.checked })} /> Bestseller
                </label>
                <div className="md:col-span-2 flex flex-wrap gap-2">
                  {OCCASIONS.map((o) => (
                    <label key={o} className="text-xs">
                      <input
                        type="checkbox"
                        checked={p.occasions.includes(o)}
                        onChange={(e) =>
                          patch(i, {
                            occasions: e.target.checked ? [...p.occasions, o] : p.occasions.filter((x) => x !== o),
                          })
                        }
                      />{" "}
                      {o}
                    </label>
                  ))}
                </div>
                <Field
                  label="Sizes (name:price:stock, one per line)"
                  area
                  value={p.variants.map((v) => `${v.name}:${v.price}:${v.stock}`).join("\n")}
                  onChange={(v) =>
                    patch(i, {
                      variants: v.split("\n").filter(Boolean).map((line) => {
                        const [name, price, stock] = line.split(":");
                        return { id: uid("v"), name, price: Number(price || 0), stock: Number(stock || 0) };
                      }),
                    })
                  }
                />
                <button className="text-sm text-rose" onClick={() => onChange(products.filter((_, j) => j !== i))}>
                  Remove product
                </button>
              </div>
            )}
          </div>
        ))}
      </div>
      <Save onClick={onSave} />
    </div>
  );

  function patch(i: number, partial: Partial<Product>) {
    const next = [...products];
    next[i] = { ...products[i], ...partial };
    onChange(next);
  }
}

function SettingsTab({
  settings,
  onChange,
  onSave,
  upload,
}: {
  settings: Settings;
  onChange: (s: Settings) => void;
  onSave: () => void;
  upload: (f: File) => Promise<string>;
}) {
  const [imageStatus, setImageStatus] = useState<"checking" | "valid" | "invalid">(settings.heroImage ? "valid" : "invalid");
  const [uploading, setUploading] = useState(false);
  const set = (k: keyof Settings, v: string | number | boolean) => onChange({ ...settings, [k]: v });

  function checkHeroImage(url: string) {
    set("heroImage", url);
    if (!url.trim()) {
      setImageStatus("invalid");
      return;
    }

    let valid = false;
    try {
      if (url.startsWith("/")) valid = true;
      else {
        const parsed = new URL(url);
        valid = parsed.protocol === "http:" || parsed.protocol === "https:";
      }
    } catch {
      valid = false;
    }

    if (!valid) {
      setImageStatus("invalid");
      return;
    }

    setImageStatus("checking");
    const image = new window.Image();
    image.onload = () => setImageStatus("valid");
    image.onerror = () => setImageStatus("invalid");
    image.src = url;
  }

  return (
    <div className="mt-8 grid gap-3 md:grid-cols-2">
      <p className="md:col-span-2 font-serif text-2xl">Website & WhatsApp settings</p>
      <Field label="Business WhatsApp number (digits, with country code)" value={settings.whatsapp} onChange={(v) => set("whatsapp", v)} />
      <Field label="Phone" value={settings.phone} onChange={(v) => set("phone", v)} />
      <Field label="Email" value={settings.email} onChange={(v) => set("email", v)} />
      <Field label="Address" value={settings.address} onChange={(v) => set("address", v)} />
      <Field label="City" value={settings.city} onChange={(v) => set("city", v)} />
      <Field label="City delivery charge" value={settings.deliveryCity} onChange={(v) => set("deliveryCity", Number(v))} />
      <Field label="Other city delivery charge" value={settings.deliveryOther} onChange={(v) => set("deliveryOther", Number(v))} />
      <Field label="Free delivery above" value={settings.freeDeliveryAbove} onChange={(v) => set("freeDeliveryAbove", Number(v))} />
      <Field label="Hero headline" value={settings.heroHeadline} onChange={(v) => set("heroHeadline", v)} />
      <Field label="Hero subheadline" value={settings.heroSubheadline} onChange={(v) => set("heroSubheadline", v)} />
      <div className="md:col-span-2">
        <Field label="Hero image URL" value={settings.heroImage} onChange={checkHeroImage} />
        <label className="mt-3 block text-xs uppercase tracking-widest text-muted">
          Or upload a hero image
          <input
            type="file"
            accept="image/jpeg,image/png,image/webp,image/avif,image/gif"
            className="mt-1 block"
            disabled={uploading}
            onChange={async (e) => {
              const file = e.target.files?.[0];
              if (!file) return;
              setUploading(true);
              const url = await upload(file);
              setUploading(false);
              if (url) checkHeroImage(url);
            }}
          />
        </label>
        {settings.heroImage && (
          <div className="mt-3 h-48 overflow-hidden rounded-xl border border-rose/20">
            <NextImage src={settings.heroImage} alt="Hero preview" width={1200} height={480} unoptimized className="h-48 w-full object-cover" />
          </div>
        )}
        {imageStatus === "checking" && <p className="mt-2 text-sm text-muted">Checking hero image...</p>}
        {imageStatus === "invalid" && <p className="mt-2 text-sm text-rose">Please choose a valid JPG, PNG, GIF, WEBP or AVIF image link/file.</p>}
        {imageStatus === "valid" && <p className="mt-2 text-sm text-green-700">Hero image is ready.</p>}
      </div>
      <Field label="About title" value={settings.aboutTitle} onChange={(v) => set("aboutTitle", v)} />
      <div className="md:col-span-2">
        <Field label="About story" area value={settings.aboutBody} onChange={(v) => set("aboutBody", v)} />
      </div>
      <Field label="SEO title" value={settings.seoTitle} onChange={(v) => set("seoTitle", v)} />
      <Field label="SEO description" value={settings.seoDescription} onChange={(v) => set("seoDescription", v)} />
      <Field label="Scarcity banner text" value={settings.scarcityText} onChange={(v) => set("scarcityText", v)} />
      <Field label="Exit offer text" value={settings.exitIntentOffer} onChange={(v) => set("exitIntentOffer", v)} />
      <Field label="Instagram handle" value={settings.instagramHandle} onChange={(v) => set("instagramHandle", v)} />
      <Field label="Admin password" value={settings.adminPassword} onChange={(v) => set("adminPassword", v)} />
      <Field label="Newsletter discount %" value={settings.newsletterDiscountPercent} onChange={(v) => set("newsletterDiscountPercent", Number(v))} />
      <Save onClick={onSave} />
    </div>
  );
}
