// =============================================================
// PAPERS DATA
// To add a paper: copy an entry, edit it, done.
// Papers appear in the order listed, grouped by section.
// =============================================================

const SECTIONS = [
    { key: 'working', title: 'Working Papers' },
    { key: 'predoc',  title: 'Pre-Doctoral Papers' }
];

const PAPERS = [

    // ===== Fiscal-Mobility Propagation in Currency Unions =====
    {
        id: 'fiscmobprop',                 // unique; used for all panel ids and the BibTeX key
        section: 'working',
        status: 'Working paper',
        statusClass: '',                   // e.g. 'resting'
        year: 2026, month: 12,
        flag: {                            // optional; delete this block for no flag
            label: 'Updated',
            date: '2026-12-11',
            note: 'Solved the model numerically along the transition path.'
        },
        title: 'Fiscal-Mobility Propagation in Currency Unions',
        coauthors: [],                     // e.g. [{ name: 'Jane Smith', url: 'https://...', bib: 'Smith, Jane' }]
        files: [                           // first file is the main button and the title link
            { type: 'paper',  label: 'Paper',  href: 'research_projects/FiscMobProp/FiscMobProp.pdf' },
            { type: 'slides', label: 'Slides', href: 'research_projects/FiscMobProp/FiscMobProp_slides.pdf' }
        ],
        abstract: `I study how labour mobility shapes shock propagation in currency unions by interacting with regional fiscal space. In a New Keynesian open-economy framework, I show analytically that emigration expands fiscal space through spillovers that raise per-capita fiscal contributions, but contracts it by raising per-capita debt burdens. For constrained governments, the dominant effect determines whether mobility frees fiscal policy to cushion negative shocks, or deepens pro-cyclical consolidations that amplify them. I construct a novel LinkedIn-based panel of monthly intra-EU migration for 2000–2019, and find that SVAR-identified emigration shocks contract government consumption in highly indebted countries relative to low-debt ones, consistent with amplification prevailing under high legacy debt burdens.`,
        presentations: [
            { date: 'December 2026', name: '5th Banco de Portugal Winter Research Workshop', url: 'https://www.bportugal.pt/en/evento/5th-banco-de-portugal-winter-research-workshop-portuguese-around-world', host: 'Banco de Portugal', city: 'Lisbon', country: 'PT' }
        ],
        fields: ['Macroeconomics', 'Labour Economics'],          // for the (disabled) filters
        subfields: ['Fiscal Policy', 'Migration'],
        tags: ['Macroeconomics', 'Fiscal policy', 'Migration', 'Currency unions']
    },

    // ===== Heterogeneous Labour Market Concentration and Minimum Wage Policy =====
    {
        id: 'hetlabmarcon',
        section: 'predoc',
        status: 'Resting paper',
        statusClass: 'resting',
        year: 2023, month: 11,
        title: 'Heterogeneous Labour Market Concentration and Minimum Wage Policy',
        coauthors: [],
        files: [
            { type: 'paper',  label: 'Paper',      href: 'research_projects/HetLabMarCon/HetLabMarCon.pdf' },
            { type: 'slides', label: 'Slides',     href: 'research_projects/HetLabMarCon/HetLabMarCon_slides.pdf' },
            { type: 'doc',    label: 'MSc Thesis', href: 'research_projects/HetLabMarCon/HetLabMarCon_msc.pdf' }
        ],
        abstract: `This paper empirically tests whether minimum wages may have positive employment effects when diverging from a perfect competition framework. I use administrative data from 1986 to 2013 to segment Portugal into several local labour markets and construct Herfindahl–Hirschman Indices to measure concentration levels in each market. I find that increased minimum wage exposure has differential employment effects depending on labour market concentration — estimates indicate employment responds negatively in highly competitive markets and positively in highly concentrated ones. These results are robust to the usage of instrumental variables and to different definitions of local labour markets, although the persistence of these effects varies across specifications. Labour markets are highly heterogeneous in their concentration level, which can help reconcile the conflicting results in the minimum wage literature and provide new policy insights.`,
        presentations: [
            { date: 'July 2023', name: '16th Annual Meeting of the Portuguese Economic Journal', url: 'https://nipe.eeg.uminho.pt/en/nipe-organises-the-16th-edition-of-the-annual-meeting-of-the-portuguese-economic-journal/', host: 'University of Minho', city: 'Braga', country: 'PT' }
        ],
        fields: ['Labour Economics'],
        subfields: ['Minimum Wages', 'Monopsony'],
        tags: ['Labour economics', 'Minimum wages', 'Monopsony']
    }

];
