// Canonical 2027 data lives in data/2027/. Compose the existing resolver shape.
import schedule from "../../../data/2027/calendar.json" with {type:"json"};
import {holidayReviewEventIds} from "./holidayReview.js";
export const calendarData={year:schedule.year,status:schedule.status,holidayReviewEventIds,individualEvents:schedule.individualEvents,normalSchedules:schedule.normalSchedules,monthlyEvents:schedule.monthlyEvents,weeklyEvents:schedule.weeklyEvents};
