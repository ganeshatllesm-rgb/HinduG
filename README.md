# Samsara Retail Intelligence: Hindu Rituals E-Commerce Dashboard

A premium, interactive e-commerce analytics and trend intelligence dashboard designed for spiritual and devotional product markets. This tool tracks real-time social listening trends, maps them semantically to your inventory categories, and provides converting social media caption strategies.

---

## 🌟 Key Features

### 1. Phase 1: Social Listening & Trend Detection
* Tracks **15 active trending tags** across platforms (Instagram Reels, YouTube Shorts, Twitter/X, Reddit, Pinterest, Facebook).
* Filters trends instantly by **engagement volume** (Viral, High, Medium) and **source platform**.
* Search bar allows rapid keyword filtering against tags, contexts, or mapped categories.

### 2. Phase 2: Semantic Inventory Mapping
* Maps social media trends to **19 custom inventory categories** (e.g., Ganesha Idols, Pooja Samagri, Camphors, Yantras, Sacred Threads).
* Provides detailed e-commerce mapping rationales explaining why the relationship makes sense.
* Recommends high-converting product bundles and cross-sell ideas.

### 3. Phase 3: Cross-Platform Sales Intelligence
* Details the **Top 5 Bestselling Products** with pricing ranges based on cross-platform data (Amazon, Flipkart, Etsy, Meesho, IndiaMART).
* Articulates the emotional and ritual needs driving purchases.
* Displays a dedicated **"Convert Caption" social media preview box** with an interactive **"Copy Caption"** button that leverages the browser Clipboard API and triggers a custom smooth visual toast notification.

---

## 🛠️ Tech Stack & Assets
* **Structure:** HTML5 Semantic Layout
* **Styling:** CSS3 Custom Properties (Variables), Linear Gradients, Glassmorphism, Responsive Grid/Flexbox Layouts, Micro-animations.
* **Logic:** Vanilla ES6 Javascript
* **Fonts:** Google Fonts ([Outfit](https://fonts.google.com/specimen/Outfit) for modern readability, [Cinzel](https://fonts.google.com/specimen/Cinzel) for premium branding)
* **Icons:** [FontAwesome 6.4.0 CDN](https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css)

---

## 📁 File Structure
```bash
C:\AntiGG/
├── index.html                # Main interactive dashboard file
├── style.css                 # Custom premium stylesheet (Dark Luxury Theme)
├── app.js                    # Core logic, dataset, filters, and copying actions
├── inventory_categories.csv  # Raw list of the 19 inventory categories
├── mapped_trends.csv         # Export of mapped data in CSV format
├── map_trends.js             # Utility script to validate and sync CSV categories
└── README.md                 # Project documentation (This file)
```

---

## 🚀 How to Run the Dashboard

### Option 1: Direct File Launch (Recommended)
You can open the dashboard directly in your preferred web browser:
* Double-click [index.html](file:///C:/AntiGG/index.html) or open the path in Chrome, Edge, or Firefox.

### Option 2: Using a Local HTTP Server
For standard development setups, start a static server in the root directory:
```bash
# Python 3
python -m http.server 8000

# Node.js http-server
npx http-server
```
Then visit `http://localhost:8000` in your browser.

---

## 📊 Inventory Action Focus
> [!IMPORTANT]
> **RECOMMENDED INVENTORY ACTION**: Stock up heavily on Bhimseni Camphor and pre-order clay Ganesha idols to capitalize on the upcoming Shravan month and Ganesh Chaturthi festival cycles.
