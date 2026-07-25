// ================================
// MAILFLOW — DATA
// ================================

const flows = [
  {
    id: 1, icon: "🛒", title: "Abandoned Cart Flow",
    desc: "Your single highest-ROI automation. 3-email sequence: immediate reminder → social proof → final discount. Recovers 10–15% of abandoned carts on autopilot.",
    openRate: "47%", revenue: "$12K/mo", difficulty: "Easy",
    colorClass: "", fmClass1: "purple", fmClass2: "green"
  },
  {
    id: 2, icon: "👋", title: "Welcome Series",
    desc: "First impression matters. 5-email sequence that introduces your brand story, bestsellers, and social proof. Sets expectations and builds the relationship from day one.",
    openRate: "52%", revenue: "$8K/mo", difficulty: "Easy",
    colorClass: "fc-pink", fmClass1: "pink", fmClass2: "green"
  },
  {
    id: 3, icon: "📦", title: "Post-Purchase Flow",
    desc: "Most underused flow in eCommerce. Thank you → product tips → review request → cross-sell. Increases repeat purchase rate by 28% and generates 5-star reviews.",
    openRate: "38%", revenue: "$6K/mo", difficulty: "Easy",
    colorClass: "fc-cyan", fmClass1: "cyan", fmClass2: "green"
  },
  {
    id: 4, icon: "💤", title: "Win-Back Flow",
    desc: "Reactivate customers who haven't bought in 90–180 days. 3-email sequence with escalating incentives. Recovers 8–12% of lapsed customers at near-zero cost.",
    openRate: "22%", revenue: "$4K/mo", difficulty: "Medium",
    colorClass: "fc-green", fmClass1: "green", fmClass2: "purple"
  },
  {
    id: 5, icon: "👀", title: "Browse Abandonment Flow",
    desc: "Targets visitors who viewed a product but didn't add to cart. Lower intent than cart abandonment, but massive volume. 2-email sequence with product highlights.",
    openRate: "18%", revenue: "$5K/mo", difficulty: "Medium",
    colorClass: "", fmClass1: "purple", fmClass2: "pink"
  },
  {
    id: 6, icon: "🎂", title: "Birthday / VIP Flow",
    desc: "Personal touches win loyalty. Send a birthday discount, VIP early access, or anniversary reward. These emails have the highest conversion rate of any flow — 8–12%.",
    openRate: "60%", revenue: "$3K/mo", difficulty: "Easy",
    colorClass: "fc-pink", fmClass1: "pink", fmClass2: "cyan"
  },
];

const strategies = [
  {
    id: 1, emoji: "🎯", cat: "segmentation", catLabel: "Segmentation",
    title: "RFM Segmentation for Shopify",
    desc: "Segment by Recency, Frequency, and Monetary value. Identify your Champions, Loyal Customers, At-Risk buyers, and Lapsed customers — then message each group differently.",
    openRate: "+42%", conversion: "+38%", difficulty: "Medium",
    badge: "sb-purple", badgeLabel: "🔥 High Impact",
    bg: "linear-gradient(135deg, #1a0533 0%, #0d0a1a 100%)",
    sort_impact: 95, sort_diff: 2, sort_id: 1
  },
  {
    id: 2, emoji: "🛒", cat: "flows", catLabel: "Automated Flows",
    title: "3-Email Cart Recovery Sequence",
    desc: "Email 1 (1hr): Gentle reminder. Email 2 (24hr): Social proof + FAQ. Email 3 (72hr): 10% discount with urgency. This sequence alone can add $5–15K/month to mid-size stores.",
    openRate: "+47%", conversion: "+15%", difficulty: "Easy",
    badge: "sb-pink", badgeLabel: "⚡ Quick Win",
    bg: "linear-gradient(135deg, #1a0520 0%, #0d0a1a 100%)",
    sort_impact: 98, sort_diff: 1, sort_id: 2
  },
  {
    id: 3, emoji: "✍️", cat: "copywriting", catLabel: "Copywriting",
    title: "Subject Line Formula That Gets Opens",
    desc: "The FOMO formula: [Number/Emoji] + [Curiosity gap] + [Benefit]. Example: '🔥 3 hours left — your cart expires at midnight'. Test 2 subject lines every send.",
    openRate: "+35%", conversion: "+22%", difficulty: "Easy",
    badge: "sb-cyan", badgeLabel: "✨ Beginner",
    bg: "linear-gradient(135deg, #001a1a 0%, #0d0a1a 100%)",
    sort_impact: 88, sort_diff: 1, sort_id: 3
  },
  {
    id: 4, emoji: "📱", cat: "design", catLabel: "Email Design",
    title: "Mobile-First Email Templates",
    desc: "Single column, 600px max width, 16px+ font, 44px CTA buttons. Hero image that works at 375px. Text-only fallback for Gmail. This alone improves mobile CTR by 40%.",
    openRate: "+28%", conversion: "+40%", difficulty: "Easy",
    badge: "sb-purple", badgeLabel: "📱 Must-Do",
    bg: "linear-gradient(135deg, #0a0533 0%, #0d0a1a 100%)",
    sort_impact: 85, sort_diff: 1, sort_id: 4
  },
  {
    id: 5, emoji: "⚡", cat: "campaigns", catLabel: "Campaigns",
    title: "Flash Sale Campaign in 24 Hours",
    desc: "3-email flash sale: Announcement → Midday reminder → Last chance (2hr countdown). Add a countdown timer GIF. Segmented to engaged subscribers only for best deliverability.",
    openRate: "+44%", conversion: "+55%", difficulty: "Medium",
    badge: "sb-pink", badgeLabel: "💰 Revenue",
    bg: "linear-gradient(135deg, #1a0520 0%, #0d0a1a 100%)",
    sort_impact: 92, sort_diff: 2, sort_id: 5
  },
  {
    id: 6, emoji: "🧹", cat: "segmentation", catLabel: "Segmentation",
    title: "List Cleaning to Boost Deliverability",
    desc: "Sunset unengaged subscribers after 90 days of no opens. Run a win-back campaign first. A clean list of 5,000 outperforms a dirty list of 50,000 every time.",
    openRate: "+45%", conversion: "+30%", difficulty: "Easy",
    badge: "sb-cyan", badgeLabel: "🛡️ Protect",
    bg: "linear-gradient(135deg, #001a0a 0%, #0d0a1a 100%)",
    sort_impact: 80, sort_diff: 1, sort_id: 6
  },
  {
    id: 7, emoji: "🤖", cat: "flows", catLabel: "Automated Flows",
    title: "AI-Powered Product Recommendations",
    desc: "Use Klaviyo's predictive analytics to send personalized product recommendations based on each customer's purchase and browse history. Lifts repeat purchase rate by 34%.",
    openRate: "+33%", conversion: "+34%", difficulty: "Hard",
    badge: "sb-purple", badgeLabel: "🤖 Advanced",
    bg: "linear-gradient(135deg, #1a0533 0%, #0d0a1a 100%)",
    sort_impact: 90, sort_diff: 3, sort_id: 7
  },
  {
    id: 8, emoji: "📊", cat: "campaigns", catLabel: "Campaigns",
    title: "Weekly Email Newsletter Strategy",
    desc: "Send value-first content weekly: tips, how-tos, customer stories, new arrivals. Keep promotional content under 30%. Brands sending weekly newsletters see 2.5x higher LTV.",
    openRate: "+25%", conversion: "+18%", difficulty: "Medium",
    badge: "sb-pink", badgeLabel: "📅 Ongoing",
    bg: "linear-gradient(135deg, #1a0520 0%, #0d0a1a 100%)",
    sort_impact: 75, sort_diff: 2, sort_id: 8
  },
  {
    id: 9, emoji: "🎁", cat: "copywriting", catLabel: "Copywriting",
    title: "Personalization Beyond First Name",
    desc: "Go beyond [First Name]. Personalize by: last product category bought, city, loyalty tier, days since last purchase. Dynamic content blocks in Klaviyo make this simple.",
    openRate: "+52%", conversion: "+28%", difficulty: "Medium",
    badge: "sb-cyan", badgeLabel: "✨ Personal",
    bg: "linear-gradient(135deg, #001a1a 0%, #0d0a1a 100%)",
    sort_impact: 87, sort_diff: 2, sort_id: 9
  },
];

let activeCat = "all";
let activeSort = "impact";

// ================================
// RENDER FLOWS
// ================================
function renderFlows() {
  const grid = document.getElementById("flowsGrid");
  if (!grid) return;
  grid.innerHTML = flows.map(f => `
    <div class="flow-card ${f.colorClass}">
      <div class="flow-num">${String(f.id).padStart(2, "0")}</div>
      <div class="flow-icon">${f.icon}</div>
      <h3>${f.title}</h3>
      <p>${f.desc}</p>
      <div class="flow-metrics">
        <div class="fm">
          <div class="fm-val ${f.fmClass1}">${f.openRate}</div>
          <div class="fm-lbl">Open Rate</div>
        </div>
        <div class="fm">
          <div class="fm-val ${f.fmClass2}">${f.revenue}</div>
          <div class="fm-lbl">Est. Revenue</div>
        </div>
        <div class="fm">
          <div class="fm-val" style="color:var(--gray)">${f.difficulty}</div>
          <div class="fm-lbl">Difficulty</div>
        </div>
      </div>
    </div>
  `).join("");
  animateCards(".flow-card");
}

// ================================
// RENDER STRATEGIES
// ================================
function renderStrategies() {
  const grid = document.getElementById("stratGrid");
  if (!grid) return;

  let list = activeCat === "all" ? [...strategies] : strategies.filter(s => s.cat === activeCat);
  if (activeSort === "difficulty") list.sort((a, b) => a.sort_diff - b.sort_diff);
  else if (activeSort === "newest") list.sort((a, b) => b.sort_id - a.sort_id);
  else list.sort((a, b) => b.sort_impact - a.sort_impact);

  if (!list.length) {
    grid.innerHTML = `<div style="grid-column:1/-1;text-align:center;padding:60px;color:#5A5780;">No strategies in this category yet.</div>`;
    return;
  }

  grid.innerHTML = list.map(s => `
    <div class="strat-card">
      <div class="strat-img" style="background:${s.bg}">
        <span>${s.emoji}</span>
        <span class="strat-badge ${s.badge}">${s.badgeLabel}</span>
      </div>
      <div class="strat-body">
        <span class="strat-cat">${s.catLabel}</span>
        <h3 class="strat-title">${s.title}</h3>
        <p class="strat-desc">${s.desc}</p>
        <div class="strat-data">
          <div class="sd">
            <div class="sd-val purple">${s.openRate}</div>
            <div class="sd-lbl">Open Rate</div>
          </div>
          <div class="sd">
            <div class="sd-val pink">${s.conversion}</div>
            <div class="sd-lbl">Conversion</div>
          </div>
          <div class="sd">
            <div class="sd-val green">${s.difficulty}</div>
            <div class="sd-lbl">Difficulty</div>
          </div>
        </div>
      </div>
      <div class="strat-foot">
        <button class="strat-btn" onclick="handleStrategy('${s.title}')">Read Full Strategy →</button>
      </div>
    </div>
  `).join("");
  animateCards(".strat-card");
}

// ================================
// SCROLL REVEAL
// ================================
function animateCards(selector) {
  const cards = document.querySelectorAll(selector);
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.style.opacity = "1";
        e.target.style.transform = e.target.style.transform.replace("translateY(20px)", "translateY(0)") || "translateY(0)";
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.08 });
  cards.forEach((c, i) => {
    c.style.opacity = "0";
    c.style.transitionDelay = `${i * 60}ms`;
    io.observe(c);
  });
}

// ================================
// STRATEGY CLICK
// ================================
function handleStrategy(title) {
  alert(`📧 Strategy: ${title}\n\nIn a real blog this opens the full article.\n\n✅ Step-by-step implementation guide\n✅ Klaviyo setup walkthrough\n✅ Copy templates included\n\n💡 Subscribe below to get 15 free email templates!`);
}

// ================================
// FILTER
// ================================
function initFilters() {
  document.querySelectorAll(".pill").forEach(pill => {
    pill.addEventListener("click", () => {
      document.querySelectorAll(".pill").forEach(p => p.classList.remove("active"));
      pill.classList.add("active");
      activeCat = pill.dataset.cat;
      renderStrategies();
      document.getElementById("strategies").scrollIntoView({ behavior: "smooth", block: "start" });
    });
  });
}

// ================================
// SORT
// ================================
function initSort() {
  document.getElementById("sortEl").addEventListener("change", e => {
    activeSort = e.target.value;
    renderStrategies();
  });
}

// ================================
// MOBILE MENU
// ================================
function initMobileMenu() {
  const btn = document.getElementById("hamburger");
  const menu = document.getElementById("mobileMenu");
  btn.addEventListener("click", () => menu.classList.toggle("open"));
  menu.querySelectorAll("a").forEach(a => a.addEventListener("click", () => menu.classList.remove("open")));
}

// ================================
// NEWSLETTER
// ================================
function initNewsletter() {
  document.getElementById("nlBtn").addEventListener("click", () => {
    const name = document.getElementById("nlName").value.trim();
    const email = document.getElementById("nlEmail").value.trim();
    if (!name) { alert("Please enter your first name."); return; }
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      alert("Please enter a valid email address."); return;
    }
    const btn = document.getElementById("nlBtn");
    btn.textContent = "Sending...";
    btn.disabled = true;
    setTimeout(() => {
      document.getElementById("nlSuccess").style.display = "block";
      btn.style.display = "none";
      document.getElementById("nlName").value = "";
      document.getElementById("nlEmail").value = "";
    }, 1200);
  });
}

// ================================
// NAVBAR GLOW ON SCROLL
// ================================
function initNavScroll() {
  window.addEventListener("scroll", () => {
    const nav = document.querySelector(".navbar");
    if (window.scrollY > 8) {
      nav.style.boxShadow = "0 2px 30px rgba(124,58,237,0.15)";
      nav.style.borderBottom = "1px solid rgba(124,58,237,0.2)";
    } else {
      nav.style.boxShadow = "none";
      nav.style.borderBottom = "1px solid #1E1B35";
    }
  });
}

// ================================
// 3D TILT ON TOOL CARDS
// ================================
function init3DTilt() {
  document.querySelectorAll(".tool-3d-card").forEach(card => {
    card.addEventListener("mousemove", e => {
      const rect = card.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      card.style.transform = `translateY(-8px) rotateX(${-y * 8}deg) rotateY(${x * 8}deg)`;
    });
    card.addEventListener("mouseleave", () => {
      card.style.transform = "translateY(0) rotateX(0) rotateY(0)";
    });
  });
}

// ================================
// INIT ALL
// ================================
document.addEventListener("DOMContentLoaded", () => {
  renderFlows();
  renderStrategies();
  initFilters();
  initSort();
  initMobileMenu();
  initNewsletter();
  initNavScroll();
  setTimeout(init3DTilt, 500);
});
