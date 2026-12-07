export const searchTerms=(query:string)=>query.toLowerCase().trim().split(/\s+/).filter(Boolean);
export function matchesTerms(terms:readonly string[],text:string){
 if(!terms.length)return true;
 const searchable=text.toLowerCase();
 return terms.every(term=>searchable.includes(term));
}
