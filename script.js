const websites = [
  // SEARCH ENGINES
  {name:"Google",icon:"🔍",desc:"World's popular search engine",cat:"Search",url:"https://www.google.com"},
  {name:"Bing",icon:"🌐",desc:"Microsoft search engine",cat:"Search",url:"https://www.bing.com"},
  {name:"Yahoo",icon:"🟣",desc:"Search, news and email",cat:"Search",url:"https://www.yahoo.com"},
  {name:"DuckDuckGo",icon:"🦆",desc:"Privacy-focused search",cat:"Search",url:"https://duckduckgo.com"},
  {name:"Wikipedia",icon:"📚",desc:"Free online encyclopedia",cat:"Education",url:"https://www.wikipedia.org"},

  // SOCIAL MEDIA
  {name:"Facebook",icon:"📘",desc:"Connect with people worldwide",cat:"Social",url:"https://www.facebook.com"},
  {name:"Instagram",icon:"📸",desc:"Photos, stories and reels",cat:"Social",url:"https://www.instagram.com"},
  {name:"TikTok",icon:"🎵",desc:"Short videos and entertainment",cat:"Social",url:"https://www.tiktok.com"},
  {name:"X",icon:"𝕏",desc:"News and social updates",cat:"Social",url:"https://x.com"},
  {name:"WhatsApp",icon:"💬",desc:"Messaging and communication",cat:"Social",url:"https://web.whatsapp.com"},
  {name:"Reddit",icon:"🤖",desc:"Communities and discussions",cat:"Social",url:"https://www.reddit.com"},
  {name:"LinkedIn",icon:"💼",desc:"Professional networking",cat:"Social",url:"https://www.linkedin.com"},
  {name:"Pinterest",icon:"📌",desc:"Ideas, photos and inspiration",cat:"Social",url:"https://www.pinterest.com"},
  {name:"Snapchat",icon:"👻",desc:"Photos and short stories",cat:"Social",url:"https://www.snapchat.com"},

  // AI TOOLS
  {name:"ChatGPT",icon:"🤖",desc:"AI assistant by OpenAI",cat:"AI",url:"https://chatgpt.com"},
  {name:"Google Gemini",icon:"✨",desc:"Google AI assistant",cat:"AI",url:"https://gemini.google.com"},
  {name:"Claude",icon:"🧠",desc:"AI assistant by Anthropic",cat:"AI",url:"https://claude.ai"},
  {name:"Microsoft Copilot",icon:"🚀",desc:"Microsoft AI assistant",cat:"AI",url:"https://copilot.microsoft.com"},

  // VIDEO & ENTERTAINMENT
  {name:"YouTube",icon:"▶️",desc:"Videos, music and creators",cat:"Video",url:"https://www.youtube.com"},
  {name:"Netflix",icon:"🎬",desc:"Movies and television",cat:"Video",url:"https://www.netflix.com"},
  {name:"Twitch",icon:"🎮",desc:"Live streaming and gaming",cat:"Video",url:"https://www.twitch.tv"},
  {name:"Spotify",icon:"🎧",desc:"Music and podcasts",cat:"Video",url:"https://open.spotify.com"},

  // SHOPPING
  {name:"Amazon",icon:"📦",desc:"Global online marketplace",cat:"Shopping",url:"https://www.amazon.com"},
  {name:"eBay",icon:"🛍️",desc:"Online shopping marketplace",cat:"Shopping",url:"https://www.ebay.com"},
  {name:"AliExpress",icon:"🛒",desc:"International online shopping",cat:"Shopping",url:"https://www.aliexpress.com"},
  {name:"Walmart",icon:"🏬",desc:"Shopping and retail",cat:"Shopping",url:"https://www.walmart.com"},

  // EDUCATION
  {name:"Khan Academy",icon:"🎓",desc:"Free learning resources",cat:"Education",url:"https://www.khanacademy.org"},
  {name:"Coursera",icon:"📖",desc:"Online courses and learning",cat:"Education",url:"https://www.coursera.org"},

  // TOOLS
  {name:"Canva",icon:"🎨",desc:"Graphic design and editing",cat:"Tools",url:"https://www.canva.com"},
  {name:"GitHub",icon:"💻",desc:"Code and development projects",cat:"Tools",url:"https://github.com"},
  {name:"Google Drive",icon:"☁️",desc:"Cloud storage and files",cat:"Tools",url:"https://drive.google.com"},
  {name:"Microsoft",icon:"🪟",desc:"Microsoft products and services",cat:"Tools",url:"https://www.microsoft.com"},
  {name:"Gmail",icon:"✉️",desc:"Google email service",cat:"Tools",url:"https://mail.google.com"}
];

const grid = document.getElementById("websiteGrid");
const searchInput = document.getElementById("searchInput");
const clearBtn = document.getElementById("clearBtn");
const emptyState = document.getElementById("emptyState");
const totalCount = document.getElementById("totalCount");
const categoryButtons = document.querySelectorAll(".categories button");

let selectedCategory = "All";

function renderWebsites(){

  const search = searchInput.value.toLowerCase().trim();

  const filtered = websites.filter(site => {

    const matchesSearch =
      site.name.toLowerCase().includes(search) ||
      site.desc.toLowerCase().includes(search) ||
      site.cat.toLowerCase().includes(search);

    const matchesCategory =
      selectedCategory === "All" ||
      site.cat === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  grid.innerHTML = "";

  filtered.forEach(site => {

    const card = document.createElement("article");
    card.className = "site-card";

    const icon = document.createElement("div");
    icon.className = "site-icon";
    icon.textContent = site.icon;

    const title = document.createElement("h3");
    title.textContent = site.name;

    const desc = document.createElement("p");
    desc.textContent = site.desc;

    const category = document.createElement("span");
    category.className = "site-category";
    category.textContent = site.cat;

    const link = document.createElement("a");
    link.className = "visit-btn";
    link.href = site.url;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.textContent = "Visit Website ↗";

    card.append(icon,title,desc,category,link);
    grid.appendChild(card);
  });

  totalCount.textContent =
    filtered.length + " WEBSITES";

  emptyState.hidden = filtered.length !== 0;
}

searchInput.addEventListener("input",renderWebsites);

clearBtn.addEventListener("click",()=>{
  searchInput.value = "";
  renderWebsites();
  searchInput.focus();
});

categoryButtons.forEach(button => {

  button.addEventListener("click",()=>{

    categoryButtons.forEach(btn =>
      btn.classList.remove("active")
    );

    button.classList.add("active");

    selectedCategory = button.dataset.category;

    renderWebsites();
  });
});

renderWebsites();
