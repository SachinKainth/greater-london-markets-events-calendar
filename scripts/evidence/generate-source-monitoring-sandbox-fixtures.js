// Regenerate the checked-in mock provider wire fixtures (no network).
import {writeFileSync} from "node:fs";
import {renderSyntheticMonitoringFixtures} from "./sourceMonitoringSandboxFixtureBuilder.js";
writeFileSync(new URL("./sourceMonitoringSandboxWireFixtures.js",import.meta.url),renderSyntheticMonitoringFixtures(),"utf8");
