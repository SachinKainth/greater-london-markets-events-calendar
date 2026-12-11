// Restrict live checks to non-production project previews. No arbitrary origins.
export function hostedStaticPreviewTarget(input,sha,mode){
 const url=new URL(input);
 if(url.protocol!=="https:"||url.username||url.password||url.port||url.search||url.hash||url.pathname!=="/"||
    !/^[a-z0-9]+(?:-[a-z0-9]+)*-greater-london-markets-events-calendar\.sachinkainth\.workers\.dev$/.test(url.hostname))
  throw Error("Use a non-production project Workers preview URL");
 if(!/^[a-f0-9]{40}$/.test(sha))throw Error("Expected a full commit SHA");
 if(!["disabled","enabled"].includes(mode))throw Error("Unknown preview mode");
 return {url:url.href,sha,mode};
}
