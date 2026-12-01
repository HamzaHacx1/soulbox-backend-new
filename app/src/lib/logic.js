// The client's logic file (src/logic/soulbox_logic.js) is used exactly as shipped: it is plain script
// with a CommonJS export, so it is loaded as text and run with its own `module` object. The answer-key
// tests in test/app-logic.test.js run the same file in Node.
import source from '../logic/soulbox_logic.js?raw';

const module = { exports: {} };
new Function('module', source)(module);
export default module.exports;
