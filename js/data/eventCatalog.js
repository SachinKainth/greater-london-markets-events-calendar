// Published event catalogue: canonical records live in data/event-catalog.json.
// Compatibility adapter preserves the existing synchronous resolver API.
export {default as eventCatalog} from "../../data/event-catalog.json" with {type:"json"};
