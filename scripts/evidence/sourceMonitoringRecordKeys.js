// Fixed schemas on hot journal paths: compare own enumerable key membership
// directly rather than sorting and joining every record's keys. Cardinality
// plus membership rejects missing, additional and comma-combined keys.
export function exactMonitoringKeys(value,fields){
 if(!value)return false;
 const actual=Object.keys(value);
 if(actual.length!==fields.size)return false;
 for(const key of actual)if(!fields.has(key))return false;
 return true;
}
