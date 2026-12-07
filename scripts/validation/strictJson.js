// Build-time strict JSON: JSON.parse validates syntax; the second pass
// detects repeated decoded member names, including escaped equivalents.
// Never silently accept the last of two competing facts.
export function parseStrictJson(source,label="JSON"){
  if(typeof source!=="string")throw new TypeError(label+": expected JSON text");
  let value;
  try{value=JSON.parse(source);}catch(cause){throw new SyntaxError(label+": "+cause.message,{cause});}
  const token=/"(?:[^"\\\u0000-\u001f]|\\(?:["\\/bfnrt]|u[0-9a-fA-F]{4}))*"|[{}\[\]:,]|-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?|true|false|null/g;
  const stack=[];
  let current;
  while((current=token.exec(source))!==null){
    const t=current[0],frame=stack.at(-1);
    if(frame?.kind==="object"&&frame.keyExpected&&t.startsWith('"')){
      const key=JSON.parse(t);
      if(frame.keys.has(key))throw new SyntaxError(label+": duplicate JSON key "+JSON.stringify(key)+" at offset "+current.index);
      frame.keys.add(key);frame.keyExpected=false;
    }
    if(t==="{")stack.push({kind:"object",keys:new Set(),keyExpected:true});
    else if(t==="[")stack.push({kind:"array"});
    else if(t==="}"||t==="]")stack.pop();
    else if(t===","&&frame?.kind==="object")frame.keyExpected=true;
  }
  return value;
}
