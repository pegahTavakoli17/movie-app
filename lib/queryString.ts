type QueryValue=string|number|boolean|null|undefined
export function buildQuery(params:Record<string,QueryValue>):string{
const searchParams=new URLSearchParams()
for(const [key,value] of Object.entries(params)){
    if(value===null||value===undefined||value==='')continue;
    searchParams.set(key,String(value))
}
const query=searchParams.toString();
return query?`?${query}`:''
}