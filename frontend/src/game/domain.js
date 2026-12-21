// The reference domain is byte-identical to prototype/v020/core.js.
// Its UMD global is loaded once; React never directly calls mutating operations.
import '../legacy/core.js';
export const core = globalThis.CafeCore;
