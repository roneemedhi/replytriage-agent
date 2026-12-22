import assert from'node:assert';import{classifyReply,enquiryCheck}from'../src/logic.js';
assert.equal(classifyReply('Yes call Tuesday').label,'Interested');assert.equal(classifyReply('unsubscribe').label,'Opt-out');assert.equal(classifyReply('not now, next quarter').label,'Not now');assert.equal(classifyReply('what is the price?').label,'Objection');assert.equal(classifyReply('hmm').label,'Needs human review');
assert.equal(enquiryCheck({name:'A',email:'a@b.co',message:'hi'}),true);assert.equal(enquiryCheck({name:'A',email:'nope',message:'hi'}),false);
console.log('replytriage tests pass');
