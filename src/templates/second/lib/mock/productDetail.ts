import type { ProductDetailData } from "@/templates/second/types/productDetail";
import { AVAILABLE_CATEGORIES } from "./categories";

export const mockProductDetail: ProductDetailData = {
  id: "iphone-14-pro-max-purple",
  slug: "iphone-14-pro-max-purple",
  brand: "Apple",
  name: "Apple iPhone 14 Pro Max",
  price: 1399,
  originalPrice: 1499,
  discountPercentage: 12,
  rating: 4.8,
  reviewCount: 125,
  inStock: true,
  shortDescription:
    "Enhanced capabilities thanks to an enlarged display of 6.7 inches and work without recharging throughout the day. Incredible photos as in weak, yesand in bright lightning the new systemwith two cameras",
  
  breadcrumb: [
    { label: "Home", href: "/", icon: "home" },
    { label: "Phones", href: "/category/phones" },
    { label: "Apple iPhone 14 Pro Max", href: "/product/iphone-14-pro-max-purple" },
  ],

  categoryChips: AVAILABLE_CATEGORIES.map((c) => ({
    id: c.id,
    slug: c.slug,
    label: c.title,
    icon: c.id,
  })),
  activeCategoryChipId: "phones",

  images: [
    {
      id: "img-1",
      src: "/second/images/product-detail/iphone-14-pro-max-purple-main.png",
      alt: "Apple iPhone 14 Pro Max in Deep Purple front and angle view",
      width: 413,
      height: 516,
    },
    {
      id: "img-2",
      src: "/second/images/product-detail/iphone-14-pro-max-thumb-2.png",
      alt: "Apple iPhone 14 Pro Max back and camera system",
      width: 250,
      height: 250,
    },
    {
      id: "img-3",
      src: "/second/images/product-detail/iphone-14-pro-max-thumb-3.png",
      alt: "Apple iPhone 14 Pro Max side profile",
      width: 250,
      height: 250,
    },
    {
      id: "img-4",
      src: "/second/images/product-detail/iphone-14-pro-max-thumb-4.png",
      alt: "Apple iPhone 14 Pro Max angle view",
      width: 250,
      height: 250,
    },
    {
      id: "img-5",
      src: "/second/images/product-detail/iphone-14-pro-max-purple-main.png",
      alt: "Apple iPhone 14 Pro Max Deep Purple overview",
      width: 413,
      height: 516,
    },
  ],

  colors: [
    { id: "space-black", name: "Space Black", hex: "#1E2022" },
    { id: "silver", name: "Silver", hex: "#E5E7EB" },
    { id: "gold", name: "Gold", hex: "#F5E3C8" },
    { id: "deep-purple", name: "Deep Purple", hex: "#594F63" },
  ],
  defaultColorId: "deep-purple",

  regions: [
    { id: "esim-jp", name: "E-Sim JP" },
    { id: "esim-usa", name: "E-Sim USA" },
    { id: "sim-esim-aus", name: "SIM+eSim AUS" },
  ],
  defaultRegionId: "esim-usa",

  storages: [
    { id: "1tb", name: "1TB" },
    { id: "2tb", name: "2TB" },
    { id: "512gb", name: "512GB" },
    { id: "256gb", name: "256GB" },
    { id: "128gb", name: "128GB" },
  ],
  defaultStorageId: "2tb",

  quickSpecs: [
    { id: "qs-1", icon: "screen", label: "Screen size", value: '6.7"' },
    { id: "qs-2", icon: "cpu", label: "CPU", value: "Apple A16 Bionic" },
    { id: "qs-3", icon: "mainCamera", label: "Main camera", value: "48-12-12 MP" },
    { id: "qs-4", icon: "frontCamera", label: "Front-camera", value: "12 MP" },
    { id: "qs-5", icon: "cores", label: "Number of Cores", value: "6" },
    { id: "qs-6", icon: "battery", label: "Battery capacity", value: "4323 mAh" },
  ],

  serviceBadges: [
    {
      id: "badge-delivery",
      icon: "delivery",
      title: "Free Delivery",
      subtitle: "1-2 day",
    },
    {
      id: "badge-stock",
      icon: "stock",
      title: "In Stock",
      subtitle: "Today",
    },
    {
      id: "badge-guarantee",
      icon: "guarantee",
      title: "Guaranteed",
      subtitle: "1 year",
    },
  ],

  specifications: [
    {
      id: "spec-display",
      category: "Display",
      items: [
        { id: "d-size", label: "Size", value: "6.7‑inch" },
        {
          id: "d-type",
          label: "Type",
          value: "Super Retina XDR display All‑screen OLED display",
        },
        {
          id: "d-res",
          label: "Resolution",
          value: "2796‑by‑1290-pixel resolution at 460 ppi",
        },
        {
          id: "d-refresh",
          label: "Refresh Rate",
          value: "ProMotion technology with adaptive refresh rates up to 120Hz",
        },
        {
          id: "d-brightness",
          label: "Brightness",
          value:
            "1,000 nits max brightness (typical); 1,600 nits peak brightness (HDR); 2,000 nits peak brightness (outdoor)",
        },
        {
          id: "d-features",
          label: "Features",
          value:
            "Dynamic Island • Always-On display • ProMotion technology with adaptive refresh rates up to 120Hz • HDR display • True Tone • Wide colour (P3) • Haptic Touch • 20,00,000:1 contrast ratio (typical) • 1,000 nits max brightness (typical); 1,600 nits peak brightness (HDR); 2,000 nits peak brightness (outdoor) • Fingerprint-resistant oleophobic coating • Support for display of multiple languages and characters simultaneously",
        },
      ],
    },
    {
      id: "spec-processor",
      category: "Processor",
      items: [
        { id: "p-chipset", label: "Chipset", value: "A17 Pro chip" },
        {
          id: "p-cpu",
          label: "CPU Type",
          value: "6‑core CPU with 2 performance and 4 efficiency cores • 16‑core Neural Engine",
        },
        { id: "p-gpu", label: "GPU", value: "6‑core GPU" },
      ],
    },
    {
      id: "spec-camera",
      category: "Rear Camera",
      items: [
        {
          id: "c-res",
          label: "Resolution",
          value: "Pro camera system (48MP Main, 12MP Ultra Wide, and 12MP Telephoto)",
        },
        {
          id: "c-features",
          label: "Features",
          value:
            "48MP Main: 24 mm, ƒ/1.78 aperture, second‑generation sensor‑shift optical image stabilization, 100% Focus Pixels, support for super‑high‑resolution photos (24MP and 48MP) • 12MP Ultra Wide: 13 mm, ƒ/2.2 aperture and 120° field of view, 100% Focus Pixels • 12MP 2x Telephoto: 48 mm, ƒ/1.78 aperture • 12MP 5x Telephoto: 120 mm, ƒ/2.8 aperture, 3D sensor‑shift OIS and autofocus • 5x optical zoom in, 2x optical zoom out; 10x optical zoom range • Digital zoom up to 25x • Sapphire crystal lens cover • Adaptive True Tone flash • Photonic Engine • Deep Fusion • Smart HDR 5 • Night mode portraits enabled by LiDAR Scanner • Apple ProRAW",
        },
        {
          id: "c-video",
          label: "Video Recording",
          value:
            "4K video recording at 24 fps, 25 fps, 30 fps or 60 fps • 1080p HD video recording at 25 fps, 30 fps or 60 fps • Cinematic mode up to 4K HDR at 30 fps • Action mode up to 2.8K at 60 fps • HDR video recording with Dolby Vision up to 4K at 60 fps • ProRes video recording up to 4K at 60 fps • Log video recording • Macro video recording, including slow motion and time lapse • Stereo recording",
        },
      ],
    },
  ],

  fullDescription: [
    {
      id: "desc-overview",
      title: "iPhone 14 Pro Max",
      content:
        "The iPhone 14 Pro Max features a 6.7-inch Super Retina XDR display with all-screen OLED technology. It boasts a 2796by1290 pixel resolution at 460 ppi and ProMotion technology with configurable refresh rates up to 120Hz. The display boasts a typical maximum brightness of 1,000 nits, a peak HDR brightness of 1,600 nits, and an incredible outdoor peak brightness of 2,000 nits. Among the features are Dynamic Island, Always-On display, True Tone technology, broad color (P3) compatibility, Haptic Touch, a stunning 20,00,000:1 contrast ratio (typical), and a fingerprint-resistant oleophobic coating. It also supports the display of many languages and characters at the same time. For faster data transfer and communication speeds, connect via USB 3 and Wi-Fi 6E.",
    },
    {
      id: "desc-processor",
      title: "Processor & Storage",
      content:
        "The Apple iPhone 14 Pro Max is powered by the A17 Pro processor, which has a 6-core CPU with 2 performance and 4 efficiency cores, as well as a 16-core Neural Engine. The GPU is a 6-core monster. This model comes with 8GB of RAM and 256GB, 512GB, 1TB of internal storage, providing plenty of space for programs, photographs, and movies. Unfortunately, there is no option for expanded storage.",
    },
    {
      id: "desc-camera",
      title: "Camera",
      content:
        "The iPhone 14 Pro Max camera system on the back includes a 48MP Main camera with many sophisticated capabilities, a 12MP Ultra Wide camera with a wide field of view, and a 12MP Telephoto camera with 3x optical zoom in, 2x optical zoom out, and up to 15x digital zoom. These cameras provide a broad range of features, including Night mode, ProRAW compatibility, and 4K video recording at up to 60 frames per second with HDR. The Sapphire crystal lens cover, as well as significant software upgrades such as Deep Fusion and Smart HDR 5, provide exceptional photographic experiences. The TrueDepth front camera, with 12MP resolution and an f/1.9 aperture, supports features such as Animoji, Memoji, Night mode, and 4K video recording at up to 60 fps with HDR. It complements the rear cameras, providing excellent selfie and video call capabilities.",
    },
    {
      id: "desc-connectivity",
      title: "Network & Connectivity",
      content:
        "It has a 5G connectivity (sub-6 GHz), Gigabit LTE, Wi-Fi 6E (802.11ax), Bluetooth 5.3, and Precision dual-frequency GPS for precise positioning. It supports NFC with reader mode and has a USB-C connector for charging and data transmission.",
    },
  ],

  warranty: {
    warrantyPeriod: "1 Year Official Apple Limited Warranty",
    returnPolicy: "30-Day Hassle-Free Replacement / Return Guarantee",
    coverage: [
      "Full hardware breakdown and internal component coverage",
      "Free technical phone and online diagnostics support",
      "Genuine replacement parts through authorized Apple Service Centers",
      "Protection against manufacturing defects in materials and workmanship",
    ],
    claimProcess: [
      "Contact Salezy 24/7 Support with your order ID and device serial number",
      "Ship or bring the item to any authorized service center",
      "Receive automated updates and resolution within 3-5 business days",
    ],
  },

  reviewsSummary: {
    averageRating: 4.8,
    totalReviews: 125,
    distribution: [
      { label: "Excellent", count: 100, percentage: 80 },
      { label: "Average", count: 9, percentage: 7 },
      { label: "Below Average", count: 67, percentage: 54 },
      { label: "Poor", count: 45, percentage: 36 },
    ],
  },

  reviews: [
    {
      id: "rev-1",
      author: {
        name: "Grace Carey",
        avatar: "/second/images/product-detail/avatar-grace-carey.png",
      },
      date: "24 January,2026",
      rating: 4,
      comment:
        "I was a bit nervous to be buying a secondhand phone from Amazon, but I couldn’t be happier with my purchase!! I have a pre-paid data plan so I was worried that this phone wouldn’t connect with my data plan, since the new phones don’t have the physical Sim tray anymore, but couldn’t have been easier! I bought an Unlocked black iPhone 14 Pro Max in excellent condition and everything is PERFECT. It was super easy to set up and the phone works and looks great. It truly was in excellent condition. Highly recommend!!!🖤",
    },
    {
      id: "rev-2",
      author: {
        name: "Ronald Richards",
        avatar: "/second/images/product-detail/avatar-ronald-richards.png",
      },
      date: "24 January,2026",
      rating: 5,
      comment:
        "This phone has 1T storage and is durable. Plus all the new iPhones have a C port! Apple is phasing out the current ones! (All about the Benjamin’s) So if you want a phone that’s going to last grab an iPhone 14 pro max and get several cords and plugs.",
    },
    {
      id: "rev-3",
      author: {
        name: "Darcy King",
        avatar: "/second/images/product-detail/avatar-darcy-king.png",
      },
      date: "24 January,2026",
      rating: 4,
      comment:
        "I might be the only one to say this but the camera is a little funky. Hoping it will change with a software update: otherwise, love this phone! Came in great condition",
      images: [
        "/second/images/product-detail/review-attachment-1.png",
        "/second/images/product-detail/review-attachment-2.png",
      ],
    },
    {
      id: "rev-4",
      author: {
        name: "John Malcolm",
        avatar: "/second/images/product-detail/avatar-john-malcolm.png",
      },
      date: "24 January,2026",
      rating: 3,
      comment:
        "In Washington, it is already difficult to surprise with the opening of a new institution, but it is still possible. Especially if it is a True Cost project. Here you pay an entrance fee and get meals at cost price.",
    },
  ],

  relatedProducts: [
    {
      id: "rel-1",
      name: "JBL GO 4 Black Portable Bluetooth Speaker",
      imageSrc: "/second/images/products/jbl-go-4-black.png",
      imageAlt: "JBL GO 4 Black Portable Bluetooth Speaker",
      price: 960,
      originalPrice: 1160,
      rating: 5,
      reviewCount: 65,
      href: "/product/jbl-go-4-black",
    },
    {
      id: "rel-2",
      name: "Wi-Fi Dome IP Camera",
      imageSrc: "/second/images/products/wifi-dome-camera.png",
      imageAlt: "Wi-Fi Dome IP Camera",
      price: 960,
      originalPrice: 1160,
      rating: 5,
      reviewCount: 65,
      href: "/product/wifi-dome-camera",
    },
    {
      id: "rel-3",
      name: "TP-Link Archer AX53 V1",
      imageSrc: "/second/images/products/tplink-archer-ax53.png",
      imageAlt: "TP-Link Archer AX53 V1 Gigabit Router",
      price: 960,
      originalPrice: 1160,
      rating: 5,
      reviewCount: 65,
      href: "/product/tplink-archer-ax53",
    },
    {
      id: "rel-4",
      name: "WEOFLY Conquer 2 Black",
      imageSrc: "/second/images/products/weofly-conquer-2.png",
      imageAlt: "WEOFLY Conquer 2 Black Smart Watch",
      price: 960,
      originalPrice: 1160,
      rating: 5,
      reviewCount: 65,
      href: "/product/weofly-conquer-2",
    },
    {
      id: "rel-5",
      name: "Apple iPad Pro M4 Edition",
      imageSrc: "/second/images/categories/tablets-apple-devices.webp",
      imageAlt: "Apple iPad Pro M4 Edition",
      price: 1099,
      originalPrice: 1199,
      rating: 4.9,
      reviewCount: 120,
      href: "/product/ipad-pro-phone",
    },
  ],
};
