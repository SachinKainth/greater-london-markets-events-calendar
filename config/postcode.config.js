// Only a separately reviewed deployment change may enable postcode lookup.
// Pin the published snapshot identity; never use an unversioned latest release.
export const POSTCODE_RELEASE = Object.freeze({enabled:false,snapshotSha256:null});
