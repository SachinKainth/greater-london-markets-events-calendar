import * as dom from "./dom.js";
import * as eventEngine from "./eventEngine.js";
import { months } from "../constants.js";
import {formatDate} from "./dateUtils.js";

const weekdays = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

const categoryLabels = {
  markets: "Market", "makers-artisan": "Makers & artisan market",
  "art-markets": "Art market", fairs: "Fair", exhibitions: "Exhibition", "pop-ups": "Pop-up"
};

export function buildCalendar(calendarData, today = new Date(), view = null) {
  const calendar = dom.getCalendarElement();
  if (!calendar) return;

  const expanded = new Set([...calendar.querySelectorAll(".normal-schedules[open]")].map(node=>node.closest(".day")?.dataset.date));
  calendar.replaceChildren();

  for (let month = 0; month < 12; month++) {
    const monthDiv = createMonth(month);

    const daysInMonth = new Date(calendarData.year, month + 1, 0).getDate();

    for (let day = 1; day <= daysInMonth; day++) {
      const date = new Date(calendarData.year, month, day);
      const key = formatDate(date);
      const dayEvents = view ? (view.byDate.get(key)??[]).map(match=>({ ...match.occurrence.event, occurrenceMatch:match })) : eventEngine.getEventsForDate(date, calendarData);
      const exceptionReviews = view ? (view.showReviews ? view.index.getReviews(key) : []) : eventEngine.getScheduleExceptionReviews(date, calendarData);
      const isToday = date.getFullYear() === today.getFullYear() &&
        date.getMonth() === today.getMonth() &&
        date.getDate() === today.getDate();

      // Keep today's row as a navigation target even when it has no events.
      if (dayEvents.length === 0 && !exceptionReviews.length && !isToday) continue;

      const weekday = date.getDay();
      const dayDiv = createDay(date, weekday, today);
      const normal = dayEvents.filter(event => event.scheduleStatus === "normal");
      const eventsDiv = renderEvents(dayEvents.filter(event => event.scheduleStatus !== "normal"));
      if (normal.length) eventsDiv.appendChild(renderNormalSchedules(normal, expanded.has(key)));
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

  dayDiv.dataset.date = formatDate(date);
  dom.highlightToday(date, today, dayDiv);

  const dateDiv = document.createElement("div");
  dateDiv.className = "date";
  dateDiv.innerHTML = date.getDate() +
    ' <span class="weekday">(' + weekdays[weekday] + ")</span>";

  dayDiv.appendChild(dateDiv);
  return dayDiv;
}

// Avoid building thousands of market cards up front as the directory grows.
function renderNormalSchedules(events, expanded = false) {
  const details = document.createElement("details");
  details.className = "normal-schedules";
  details.dataset.count = String(events.length);
  const summary = document.createElement("summary");
  summary.textContent = "Regular markets (" + events.length + ") — check before travel";
  details.appendChild(summary);
  const expand = () => {
    if (!details.open || details.children.length > 1) return;
    const note = document.createElement("p");
    note.className = "normal-schedule-note";
    note.textContent = "Usual opening pattern, not a confirmed opening for this date. Holiday, weather and trader exceptions may apply.";
    details.appendChild(note);
    details.appendChild(renderEvents(events));
  };
  details.addEventListener("toggle", expand);
  // A direct result jump must materialise cards synchronously before focusing.
  details.addEventListener("calendar:reveal", () => { details.open=true;expand(); });
  if(expanded){details.open=true;expand();}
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
    const safeLink = value => {
      try {const url=new URL(value);return ["http:","https:"].includes(url.protocol)&&!url.username&&!url.password?url.href:null;}catch{return null;}
    };
    const href=safeLink(eventData.link);
    const content=href?document.createElement("a"):event;
    if(href){content.href=href;content.target="_blank";content.rel="noopener noreferrer";event.append(content);}
    if(eventData.category&&categoryLabels[eventData.category]){
      const category=document.createElement("span");category.className="event-category";category.textContent=categoryLabels[eventData.category];content.append(category," ");
    }
    const name=document.createElement("strong");name.textContent=eventData.name;content.append(name);
    if(details)content.append(" | "+details);
    const match=eventData.occurrenceMatch;
    if(match){
      event.dataset.occurrenceId=match.occurrence.id;
      const admission=match.admission;
      if(admission.status!=="unknown"||admission.certainty==="unknown"&&match.showAdmission){
        const info=document.createElement("p");info.className="event-match-info";
        const status={free:"Free general entry",paid:"Paid general entry",unknown:"Admission price unknown / TBC"}[admission.status];
        info.textContent=status+(admission.certainty==="possible"?" — possible price match":admission.certainty==="unknown"&&admission.status!=="unknown"?" — total price unknown":"");
        event.append(info);
        const money=n=>new Intl.NumberFormat("en-GB",{style:"currency",currency:"GBP"}).format(n/100);
        for(const option of admission.options){
          const price=option.price;
          const amount=price.kind==="fixed"?money(price.amountPence):price.kind==="range"?money(price.minPence)+"–"+money(price.maxPence):price.kind==="from"?"from "+money(price.minPence):"up to "+money(price.maxPence);
          const line=document.createElement("p");line.className="event-match-info";
          line.textContent=[option.label,option.session,amount,option.mandatoryFeePence===null?"mandatory fee unknown":option.mandatoryFeePence>0?"plus "+money(option.mandatoryFeePence)+" mandatory fee":""].filter(Boolean).join(" · ");
          const source=safeLink((option.evidence??eventData.admission?.evidence)?.url);
          if(source){const a=document.createElement("a");a.href=source;a.target="_blank";a.rel="noopener noreferrer";a.textContent="Price source";line.append(" · ",a);}
          event.append(line);
        }
        const booking=safeLink(eventData.admission?.bookingUrl);
        if(booking){const a=document.createElement("a");a.href=booking;a.target="_blank";a.rel="noopener noreferrer";a.textContent="Booking information";event.append(a);}
      }
      if(match.geography.distance!==null){
        const distance=document.createElement("p");distance.className="event-match-info";distance.textContent=match.geography.distance.toFixed(1)+" miles straight-line";event.append(distance);
      }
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
