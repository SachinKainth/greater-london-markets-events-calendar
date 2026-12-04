# Historical fact attribution

This additive crosswalk is separate from immutable legacy subjects and atomic facts. Identity attribution does not verify dates, resolve conflicting schedules, establish eligibility, or publish a held candidate.

Run `node scripts/review-fact-attribution.js [summary|json|csv]` from the repository root. Reports preserve source ID, consultation, fact ID, original subject links, value and disposition.

The pilot explicitly assigns facts from six archived investigations, using event names, source URLs, observation pointers, and where necessary individual fact scopes. Mixed observations (such as the three VIP Record Fair locations) are assigned fact by fact. Shared claims with no unique identity are left unassigned. Known held candidates remain held, including when they were already linked in the original candidate inventory. No fresh retrieval or production calendar changes.

The frozen schedule comparator remains independent until the attribution review is merged and an explicit effective-subject comparison layer is implemented. An attributed fact must still pass the appropriate schedule/venue/access/admission validation.
