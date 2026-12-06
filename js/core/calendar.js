import * as dom from "./dom.js";
import * as eventEngine from "./eventEngine.js";
import { months } from "../constants.js";

const weekdays = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

const categoryLabels = {
  markets: "Market", "makers-artisan": "Makers & artisan market",
  "art-markets": "Art market", fairs: "Fair", exhibitions: "Exhibition", "pop-ups": "Pop-up"
};

export function buildCalendar(calendarData, today = new Date()) {
  const calendar = dom.getCalendarElement();
  if (!calendar) return;

  calendar.innerHTML = "";

  for (let month = 0; month < 12; month++) {
    const monthDiv = createMonth(month);

    const daysInMonth = new Date(calendarData.year, month + 1, 0).getDate();

    for (let day = 1; day <= daysInMonth; day++) {
      const date = new Date(calendarData.year, month, day);
      const dayEvents = eventEngine.getEventsForDate(date, calendarData);
      const exceptionReviews = eventEngine.getScheduleExceptionReviews(date, calendarData);
      const isToday = date.getFullYear() === today.getFullYear() &&
        date.getMonth() === today.getMonth() &&
        date.getDate() === today.getDate();

      // Keep today's row as a navigation target even when it has no events.
      if (dayEvents.length === 0 && !exceptionReviews.length && !isToday) continue;

      const weekday = date.getDay();
      const dayDiv = createDay(date, weekday, today);
      const normal = dayEvents.filter(event => event.scheduleStatus === "normal");
      const eventsDiv = renderEvents(dayEvents.filter(event => event.scheduleStatus !== "normal"));
      if (normal.length) eventsDiv.appendChild(renderNormalSchedules(normal));
      if (exceptionReviews.length) eventsDiv.appendChild(renderExceptionReviews(exceptionReviews));

      dayDiv.appendChild(eventsDiv);
      monthDiv.appendChild(dayDiv);
    }

    calendar.appendChild(monthDiv);
  }
}

function createMonth(month) {
  const monthDiv = document.createElement("div");
  monthDiv.className = "month";
  monthDiv.id = "month" + month;

  const header = document.createElement("h2");
  header.textContent = months[month];
  monthDiv.appendChild(header);

  return monthDiv;
}

function createDay(date, weekday, today) {
  const dayDiv = document.createElement("div");

  if (weekday === 6) dayDiv.className = "day saturday";
  else if (weekday === 0) dayDiv.className = "day sunday";
  else dayDiv.className = "day";

  dom.highlightToday(date, today, dayDiv);

  const dateDiv = document.createElement("div");
  dateDiv.className = "date";
  dateDiv.innerHTML = date.getDate() +
    ' <span class="weekday">(' + weekdays[weekday] + ")</span>";

  dayDiv.appendChild(dateDiv);
  return dayDiv;
}

// Avoid building thousands of market cards up front as the directory grows.
function renderNormalSchedules(events) {
  const details = document.createElement("details");
  details.className = "normal-schedules";
  details.dataset.count = String(events.length);
  const summary = document.createElement("summary");
  summary.textContent = "Regular markets (" + events.length + ") — check before travel";
  details.appendChild(summary);
  details.addEventListener("toggle", () => {
    if (!details.open || details.children.length > 1) return;
    const note = document.createElement("p");
    note.className = "normal-schedule-note";
    note.textContent = "Usual opening pattern, not a confirmed opening for this date. Holiday, weather and trader exceptions may apply.";
    details.appendChild(note);
    details.appendChild(renderEvents(events));
  });
  return details;
}

function renderEvents(dayEvents) {
  const eventsDiv = document.createElement("div");
  eventsDiv.className = "events";

  dayEvents.forEach(eventData => {
    const event = document.createElement("div");
    event.className = "event " + eventData.class;
    if (eventData.category) event.dataset.category = eventData.category;
    if (eventData.scheduleStatus) event.dataset.scheduleStatus = eventData.scheduleStatus;
    const details = [eventData.location, eventData.time].filter(Boolean).join(" | ");
    const category = eventData.category && categoryLabels[eventData.category]
      ? '<span class="event-category">' + categoryLabels[eventData.category] + "</span> " : "";
    const content = category + "<strong>" + eventData.name + "</strong>" + (details ? " | " + details : "");
    if (eventData.link) {
      event.innerHTML = '<a href="' + eventData.link + '" target="_blank" rel="noopener noreferrer">' + content + "</a>";
    } else {
      event.innerHTML = content;
    }

    eventsDiv.appendChild(event);
  });

  return eventsDiv;
}

function renderExceptionReviews(entries) {
  const details = document.createElement("details");
  details.className = "schedule-exception-reviews";
  const summary = document.createElement("summary");
  summary.textContent = "Schedule exceptions under review (" + entries.length + ") — not event listings";
  details.appendChild(summary);
  const note = document.createElement("p");
  note.textContent = "These regular markets are omitted by the current exception rules. Evidence for the full exception schedule is incomplete; some individual closures may already be announced. Check date-specific information from the organiser. Do not assume these markets are open.";
  details.appendChild(note);
  const list = document.createElement("ul");
  for (const entry of entries) {
    const item = document.createElement("li");
    const label = entry.link ? document.createElement("a") : document.createElement("span");
    label.textContent = entry.name;
    if (entry.link) {
      label.href = entry.link;
      label.target = "_blank";
      label.rel = "noopener noreferrer";
    }
    item.appendChild(label);
    list.appendChild(item);
  }
  details.appendChild(list);
  return details;
}
