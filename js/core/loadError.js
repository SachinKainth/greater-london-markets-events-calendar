// Do not silently display an empty calendar when a data module cannot load.
export function reportCalendarLoadError(error){
  console.error("Calendar data could not be loaded",error);
  const status=globalThis.document?.getElementById("filterResults");
  if(status)status.textContent="Unable to load calendar data. Please reload the page and try again.";
}
