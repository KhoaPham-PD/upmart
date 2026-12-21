// Presentation receipts only. Aggregates never mutate the economic state.
export function confirmedOrders(before,after){
 if(!before||!after||after.version<=before.version||after.lastHour-before.lastHour!==1)return [];
 const counts={black:after.report.black-before.report.black,milk:after.report.milk-before.report.milk};
 if(Object.values(counts).some(n=>!Number.isSafeInteger(n)||n<0)||counts.black+counts.milk!==after.sales-before.sales)return [];
 const prices=before.pending&&before.pending.effectiveHour<=after.lastHour?before.pending.prices:before.prices;
 if(counts.black*prices.black+counts.milk*prices.milk!==after.report.revenue-before.report.revenue)return [];
 const orders=[];
 // Match the core's alternating product priority, preserving each confirmed unit.
 for(const product of after.lastHour%2===0?['black','milk']:['milk','black']){
  for(let i=0;i<counts[product];i++)orders.push({id:after.version+':'+product+':'+i,product,name:product==='black'?'Cà phê đen':'Cà phê sữa',qty:1,price:prices[product]});
 }
 return orders;
}
