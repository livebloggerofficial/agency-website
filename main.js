const mobileMenuBtn = document.getElementById("mobile-menu-btn");
const mobileMenu = document.getElementById("mobile-menu");
const mobileMenuClose = document.getElementById("mobile-menu-close");
const mobileMenuLinks = document.querySelectorAll(".mobile-menu-link");

if (mobileMenuBtn) {
  mobileMenuBtn.addEventListener("click", () => {
    mobileMenu.classList.remove("hidden");
    document.body.style.overflow = "hidden";
  });
}

if (mobileMenuClose) {
  mobileMenuClose.addEventListener("click", () => {
    mobileMenu.classList.add("hidden");
    document.body.style.overflow = "";
  });
}

mobileMenuLinks.forEach((link) => {
  link.addEventListener("click", () => {
    mobileMenu.classList.add("hidden");
    document.body.style.overflow = "";
  });
});

// Services/Capabilities
const services = [
  {
    icon: "language",
    title: "WEB ARCHITECTURE",
    description:
      "RAW PERFORMANCE AND SCALABLE CODE. WE DON'T JUST DESIGN; WE ENGINEER EXPERIENCES.",
  },
  {
    icon: "search",
    title: "SEARCH DOMINANCE",
    description:
      "DATA-DRIVEN VISIBILITY STRATEGIES. IF THEY CAN'T FIND YOU, YOU DON'T EXIST.",
  },
  {
    icon: "smartphone",
    title: "MOBILE SYSTEMS",
    description:
      "FUNCTIONAL APPLICATIONS FOR IOS AND ANDROID. NATIVE PERFORMANCE, ZERO FRICTION.",
  },
  {
    icon: "campaign",
    title: "DIRECT MARKETING",
    description:
      "AGGRESSIVE CAMPAIGNS. TARGETED REACH. MEASURABLE CONVERSION METRICS ONLY.",
  },
  {
    icon: "palette",
    title: "IDENTITY DESIGN",
    description:
      "VISUAL STORYTELLING WITH SHARP EDGES. WE BUILD BRANDS THAT DEMAND ATTENTION.",
  },
  {
    icon: "cloud",
    title: "INFRASTRUCTURE",
    description:
      "CLOUD SOLUTIONS FOR THE MODERN ERA. SCALABLE. SECURE. UNCOMPROMISING.",
  },
];

const stats = [
  {
    value: "200+",
    label: "Completed Units",
  },
  {
    value: "98%",
    label: "Success Rate",
  },
  {
    value: "10+",
    label: "Years Active",
  },
  {
    value: "24/7",
    label: "Operational",
  },
];

const portfolio = [
  {
    category: "Web",
    title: "FINTECH DASHBOARD",
    image: "/images/work1.png",
  },
  {
    category: "Mobile",
    title: "TRAVEL COMPANION",
    image: "/images/work2.png",
  },
  {
    category: "Brand",
    title: "ECOLIFE IDENTITY",
    image: "/images/work3.png",
  },
];

const testimonials = [
  {
    quote:
      "AGENCYX COMPLETELY TRANSFORMED OUR ONLINE PRESENCE. THEIR TEAM IS PROFESSIONAL, CREATIVE, AND INCREDIBLY EASY TO WORK WITH.",
    name: "Sarah Jenkins",
    position: "CEO, TechStart",
    avatar: "/images/testimonial1.png",
    style: "light",
  },
  {
    quote:
      "THE ROI WE'VE SEEN SINCE LAUNCHING OUR NEW SITE HAS BEEN INCREDIBLE. THEY REALLY UNDERSTAND HOW TO DESIGN FOR CONVERSION.",
    name: "Michael Chen",
    position: "Director, FutureFlow",
    avatar: "/images/testimonial2.png",
    style: "dark",
  },
  {
    quote:
      "THEIR BRANDING WORK WAS EXCEPTIONAL. THEY CAPTURED THE ESSENCE OF OUR COMPANY PERFECTLY.",
    name: "Elena Rodriguez",
    position: "Lead, EcoGoods",
    avatar: "/images/testimonial3.png",
    style: "light",
  },
];

const pricingPlans = [
  {
    name: "Starter",
    price: "$999",
    features: ["5 PAGE SYSTEM", "FULL RESPONSIVITY", "BASE SEO"],
    buttonText: "Select",
    buttonStyle: "bg-white text-black",
    recommended: false,
  },
  {
    name: "Elite",
    price: "$2,499",
    features: [
      "15 PAGE SYSTEM",
      "ADVANCED SEO",
      "CMS INTEGRATION",
      "BRAND ARCHITECTURE",
    ],
    buttonText: "Select",
    buttonStyle: "bg-primary border-2 border-black text-black",
    recommended: true,
    style: "primary",
  },
  {
    name: "Custom",
    price: "P.O.A.",
    features: ["UNLIMITED SCALE", "CUSTOM WEB APPS", "DEDICATED SUPPORT"],
    buttonText: "Contact Sales",
    buttonStyle: "bg-white text-black",
    recommended: false,
  },
];

const footerLinks = {
  organization: [
    { text: "About", href: "#" },
    { text: "Careers", href: "#" },
    { text: "Press", href: "#" },
    { text: "Legal", href: "#" },
  ],
  capabilities: [
    { text: "Development", href: "#" },
    { text: "System", href: "#" },
    { text: "Search", href: "#" },
    { text: "Identity", href: "#" },
  ],
};

function renderServices() {
  const container = document.getElementById("services-container");
  if (!container) return;

  container.innerHTML = services
    .map(
      (service) => `
        <div class="p-12 agencyx-border hover:bg-black hover:text-white transition-colors"
          >
            <span class="material-symbols-outlined mb-8 !text-6xl"
              >${service.icon}</span
            >
            <h3 class="text-3xl font-black mb-4">${service.title}</h3>
            <p class="text-lg">${service.description}</p>
        </div>`,
    )
    .join("");
}

function renderStats() {
  const container = document.getElementById("stats-container");
  if (!container) return;

  container.innerHTML = stats
    .map(
      (stat) => `
      <div class="p-10 bg-white">
        <div class="text-6xl font-black mb-2">${stat.value}</div>
        <div class="text-sm font-bold uppercase tracking-widest">${stat.label}</div>
      </div>
    `,
    )
    .join("");
}

function renderPortfolio() {
  const container = document.getElementById("portfolio-container");
  if (!container) return;

  container.innerHTML = portfolio
    .map(
      (item) => `
      <div class="group agencyx-border agencyx-shadow">
        <div class="aspect-[4/3] overflow-hidden">
          <img
            class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
            src="${item.image}"
            alt=""
          />
        </div>
        <div class="p-8">
          <span class="text-sm font-bold uppercase text-gray-500"
            >Category: ${item.category}</span
          >
          <h3 class="text-3xl font-black mt-2">${item.title}</h3>
        </div>
      </div>
    `,
    )
    .join("");
}

function renderTestimonials() {
  const container = document.getElementById("testimonials-container");
  if (!container) return;

  container.innerHTML = testimonials
    .map((testimonial) => {
      const isLight = testimonial.style === "light";
      const bgClass = isLight ? "bg-white" : "bg-black text-white";
      const iconBg = isLight
        ? "bg-black text-primary"
        : "bg-primary text-black";
      const borderClass = isLight ? "border-black" : "border-white";
      const positionColor = isLight ? "" : "text-gray-400";

      return `
      <div class="agencyx-border p-10 ${bgClass} relative">
        <div class="absolute -top-6 -left-6 w-16 h-16 agencyx-border flex items-center justify-center ${iconBg}">
          <span class="material-symbols-outlined !text-4xl">format_quote</span>
        </div>
        <p class="text-lg font-bold italic mb-8">"${testimonial.quote}"</p>
        <div class="flex items-center gap-4 border-t-2 ${borderClass} pt-6">
          <div class="w-12 h-12 agencyx-border grayscale-img">
            <img class="object-cover" src="${testimonial.avatar}" />
          </div>

          <div>
            <h4 class="font-black">${testimonial.name}</h4>
            <p class="text-xs font-bold uppercase ${positionColor}">${testimonial.position}</p>
          </div>
        </div>
      </div>
    `;
    })
    .join("");
}

function renderPricing() {
  const container = document.getElementById("pricing-container");
  if (!container) return;

  container.innerHTML = pricingPlans
    .map((plan) => {
      const isPrimary = plan.style === "primary";
      const bgClass = isPrimary ? "bg-primary text-black" : "";
      const iconColor = isPrimary ? "" : "text-primary";

      return `
      <div class="p-12 ${bgClass} flex flex-col relative">
        ${
          plan.recommended
            ? `<div class="absolute top-0 right-0 bg-black text-primary font-black px-4 py-2 text-sm uppercase">Recommended</div>`
            : ""
        }
        <h3 class="text-4xl font-black mb-4">${plan.name}</h3>
        <div class="text-6xl font-black mb-8">${plan.price}</div>
        <ul class="space-y-4 mb-12 flex-grow">
          ${plan.features
            .map(
              (feature) => `
              <li class="flex items-center gap-4 font-bold uppercase">
                <span class="material-symbols-outlined ${iconColor}">check_box</span>${feature}
              </li>
            `,
            )
            .join("")}
        </ul>
        <button class="w-full py-4 ${plan.buttonStyle} font-black uppercase text-xl agencyx-shadow">${plan.buttonText}</button>
      </div>
    `;
    })
    .join("");
}

function renderFooterLinks() {
  const orgContainer = document.getElementById("footer-organization");
  const capContainer = document.getElementById("footer-capabilities");

  if (orgContainer) {
    orgContainer.innerHTML = footerLinks.organization
      .map(
        (link) =>
          `<li><a class="hover:bg-primary px-1" href="${link.href}">${link.text}</a></li>`,
      )
      .join("");
  }

  if (capContainer) {
    capContainer.innerHTML = footerLinks.capabilities
      .map(
        (link) =>
          `<li><a class="hover:bg-primary px-1" href="${link.href}">${link.text}</a></li>`,
      )
      .join("");
  }
}

renderServices();
renderStats();
renderPortfolio();
renderTestimonials();
renderPricing();
renderFooterLinks();
