// Samsara Retail Intelligence Dashboard Javascript

// Data Source: Social Media Trend Detections (15 items)
const trendsData = [
  {
    tag: '#GrihaPravesh',
    volume: 'High',
    context: 'New home entry rituals and housewarming decor',
    platform: 'Instagram Reels / Pinterest',
    platformClass: 'instagram',
    platformIcon: 'fa-instagram',
    bestMatch: 'Kalash (Copper/Silver)',
    reason: 'Kalash is the central element filled with water and mango leaves carried during home entry.',
    bundle: 'Pooja Samagri'
  },
  {
    tag: '#VatSavitriVrat',
    volume: 'Viral',
    context: 'Married women fasting for husband\'s longevity, tying threads around banyan tree',
    platform: 'YouTube Shorts / Instagram',
    platformClass: 'youtube',
    platformIcon: 'fa-youtube',
    bestMatch: 'Sacred Threads (Moli, Janeu)',
    reason: 'Tying red/yellow sacred threads around the banyan tree is the core ritual.',
    bundle: 'Haldi Kumkum Sets'
  },
  {
    tag: '#DailyPooja',
    volume: 'High',
    context: 'Daily morning routines, home temple setups',
    platform: 'Instagram Reels',
    platformClass: 'instagram',
    platformIcon: 'fa-instagram',
    bestMatch: 'Pooja Samagri',
    reason: 'Essential consumables like cotton wicks, oil, matchboxes, and flowers are needed daily.',
    bundle: 'Brass Lamps (Diyas)'
  },
  {
    tag: '#NirjalaEkadashi',
    volume: 'Viral',
    context: 'Waterless fast for Lord Vishnu, distributing sweetened water/sherbet',
    platform: 'Twitter/X / YouTube Shorts',
    platformClass: 'twitter',
    platformIcon: 'fa-x-twitter',
    bestMatch: 'Pooja Thalis (Plates)',
    reason: 'Serving offerings (bhog) and performing aarti to Lord Vishnu.',
    bundle: 'Kalash (Copper/Silver)'
  },
  {
    tag: '#MahadevStatus',
    volume: 'Viral',
    context: 'Early preparations for the holy month of Shravan, Shiva worship',
    platform: 'Instagram Reels / YouTube Shorts',
    platformClass: 'instagram',
    platformIcon: 'fa-instagram',
    bestMatch: 'Rudraksha Malas',
    reason: 'Shiva devotees chant Shiva mantras using Rudraksha malas during Shravan.',
    bundle: 'Brass Lamps (Diyas)'
  },
  {
    tag: '#GangaDussehra',
    volume: 'Viral',
    context: 'Holy dip in Ganga, offering prayers, charity',
    platform: 'Twitter/X',
    platformClass: 'twitter',
    platformIcon: 'fa-x-twitter',
    bestMatch: 'Haldi Kumkum Sets',
    reason: 'Haldi and Kumkum are offered to mother Ganga during the river worship.',
    bundle: 'Sacred Threads (Moli, Janeu)'
  },
  {
    tag: '#EcoFriendlyGanesha',
    volume: 'Medium',
    context: 'Pre-booking and eco-friendly Ganesh clay idols for upcoming Ganesh Chaturthi',
    platform: 'Pinterest / Instagram Reels',
    platformClass: 'pinterest',
    platformIcon: 'fa-pinterest',
    bestMatch: 'Ganesha Idols',
    reason: 'Promotes clay Ganesha idols for home worship and eco-friendly immersion.',
    bundle: 'Pooja Samagri'
  },
  {
    tag: '#SandhyaAarti',
    volume: 'High',
    context: 'Evening prayer routines, lighting lamps/diyas, blowing conch',
    platform: 'YouTube Shorts',
    platformClass: 'youtube',
    platformIcon: 'fa-youtube',
    bestMatch: 'Bell & Conch Sets',
    reason: 'Blowing the conch and ringing the bell are essential to signal the start of evening prayers.',
    bundle: 'Brass Lamps (Diyas)'
  },
  {
    tag: '#RudrakshaBenefits',
    volume: 'High',
    context: 'Astrological benefits of wearing Rudraksha, identifying real vs fake',
    platform: 'Reddit / YouTube',
    platformClass: 'reddit',
    platformIcon: 'fa-reddit-alien',
    bestMatch: 'Rudraksha Malas',
    reason: 'Directly aligns with the demand for authentic and energized Rudraksha beads for wear and meditation.',
    bundle: 'Sphatik (Crystal) Items'
  },
  {
    tag: '#TulsiWorship',
    volume: 'Medium',
    context: 'Watering Tulsi plant, lighting diya near Tulsi, significance of Tulsi mala',
    platform: 'Facebook Groups',
    platformClass: 'facebook',
    platformIcon: 'fa-facebook-f',
    bestMatch: 'Tulsi Malas',
    reason: 'Tulsi beads are worn or used for chanting Vishnu/Krishna prayers during daily worship.',
    bundle: 'Brass Lamps (Diyas)'
  },
  {
    tag: '#NavgrahShanti',
    volume: 'Medium',
    context: 'Remedial rituals for pacifying planetary defects',
    platform: 'Reddit / YouTube',
    platformClass: 'reddit',
    platformIcon: 'fa-reddit-alien',
    bestMatch: 'Navagraha Pooja Kits',
    reason: 'Specifically designed kits with 9 color clothes, grains, and herbs for pacifying the nine planets.',
    bundle: 'Yantras (Sri Chakra, Lakshmi, etc.)'
  },
  {
    tag: '#VastuTipsForHome',
    volume: 'Viral',
    context: 'Harmonizing home energy, Vastu defects correction',
    platform: 'Instagram Reels / YouTube Shorts',
    platformClass: 'instagram',
    platformIcon: 'fa-instagram',
    bestMatch: 'Vastu Pyramids',
    reason: 'Used as remedies to correct energy flows and Vastu defects in residential layout.',
    bundle: 'Sphatik (Crystal) Items'
  },
  {
    tag: '#PoojaThaliDecoration',
    volume: 'High',
    context: 'Creative designs for decorating pooja plates for festivals and weddings',
    platform: 'Pinterest / Instagram',
    platformClass: 'pinterest',
    platformIcon: 'fa-pinterest',
    bestMatch: 'Pooja Thalis (Plates)',
    reason: 'Provides the physical brass or steel canvas for decorative customization.',
    bundle: 'Haldi Kumkum Sets'
  },
  {
    tag: '#MarriageRituals',
    volume: 'Viral',
    context: 'Wedding season highlights, significance of vermilion and wedding vows',
    platform: 'Instagram Reels',
    platformClass: 'instagram',
    platformIcon: 'fa-instagram',
    bestMatch: 'Marriage Rituals',
    reason: 'Covers specific ceremonial products like varmalas, shagun envelopes, and wedding threads.',
    bundle: 'Kumkum & Sindoor Boxes'
  },
  {
    tag: '#CamphorHealing',
    volume: 'High',
    context: 'Purifying air, spiritual significance of burning pure camphor',
    platform: 'Instagram / Amazon reviews / YouTube',
    platformClass: 'instagram',
    platformIcon: 'fa-instagram',
    bestMatch: 'Camphors',
    reason: 'Demands high-grade Bhimseni camphor for aromatherapy and spiritual cleansing.',
    bundle: 'Incense Sticks (Agarbatti)'
  }
];

// Data Source: Bestselling Products (5 items)
const bestsellersData = [
  {
    rank: 1,
    name: 'Bhimseni Camphor (Pure)',
    price: '₹350 - ₹600',
    reason: 'Purifies home atmosphere, burns without leaving residue, massive daily recurring demand.',
    tag: '#CamphorHealing',
    caption: 'Purify your sanctuary. Experience 100% pure Bhimseni Camphor for peaceful meditation and clean energy. 🌟✨ #CamphorHealing'
  },
  {
    rank: 2,
    name: 'Brass Panchmahal Diya',
    price: '₹850 - ₹1,800',
    reason: 'Central to daily home altar decor, essential housewarming and wedding gift.',
    tag: '#SandhyaAarti',
    caption: 'Illuminate your soul. Elevate your evening rituals with our hand-crafted, vintage brass oil lamps. 🪔✨ #SandhyaAarti'
  },
  {
    rank: 3,
    name: 'Eco-Friendly Clay Ganesha',
    price: '₹1,200 - ₹3,500',
    reason: 'Rising eco-consciousness driving strong demand for water-soluble plantable clay idols.',
    tag: '#EcoFriendlyGanesha',
    caption: 'Celebrate responsibly. Welcome Bappa with eco-friendly clay Ganesha idols that grow into beautiful plants! 🌱🙏 #EcoFriendlyGanesha'
  },
  {
    rank: 4,
    name: 'Daily Pooja Samagri Kit',
    price: '₹450 - ₹800',
    reason: 'Ready-to-use kit offering ultimate convenience for urban household rituals.',
    tag: '#DailyPooja',
    caption: 'Pooja prep made simple. Get all your daily ritual essentials hand-packed in one convenient box. 🌸📦 #DailyPooja'
  },
  {
    rank: 5,
    name: 'Panchdhatu Sri Yantra (Vastu)',
    price: '₹1,500 - ₹2,800',
    reason: 'High-value aesthetic remedy for correcting space energy flows and attracting prosperity.',
    tag: '#VastuTipsForHome',
    caption: 'Unlock cosmic abundance. Align your home’s energy with the sacred geometry of the Panchdhatu Sri Yantra. 🌟🏡 #VastuTipsForHome'
  }
];

// DOM elements
const trendsContainer = document.getElementById('trends-container');
const mappingTableBody = document.getElementById('mapping-table-body');
const bestsellersContainer = document.getElementById('bestsellers-container');
const trendSearch = document.getElementById('trend-search');
const platformFilter = document.getElementById('platform-filter');
const volumeFilter = document.getElementById('volume-filter');
const toast = document.getElementById('toast');
const currentDateSpan = document.getElementById('current-date');

// Set current date in header
const date = new Date();
const options = { month: 'long', year: 'numeric' };
currentDateSpan.textContent = date.toLocaleDateString('en-US', options);

// Initialize Dashboard
function init() {
  renderTrends();
  renderMappingTable();
  renderBestsellers();
  setupEventListeners();
}

// Render Phase 1 Trend Cards
function renderTrends() {
  const searchTerm = trendSearch.value.toLowerCase();
  const platform = platformFilter.value;
  const volume = volumeFilter.value;

  trendsContainer.innerHTML = '';

  const filteredTrends = trendsData.filter(item => {
    const matchesSearch = item.tag.toLowerCase().includes(searchTerm) || 
                          item.context.toLowerCase().includes(searchTerm) ||
                          item.bestMatch.toLowerCase().includes(searchTerm);
    const matchesPlatform = platform === 'all' || item.platform.toLowerCase().includes(platform);
    const matchesVolume = volume === 'all' || item.volume.toLowerCase() === volume;

    return matchesSearch && matchesPlatform && matchesVolume;
  });

  if (filteredTrends.length === 0) {
    trendsContainer.innerHTML = `
      <div class="no-results">
        <i class="fa-solid fa-folder-open"></i>
        <p>No trends match your criteria. Try adjusting the filters.</p>
      </div>
    `;
    return;
  }

  filteredTrends.forEach(item => {
    const card = document.createElement('div');
    card.className = 'trend-card';
    card.innerHTML = `
      <div>
        <div class="card-header-row">
          <span class="tag-name">${item.tag}</span>
          <span class="volume-badge ${item.volume.toLowerCase()}">${item.volume}</span>
        </div>
        <p class="context-body">${item.context}</p>
      </div>
      <div class="card-footer-row">
        <span class="platform-badge ${item.platformClass}">
          <i class="fa-brands ${item.platformIcon}"></i> ${item.platform.split(' / ')[0]}
        </span>
        <span class="mapping-hint" onclick="scrollToMapping('${item.tag}')">
          View Product Map <i class="fa-solid fa-arrow-right"></i>
        </span>
      </div>
    `;
    trendsContainer.appendChild(card);
  });
}

// Render Phase 2 Table rows
function renderMappingTable() {
  mappingTableBody.innerHTML = '';
  trendsData.forEach(item => {
    const row = document.createElement('tr');
    row.id = `row-${item.tag.replace('#', '')}`;
    row.innerHTML = `
      <td><span class="tbl-tag-badge">${item.tag}</span></td>
      <td><span class="tbl-cat-badge">${item.bestMatch}</span></td>
      <td>${item.reason}</td>
      <td><span class="tbl-bundle-badge">${item.bundle}</span></td>
    `;
    mappingTableBody.appendChild(row);
  });
}

// Render Phase 3 Bestsellers Grid
function renderBestsellers() {
  bestsellersContainer.innerHTML = '';
  bestsellersData.forEach(item => {
    const card = document.createElement('div');
    card.className = 'bestseller-card';
    card.innerHTML = `
      <div class="rank-badge">#${item.rank}</div>
      <div class="bs-header">
        <h4 class="bs-title">${item.name}</h4>
        <span class="bs-price">Est. Price: ${item.price}</span>
      </div>
      <p class="bs-reason">${item.reason}</p>
      <div class="bs-tag-link">
        <i class="fa-solid fa-hashtag icon-accent"></i> Boosted by: <strong>${item.tag}</strong>
      </div>
      <div class="bs-social-box">
        <div class="social-box-header">
          <span>Convert Caption</span>
          <i class="fa-solid fa-share-nodes"></i>
        </div>
        <div class="caption-text" id="caption-${item.rank}">${item.caption}</div>
        <button class="copy-btn" onclick="copyCaption(${item.rank})">
          <i class="fa-regular fa-copy"></i> Copy Caption
        </button>
      </div>
    `;
    bestsellersContainer.appendChild(card);
  });
}

// Setup Filters and Listeners
function setupEventListeners() {
  trendSearch.addEventListener('input', renderTrends);
  platformFilter.addEventListener('change', renderTrends);
  volumeFilter.addEventListener('change', renderTrends);
}

// Scroll navigation helper
window.scrollToMapping = function(tag) {
  const rowId = `row-${tag.replace('#', '')}`;
  const element = document.getElementById(rowId);
  
  if (element) {
    // Smooth scroll to table
    document.getElementById('mapping').scrollIntoView({ behavior: 'smooth' });
    
    // Temporarily highlight the row
    document.querySelectorAll('tr').forEach(r => r.style.background = '');
    element.style.background = 'rgba(229, 193, 88, 0.1)';
    element.style.transition = 'background 0.5s ease';
    
    setTimeout(() => {
      element.style.background = '';
    }, 2500);
  }
};

// Clipboard copying utility
window.copyCaption = function(rank) {
  const captionEl = document.getElementById(`caption-${rank}`);
  if (captionEl) {
    const textToCopy = captionEl.textContent;
    
    navigator.clipboard.writeText(textToCopy).then(() => {
      // Show toast
      toast.classList.add('show');
      setTimeout(() => {
        toast.classList.remove('show');
      }, 2000);
    }).catch(err => {
      console.error('Failed to copy caption: ', err);
    });
  }
};

// Start dashboard on load
document.addEventListener('DOMContentLoaded', init);
init();
