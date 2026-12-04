# Historical fact attribution

This additive crosswalk is separate from immutable legacy subjects and atomic facts. Identity attribution does not verify dates, resolve conflicting schedules, establish eligibility, or publish a held candidate.

Run `node scripts/review-fact-attribution.js [summary|json|csv]` from the repository root. Reports preserve source ID, consultation, fact ID, original subject links, value and disposition.

The pilot explicitly assigns facts from six archived investigations, using event names, source URLs, observation pointers, and where necessary individual fact scopes. Mixed observations (such as the three VIP Record Fair locations) are assigned fact by fact. Shared facts across known original subject links can be explicitly reviewed as shared-context; contextProductionIds are contextual links, not per-event assertions. Other claims with no supported identity remain unassigned. Known held candidates remain held, including when they were already linked in the original candidate inventory. No fresh retrieval or production calendar changes.

The effective-subject comparison layer uses the crosswalk without changing the original comparator. An attributed fact must still pass the appropriate schedule/venue/access/admission validation.
