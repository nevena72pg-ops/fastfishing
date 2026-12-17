// Editorial source: https://github.com/nevena72pg-ops/fastfishing/issues/20#issuecomment-7798708431
// Preview-only copy. Never infer partner status, boat availability or prices from this content.
export type Guide = {
  slug: string;
  title: string;
  seoTitle: string;
  description: string;
  byline: string;
  body: string;
  faq: { question: string; answer: string }[];
  sources: { label: string; url: string }[];
};

export const guides: Guide[] = [
  {
    "slug": "fishing-in-montenegro",
    "title": "Fishing in Montenegro: Complete Guide for 2027",
    "seoTitle": "Fishing in Montenegro: Complete 2027 Travel Guide",
    "description": "Plan a fishing trip in Montenegro in 2027. Compare shore and boat fishing, check sea and freshwater permits, and find out what to ask a local captain.",
    "byline": "FishWithLocals editorial team. Sources checked 17 December 2026; recheck fishing rules and provider details before publication.",
    "body": "Montenegro offers shore fishing and boat fishing on the Adriatic, plus separate freshwater fishing in lakes and rivers. If you plan to fish, work out which waters and method you’ll use before you look for a permit. For a first outing at sea, contact a local captain with your dates, group size and experience. Ask who arranges permits and what happens if conditions change.\n\n## Choose between shore, boat and freshwater fishing\n\n**Shore fishing** suits travellers who want to stay on land and bring or rent their own gear. Look for a safe, legal access point. A harbour edge can look convenient but is not automatically open to fishing; check local notices, restricted areas and access before you cast. If rocks are wet or waves are reaching your footing, pick a different spot or go another day.\n\n**Boat fishing** suits travellers who want help setting up, an introduction to a local technique or a trip tailored to a mixed group. An experienced angler may care more about the method and time actually spent fishing. A newcomer may care more about getting the hang of the reel and having somewhere comfortable to sit. Say which matters most when you get in touch.\n\n**Freshwater fishing** is a separate plan. A sea permit does not cover Lake Skadar, rivers or other inland waters. Check the rules for the exact water body with the fishery manager or competent authority. Visiting Lake Skadar for a walk or sightseeing cruise is also a different activity from fishing there. [Ministry permit guidance](https://www.gov.me/clanak/dozvole-za-sportsko-rekreativni-ribolov) · [Freshwater permit guidance](https://www.gov.me/clanak/dozvole-za-ribolov-na-slatkim-vodama).\n\n## What fishing permit do visitors need?\n\nMontenegro’s fisheries ministry says sport and recreational sea fishing requires a valid sea fishing permit. The right permit depends on the activity; don’t assume the boat or skipper’s paperwork covers the person using the rod. Before an outing, ask whether the operator helps arrange guest permits, what details they need and whether the permit is included or separate. An angler’s permit does not authorise the operator to run a paid outing. Under the [Marine Fisheries Law](https://www.sluzbenilist.me/propisi/383368), the ministry also uses “fishing tourism” for an authorisation connected to commercial fishing, which is distinct from recreational angling. Some forms of fishing, including big-game fishing, have separate requirements. [Sea permit guidance](https://www.gov.me/clanak/dozvole-za-sportsko-rekreativni-ribolov) · [Current sea rulebook](https://www.sluzbenilist.me/propisi/394977) · [Big-game guidance](https://www.gov.me/clanak/big-game-ribolov) · [Fishing tourism](https://www.gov.me/clanak/ribolovni-turizam).\n\n## Where should you base yourself?\n\nStart with where you’re staying. Compare [Bar](https://fishwithlocals.me/#bar) and [Budva](https://fishwithlocals.me/#budva) if you’re still choosing a base. Ask for the actual meeting pin rather than assuming the trip departs from the town in its name. If you’re staying in one town and considering an outing in another, check how you’ll reach the dock at the proposed time before you commit.\n\nBuild a shore day around the same base. Around Bar, Stari Bar is a separate inland stop from the waterfront, while Virpazar is a gateway to the Lake Skadar side of the municipality. An olive-oil tasting near Stari Bar or a winery visit in Crmnica can be arranged independently with a host. Ask what the visit includes and whether it can go ahead if the fishing day moves. [Bar tourism office: Old Bar](https://bar.travel/listing/stari-bar/) · [Regional attractions](https://bar.travel/natural-atractions/). See [Plan Your Day](https://fishwithlocals.me/plan) for ideas.\n\n## How to enquire without guessing\n\nBrowse [local captains](https://fishwithlocals.me/#captains) and give the provider two possible dates if you can. Mention who wants to fish, who is coming along, and whether anybody needs help boarding. Ask for the total price and whether it’s per boat or per person; clarify tackle, guest permits, safety gear, the operator’s catch policy and weather terms. Keep their confirmation and meeting pin to hand. FishWithLocals helps you discover providers; you arrange the outing directly with the provider.\n\nA useful first message: “We’re staying in Montenegro on [dates]. There are [number] of us, and [number] would like to fish. We’re [first-timers/experienced]. What kind of outing would you suggest, and what is included in the total price?”",
    "faq": [
      {
        "question": "Can tourists fish in Montenegro?",
        "answer": "Yes, subject to the applicable permit and local rules. Check whether you’ll fish at sea or in freshwater and which method the permit covers."
      },
      {
        "question": "Does a sea fishing permit cover Lake Skadar?",
        "answer": "No. Freshwater fishing has separate permits and water-specific rules. Check with the fishery manager or relevant authority before fishing."
      },
      {
        "question": "Can I fish from any beach or harbour?",
        "answer": "Don’t assume access means permission. Check port rules, protected zones, posted restrictions and whether the spot is safe and clear of swimmers."
      },
      {
        "question": "Do I need to bring my own rod?",
        "answer": "Ask the captain. Confirm tackle and bait before packing bulky equipment, and ask before bringing any gear you want to use."
      },
      {
        "question": "Can I take the catch home?",
        "answer": "Retention depends on the species, size, location, current rules and the operator’s policy. Don’t plan a meal around the catch. Recreational catch cannot be sold. [Ministry restrictions](https://www.gov.me/clanak/zabrane-na-moru)."
      },
      {
        "question": "Can FishWithLocals confirm a trip for me?",
        "answer": "No. The provider confirms availability, price and terms directly. FishWithLocals does not take trip payments."
      }
    ],
    "sources": [
      {
        "label": "Sea permit guidance",
        "url": "https://www.gov.me/clanak/dozvole-za-sportsko-rekreativni-ribolov"
      },
      {
        "label": "Freshwater permit guidance",
        "url": "https://www.gov.me/clanak/dozvole-za-ribolov-na-slatkim-vodama"
      },
      {
        "label": "Marine Fisheries Law",
        "url": "https://www.sluzbenilist.me/propisi/383368"
      },
      {
        "label": "Current sea rulebook",
        "url": "https://www.sluzbenilist.me/propisi/394977"
      },
      {
        "label": "Big-game guidance",
        "url": "https://www.gov.me/clanak/big-game-ribolov"
      },
      {
        "label": "Fishing tourism",
        "url": "https://www.gov.me/clanak/ribolovni-turizam"
      },
      {
        "label": "Bar tourism office: Old Bar",
        "url": "https://bar.travel/listing/stari-bar/"
      },
      {
        "label": "Regional attractions",
        "url": "https://bar.travel/natural-atractions/"
      }
    ]
  },
  {
    "slug": "fishing-trips-in-bar-montenegro",
    "title": "Fishing Trips in Bar, Montenegro",
    "seoTitle": "Fishing Trips in Bar, Montenegro: 2027 Local Guide",
    "description": "Plan a fishing trip from Bar, Montenegro. Find out what to ask a local captain about boarding, tackle, permits, weather changes and guests who prefer to watch.",
    "byline": "FishWithLocals editorial team. Sources checked 17 December 2026; recheck operator-specific details and fishing rules before publication.",
    "body": "For a fishing trip from Bar, Montenegro, agree three things with the captain before you build the rest of your day around it: the exact meeting point, what’s included and the plan if the sea conditions change. If this is your first trip, tell the captain who wants to fish and who would rather come along for the ride.\n\n## Where do fishing trips from Bar leave?\n\n[Marina Bar](https://marinabar.me/) is a useful waterfront landmark. For a particular outing, use the captain’s pin and gate or pier instructions; the marina entrance alone might not take you to the boat. [Explore Bar on FishWithLocals](https://fishwithlocals.me/#bar) before you contact a captain. Ask whether you should arrive early and what the step from the dock into the boat is like if anyone is uneasy on their feet.\n\n## What does a first fishing trip look like?\n\nAsk for a brief explanation of the boat, life jackets and where to sit or stand before anyone picks up a rod. If you’re new to fishing, ask whether the captain can demonstrate one technique and help with the first few attempts. Find out how much of the outing is spent travelling versus fishing, and whether the route can be adapted if conditions change. An outing can still be worthwhile without a catch; don’t buy on the strength of a catch photo alone.\n\nFor groups with children, say how old they are and ask about suitable life jackets, shade and the likelihood of being able to return early. For non-anglers, ask where they’ll sit while lines are in the water, and whether there is shade or a toilet. A smaller boat can offer a closer look at how the captain works, but may not offer every comfort your group needs.\n\n## What should I confirm with the captain?\n\n- **Trip:** date, start time, duration, meeting pin and maximum number of guests.\n- **Price:** total for your group, what’s included, and what is extra.\n- **Fishing:** methods planned, tackle and bait, who arranges guest permits and how catch and release is handled.\n- **Comfort and weather:** life jackets for every guest, shade, access from the dock, and rescheduling or cancellation terms.\n\nThe Montenegrin fisheries ministry requires a valid permit for recreational fishing at sea. Confirm what applies to each active angler; travel as a passenger and taking part in fishing are different activities. Check gear, areas and any restrictions before fishing. [Ministry permit guidance](https://www.gov.me/clanak/dozvole-za-sportsko-rekreativni-ribolov) · [Sea fishing rulebook](https://www.sluzbenilist.me/propisi/394977).\n\n## Make room for a change of plan\n\nA sunny waterfront does not tell you what conditions are like farther from shore. Check the [official South Adriatic marine forecast](https://www.meteo.co.me/page.php?id=31) and confirm the plan with the captain before setting off. Pack water, sun protection, a light layer and shoes with grip. Keep the hours after your outing flexible if you can.\n\nIf you stay ashore, swap the dock for [Stari Bar](https://bar.travel/listing/stari-bar/) and the olive country around it. Start with the old town, then ask an olive-oil producer whether a tasting is possible that day. If your group would rather head inland, Virpazar and the Crmnica wine area make a separate plan; confirm host hours, transport and tasting availability first. [Bar tourism office: natural attractions](https://bar.travel/natural-atractions/). See [Plan Your Day](https://fishwithlocals.me/plan) for more ideas. The outing and any shore visits are arranged independently.",
    "faq": [
      {
        "question": "Do all fishing trips in Bar depart from Marina Bar?",
        "answer": "Don’t assume they do. Get the exact meeting pin and dock instructions directly from the operator."
      },
      {
        "question": "What does a fishing trip in Bar cost?",
        "answer": "Ask the captain for a quote for your group and date. Check whether it’s per person or per boat and whether equipment, permits or other items are extra."
      },
      {
        "question": "Is a trip suitable if I have never fished?",
        "answer": "Ask for a beginner-friendly outing and tell the captain what help you need. Check whether equipment and basic instruction are included."
      },
      {
        "question": "Can children or non-anglers come along?",
        "answer": "Ask the captain about minimum ages, guest limits, seating and appropriately sized life jackets. Don’t assume an extra observer can be added after confirmation."
      },
      {
        "question": "What if wind or swell makes it unsafe?",
        "answer": "The operator should make the go/no-go decision. Agree rescheduling and cancellation terms in advance, and keep a shore plan in reserve."
      },
      {
        "question": "How do I arrange a trip?",
        "answer": "Browse [local captains](https://fishwithlocals.me/#captains), then contact the provider directly. FishWithLocals does not take bookings, deposits or trip payments."
      }
    ],
    "sources": [
      {
        "label": "Marina Bar",
        "url": "https://marinabar.me/"
      },
      {
        "label": "Ministry permit guidance",
        "url": "https://www.gov.me/clanak/dozvole-za-sportsko-rekreativni-ribolov"
      },
      {
        "label": "Sea fishing rulebook",
        "url": "https://www.sluzbenilist.me/propisi/394977"
      },
      {
        "label": "official South Adriatic marine forecast",
        "url": "https://www.meteo.co.me/page.php?id=31"
      },
      {
        "label": "Stari Bar",
        "url": "https://bar.travel/listing/stari-bar/"
      },
      {
        "label": "Bar tourism office: natural attractions",
        "url": "https://bar.travel/natural-atractions/"
      }
    ]
  }
];

export function getGuide(slug: string): Guide | undefined {
  return guides.find((guide) => guide.slug === slug);
}
