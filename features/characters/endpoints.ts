export const CHARACTER_ENDPOINTS={
list:"/character",
detail:(id:number)=> `/character/${id}`,
}as const;