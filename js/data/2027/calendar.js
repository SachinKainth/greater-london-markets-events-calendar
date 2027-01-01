// Synchronous compatibility import for historical evidence tools and tests.
// The runtime loader reads canonical annual JSON directly.
import schedule from "../../../data/2027/calendar.json" with {type:"json"};
import holidayReviewEventIds from "../../../data/2027/holiday-review.json" with {type:"json"};
export const calendarData={...schedule,holidayReviewEventIds};
