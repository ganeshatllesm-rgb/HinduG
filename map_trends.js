const fs = require('fs');
const path = require('path');

// Defined trending tags from Phase 1
const trendingTags = [
  {
    tag: '#GrihaPravesh',
    volume: 'High',
    context: 'New home entry rituals and housewarming decor',
    platform: 'Instagram Reels / Pinterest',
    bestMatch: 'Kalash (Copper/Silver)',
    reason: 'Kalash is the central element filled with water and mango leaves carried during home entry.',
    bundle: 'Pooja Samagri'
  },
  {
    tag: '#VatSavitriVrat',
    volume: 'Viral',
    context: 'Married women fasting for husband\'s longevity, tying threads around banyan tree',
    platform: 'YouTube Shorts / Instagram',
    bestMatch: 'Sacred Threads (Moli, Janeu)',
    reason: 'Tying red/yellow sacred threads around the banyan tree is the core ritual.',
    bundle: 'Haldi Kumkum Sets'
  },
  {
    tag: '#DailyPooja',
    volume: 'High',
    context: 'Daily morning routines, home temple setups',
    platform: 'Instagram Reels',
    bestMatch: 'Pooja Samagri',
    reason: 'Essential consumables like cotton wicks, oil, matchboxes, and flowers are needed daily.',
    bundle: 'Brass Lamps (Diyas)'
  },
  {
    tag: '#NirjalaEkadashi',
    volume: 'Viral',
    context: 'Waterless fast for Lord Vishnu, distributing sweetened water/sherbet',
    platform: 'Twitter/X / YouTube Shorts',
    bestMatch: 'Pooja Thalis (Plates)',
    reason: 'Serving offerings (bhog) and performing aarti to Lord Vishnu.',
    bundle: 'Kalash (Copper/Silver)'
  },
  {
    tag: '#MahadevStatus',
    volume: 'Viral',
    context: 'Early preparations for the holy month of Shravan, Shiva worship',
    platform: 'Instagram Reels / YouTube Shorts',
    bestMatch: 'Rudraksha Malas',
    reason: 'Shiva devotees chant Shiva mantras using Rudraksha malas during Shravan.',
    bundle: 'Brass Lamps (Diyas)'
  },
  {
    tag: '#GangaDussehra',
    volume: 'Viral',
    context: 'Holy dip in Ganga, offering prayers, charity',
    platform: 'Twitter/X',
    bestMatch: 'Haldi Kumkum Sets',
    reason: 'Haldi and Kumkum are offered to mother Ganga during the river worship.',
    bundle: 'Sacred Threads (Moli, Janeu)'
  },
  {
    tag: '#EcoFriendlyGanesha',
    volume: 'Medium',
    context: 'Pre-booking and eco-friendly Ganesh clay idols for upcoming Ganesh Chaturthi',
    platform: 'Pinterest / Instagram Reels',
    bestMatch: 'Ganesha Idols',
    reason: 'Promotes clay Ganesha idols for home worship and eco-friendly immersion.',
    bundle: 'Pooja Samagri'
  },
  {
    tag: '#SandhyaAarti',
    volume: 'High',
    context: 'Evening prayer routines, lighting lamps/diyas, blowing conch',
    platform: 'YouTube Shorts',
    bestMatch: 'Bell & Conch Sets',
    reason: 'Blowing the conch and ringing the bell are essential to signal the start of evening prayers.',
    bundle: 'Brass Lamps (Diyas)'
  },
  {
    tag: '#RudrakshaBenefits',
    volume: 'High',
    context: 'Astrological benefits of wearing Rudraksha, identifying real vs fake',
    platform: 'Reddit / YouTube',
    bestMatch: 'Rudraksha Malas',
    reason: 'Directly aligns with the demand for authentic and energized Rudraksha beads for wear and meditation.',
    bundle: 'Sphatik (Crystal) Items'
  },
  {
    tag: '#TulsiWorship',
    volume: 'Medium',
    context: 'Watering Tulsi plant, lighting diya near Tulsi, significance of Tulsi mala',
    platform: 'Facebook Groups',
    bestMatch: 'Tulsi Malas',
    reason: 'Tulsi beads are worn or used for chanting Vishnu/Krishna prayers during daily worship.',
    bundle: 'Brass Lamps (Diyas)'
  },
  {
    tag: '#NavgrahShanti',
    volume: 'Medium',
    context: 'Remedial rituals for pacifying planetary defects',
    platform: 'Reddit / YouTube',
    bestMatch: 'Navagraha Pooja Kits',
    reason: 'Specifically designed kits with 9 color clothes, grains, and herbs for pacifying the nine planets.',
    bundle: 'Yantras (Sri Chakra, Lakshmi, etc.)'
  },
  {
    tag: '#VastuTipsForHome',
    volume: 'Viral',
    context: 'Harmonizing home energy, Vastu defects correction',
    platform: 'Instagram Reels / YouTube Shorts',
    bestMatch: 'Vastu Pyramids',
    reason: 'Used as remedies to correct energy flows and Vastu defects in residential layout.',
    bundle: 'Sphatik (Crystal) Items'
  },
  {
    tag: '#PoojaThaliDecoration',
    volume: 'High',
    context: 'Creative designs for decorating pooja plates for festivals and weddings',
    platform: 'Pinterest / Instagram',
    bestMatch: 'Pooja Thalis (Plates)',
    reason: 'Provides the physical brass or steel canvas for decorative customization.',
    bundle: 'Haldi Kumkum Sets'
  },
  {
    tag: '#MarriageRituals',
    volume: 'Viral',
    context: 'Wedding season highlights, significance of vermilion and wedding vows',
    platform: 'Instagram Reels',
    bestMatch: 'Marriage Rituals',
    reason: 'Covers specific ceremonial products like varmalas, shagun envelopes, and wedding threads.',
    bundle: 'Kumkum & Sindoor Boxes'
  },
  {
    tag: '#CamphorHealing',
    volume: 'High',
    context: 'Purifying air, spiritual significance of burning pure camphor',
    platform: 'Instagram / Amazon reviews / YouTube',
    bestMatch: 'Camphors',
    reason: 'Demands high-grade Bhimseni camphor for aromatherapy and spiritual cleansing.',
    bundle: 'Incense Sticks (Agarbatti)'
  }
];

// Read inventory categories to validate
const categoriesFilePath = path.join(__dirname, 'inventory_categories.csv');
let validCategories = [];

if (fs.existsSync(categoriesFilePath)) {
  const fileContent = fs.readFileSync(categoriesFilePath, 'utf8');
  validCategories = fileContent.split('\n').map(line => line.trim()).filter(line => line && line !== 'Category');
  console.log(`Successfully loaded ${validCategories.length} categories from inventory_categories.csv`);
} else {
  console.error('inventory_categories.csv not found!');
  process.exit(1);
}

// Map and Validate
const mappedResults = trendingTags.map(item => {
  // Simple validation to check if the bestMatch exists in categories
  const categoryExists = validCategories.some(c => c.toLowerCase() === item.bestMatch.toLowerCase());
  if (!categoryExists) {
    console.warn(`Warning: Mapped category "${item.bestMatch}" for tag "${item.tag}" not found in inventory_categories.csv`);
  }
  return item;
});

// Write CSV output
const outputFilePath = path.join(__dirname, 'mapped_trends.csv');
const csvHeaders = 'Tag,Volume,Ritual Context,Platform,Best Match Category,Reason,Suggested Bundle\n';
const csvRows = mappedResults.map(item => {
  const escapeCsv = (str) => `"${str.replace(/"/g, '""')}"`;
  return [
    escapeCsv(item.tag),
    escapeCsv(item.volume),
    escapeCsv(item.context),
    escapeCsv(item.platform),
    escapeCsv(item.bestMatch),
    escapeCsv(item.reason),
    escapeCsv(item.bundle)
  ].join(',');
}).join('\n');

fs.writeFileSync(outputFilePath, csvHeaders + csvRows, 'utf8');
console.log(`Mapping complete. Results written to ${outputFilePath}`);
