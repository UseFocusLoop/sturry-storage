/* =============================================================================
   FAQ — shown on the home page and output as FAQPage schema.
   -----------------------------------------------------------------------------
   Only answers the business has confirmed (prices, the pricing collection,
   page copy and the terms page). Prices are pulled from the pricing collection
   at build time so they always match the pricing cards.
   Not included until the owner confirms: access hours, insurance, exact
   container dimensions.
   ============================================================================= */

export type FaqItem = { q: string; a: string };

export function buildFaq(p: {
  price20: number | null | undefined;
  price40: number | null | undefined;
  priceYard: number | null | undefined;
}): FaqItem[] {
  return [
    {
      q: "How much does a 20ft storage container cost?",
      a:
        p.price20 != null
          ? `20ft containers are from £${p.price20} a week. You pay weekly or monthly, short or long term, with no tie-ins.`
          : "Call or WhatsApp us for current 20ft container prices. You pay weekly or monthly, with no tie-ins.",
    },
    {
      q: "How much is a 40ft container?",
      a:
        p.price40 != null
          ? `40ft containers are from £${p.price40} a week. Call or WhatsApp us to check availability.`
          : "Call or WhatsApp us for 40ft prices and availability.",
    },
    {
      q: "What fits in a 20ft container?",
      a: "Roughly the contents of a three-bedroom house, or a full van-load of tools and stock, with room to walk in. If you're unsure which size suits you, call or WhatsApp us and we'll advise.",
    },
    {
      q: "How much is yard space?",
      a:
        p.priceYard != null
          ? `Gated storage yards are from £${p.priceYard} a week, priced on the space you need. Open hardstanding is quoted individually. Call or WhatsApp us with what you'd like to store for a quote.`
          : "Yard space is priced on the space you need. Call or WhatsApp us with what you'd like to store for a quote.",
    },
    {
      q: "What can I keep in the yard?",
      a: "Plant and machinery between sites, trailers and horseboxes, vans and vehicles, and building materials or aggregates staged for a job. For larger vehicles, call or WhatsApp us to check availability.",
    },
    {
      q: "Is there a minimum term?",
      a: "No tie-ins. Pay weekly or monthly and store short or long term. The notice to end your storage is set out in your storage agreement.",
    },
    {
      q: "What can't I store?",
      a: "Anything dangerous, illegal or likely to cause damage or nuisance: explosives, fireworks, gas bottles, fuel or flammable liquids (other than fuel in a stored vehicle's tank), hazardous chemicals, food or perishables, animals, waste, and anything illegal to own. Our terms and conditions have the full list.",
    },
    {
      q: "How secure is the site?",
      a: "The site is gated and closed to the public, with CCTV covering it around the clock.",
    },
    {
      q: "Can I drive up to my container?",
      a: "Yes. You drive right up to your container or yard space and load straight in.",
    },
    {
      q: "Where are you?",
      a: "Staines Hill, Sturry, just off the A28 between Canterbury and Herne Bay, about ten minutes from Canterbury city centre. Most customers come from Canterbury, Sturry, Fordwich, Westbere, Herne Bay, Whitstable and Broad Oak.",
    },
  ];
}
