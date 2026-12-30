/**
 * Header pictures for blog articles, keyed by slug.
 * Files: /blog-images/<slug>.jpg (3:2) and /blog-images/og/<slug>.jpg (1200x630, for shared links).
 * The value is the alt text. All pictures are AI-generated and labelled as such on the page.
 */
export const BLOG_IMAGES: Record<string, string> = {
  'disaster-loss-data-climate-adaptation': "Stakes and orange string mark the edge of a rice field that is crumbling into the sea.",
  'localising-anticipatory-action': "A teal hand-cranked warning siren on a rooftop as a dark storm builds over the hills.",
  'understanding-disaster-cascades-early-action': "A water sample and test kit on a village handpump, with yellow jerrycans waiting beside floodwater.",
  'from-trigger-to-coordinated-early-action': "Overhead view of sorted relief supplies in a school yard, with a path to three boats on a high river.",
  'el-nino-cascading-hazards-anticipatory-action': "Fodder bales stacked under a thatched shelter while cattle graze on grass that is starting to dry.",
  'anticipatory-action-data-evidence': "A path between tall green sorghum on one side and stunted, dry maize on the other.",
  'invisible-disasters-invisible-funding': "Overhead view of one flooded family compound, with wet grain laid out to dry and dry fields all around.",
  'road-to-antalya-ncqg': "Half-moon planting basins on a red hillside, each finished one marked with a blue-topped peg.",
  'loss-and-damage-fund-make-or-break-year': "The foundation of a lost house under clear shallow water, with a new raised house being built on higher ground.",
  'from-early-warning-to-early-money': "Firewood, blankets and grain sacks stacked by a storeroom before snow reaches a mountain village.",
  'belem-adaptation-indicators-data-test': "A single metal rain gauge standing in front of hundreds of green rice terraces and mist.",
  'cop31-data-making-the-case': "A notebook, pencil and jar of soil on cracked, salt-crusted farmland near the coast.",
  'disaster-data-diplomacy': "A relief map with beads for villages, one group softened from view under a sheet of translucent paper.",
  'disaster-data-diplomacy-in-fragility': "A notebook tied shut with string on a rock, high above a village blurred by distance.",
  'the-72-hour-problem': "A half-finished charcoal map in a lantern-lit tent, with packed bags and a vehicle waiting outside at dawn.",
  'the-case-for-anticipatory-cash': "Two healthy goats eating fresh hay at a fodder stall, with a mobile phone on the counter.",
  'measuring-joint-response-for-cash-transfer': "Five matching jars filled to the same level with grain, in front of five different containers.",
  'geoai-for-humanitarians': "Overhead view of a canoe on a flooded river, with teal light tiles over water and amber tiles over homes.",
  'the-im-coordination-trap': "Six glasses of tea and a circle of cushions by a stove, with a closed laptop left to one side.",
  'future-of-humanitarian-im-is-agentic': "An analyst lifts one amber page out of a glowing landscape fed by ribbons of sorted pages.",
  'voice-is-the-future-of-humanitarian-data': "A health worker speaks into a handset and her voice becomes glowing symbols for water, medicine and place.",
  'the-form-is-already-dead': "Women talk in a circle under a large tree as blank forms rise and dissolve into rings of light.",
  'voice-powered-decision-intelligence': "A field worker speaks into a phone and her voice becomes a glowing map above a mountain valley.",
  'building-voice-native-evidence-systems': "A woman's voice becomes threads of light on a loom, and she guides one thread into place.",
  'building-systems-governments-can-own': "A ring of keys in the open door of a small equipment room in a government office.",
  'g-drsf-statisticians-disaster-managers': "Two transparent maps on a window, one showing flooded areas and one showing homes.",
  'data-ecosystem-maturity-assessment-guide': "Chairs in a courtyard joined by a web of blue string, with a gap where two chairs are not connected.",
  'politics-of-humanitarian-data-infrastructure': "One unplugged cable on a carpet, leading to a long table of laptops with dark screens.",
  'from-humanitarian-data-to-digitising-africas-markets': "A fabric trader serves a customer as threads of light link stalls across an evening market.",
  'why-i-build-systems-not-dashboards': "Lines of light run from workers in a supply yard to a coordinator directing a truck out of the gate.",
  'africa-will-define-voice-ai': "A solar technician speaks while she works, and rings of golden light spread across the rooftops.",
  'the-voices-our-data-systems-silence': "A woman speaks to a listener in a bamboo shelter, her voice a wide wave of light beside an unused form.",
  'voice-infrastructure-inequality': "Ribbons of light rise from groups of villagers; one reaches a tall mast while others fade, and an engineer raises a second mast.",
  'lessons-six-countries': "A working laptop, a map and glasses of tea on a table as a white car drives away outside.",
  'protected-into-invisibility-part-1': "Rows of shoes below a sunlit curtain, with an empty chair and a closed ledger in front of it.",
  'data-poverty-fragility-data-equity-part-2': "An open registration book and a string of beads on a stool under a thorn tree, facing an empty stool.",
}

export const blogImage = (slug: string) =>
  BLOG_IMAGES[slug] ? { src: `/blog-images/${slug}.jpg`, og: `/blog-images/og/${slug}.jpg`, alt: BLOG_IMAGES[slug] } : null
