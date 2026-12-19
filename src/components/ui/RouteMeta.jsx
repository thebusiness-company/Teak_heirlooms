import { useEffect } from "react";
import { useLocation } from "react-router-dom";

const SITE_URL = "https://teakheirlooms.com";

const DEFAULT_META = {
  title: "Teak Heirlooms | Handcrafted Solid Teak Furniture & Interiors",
  description:
    "Discover handcrafted solid teak wood furniture, bespoke designs, ready-to-ship collections, and full-home interior design services by Teak Heirlooms.",
  robots: "index, follow",
};

const ROUTE_META = {
  "/": DEFAULT_META,
  "/shop": {
    title: "Shop Teak Furniture | Teak Heirlooms",
    description:
      "Browse handcrafted solid teak sofas, dining tables, beds, cabinets, and home decor made to last generations.",
  },
  "/RDship": {
    title: "Ready to Ship Teak Furniture | Teak Heirlooms",
    description:
      "Shop in-stock handcrafted teak furniture ready for quick dispatch across India.",
  },
  "/interior-design": {
    title: "Interior Design Services | Teak Heirlooms",
    description:
      "Bespoke residential interior design crafted around solid teak woodwork. Share your project details for a consultation.",
  },
  "/design-solution": {
    title: "Design Solutions | Teak Heirlooms",
    description:
      "End-to-end furniture and space planning solutions tailored to your home by Teak Heirlooms artisans.",
  },
  "/Bfurniture": {
    title: "Bespoke Teak Furniture | Teak Heirlooms",
    description:
      "Commission custom-built solid teak furniture crafted to your exact dimensions, finishes, and style.",
  },
  "/collections": {
    title: "Collections | Teak Heirlooms",
    description:
      "Explore curated teak wood furniture collections designed for timeless living spaces.",
  },
  "/room": {
    title: "Shop by Room | Teak Heirlooms",
    description:
      "Discover solid teak furniture curated for living rooms, dining rooms, bedrooms, and study spaces.",
  },
  "/contact": {
    title: "Contact Us | Teak Heirlooms",
    description:
      "Get in touch with Teak Heirlooms for furniture enquiries, showroom visits, and custom design consultations.",
  },
  "/shipping-delivery": {
    title: "Shipping & Delivery | Teak Heirlooms",
    description:
      "Learn about Teak Heirlooms shipping timelines, delivery guidelines, and packaging care.",
  },
  "/terms": {
    title: "Terms & Conditions | Teak Heirlooms",
    description:
      "Read the terms and conditions governing purchases and use of the Teak Heirlooms website.",
  },
  "/login": {
    title: "Sign In | Teak Heirlooms",
    description: "Sign in to your Teak Heirlooms account.",
    robots: "noindex, nofollow",
  },
  "/signup": {
    title: "Create Account | Teak Heirlooms",
    description: "Create a Teak Heirlooms account.",
    robots: "noindex, nofollow",
  },
  "/cart": {
    title: "Shopping Cart | Teak Heirlooms",
    description: "Review items in your Teak Heirlooms shopping cart.",
    robots: "noindex, nofollow",
  },
  "/profile": {
    title: "Your Profile | Teak Heirlooms",
    description: "Manage your Teak Heirlooms profile details.",
    robots: "noindex, nofollow",
  },
  "/orderaddress": {
    title: "Checkout Address | Teak Heirlooms",
    description: "Select a delivery address for your Teak Heirlooms order.",
    robots: "noindex, nofollow",
  },
  "/orderstatus": {
    title: "Order Status | Teak Heirlooms",
    description: "Track your Teak Heirlooms order status.",
    robots: "noindex, nofollow",
  },
  "/orderdetails": {
    title: "Order Details | Teak Heirlooms",
    description: "View details for your Teak Heirlooms order.",
    robots: "noindex, nofollow",
  },
};

function setMetaTag(name, content) {
  let tag = document.querySelector(`meta[name="${name}"]`);
  if (!tag) {
    tag = document.createElement("meta");
    tag.setAttribute("name", name);
    document.head.appendChild(tag);
  }
  tag.setAttribute("content", content);
}

function setCanonical(href) {
  let link = document.querySelector('link[rel="canonical"]');
  if (!link) {
    link = document.createElement("link");
    link.setAttribute("rel", "canonical");
    document.head.appendChild(link);
  }
  link.setAttribute("href", href);
}

const RouteMeta = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    const isPrivatePrefix =
      pathname.startsWith("/order-confirmation") ||
      pathname.startsWith("/dashboard");
    const meta =
      ROUTE_META[pathname] ||
      (isPrivatePrefix
        ? { ...DEFAULT_META, robots: "noindex, nofollow" }
        : DEFAULT_META);

    document.title = meta.title;
    setMetaTag("description", meta.description);
    setMetaTag("robots", meta.robots || "index, follow");
    setCanonical(`${SITE_URL}${pathname === "/" ? "/" : pathname}`);
  }, [pathname]);

  return null;
};

export default RouteMeta;
