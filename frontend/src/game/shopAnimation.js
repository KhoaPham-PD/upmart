// Pure presentation timeline: triggered ONLY by a confirmed purchase receipt.
// Smile with relaxed hands, offer parcel, then thank the customer. No money/count pose.
export const SHOP_RECEIPT_STAGES=Object.freeze([
 {phase:'smile',start:0},{phase:'handoff',start:550},{phase:'thanks',start:1450},{phase:'idle',start:3500}
]);
export function receiptPhase(elapsed){return SHOP_RECEIPT_STAGES.reduce((p,s)=>elapsed>=s.start?s.phase:p,'idle')}
