import test from 'node:test';import assert from 'node:assert/strict';import {planRuntime} from '../src/lib/runtime-plan.mjs';
test('same-mode area, extra time and explicit reserve determine the scenario',()=>{const r=planRuntime(72,.9,10,20,120);assert.equal(r.duration,90);assert.equal(r.needed,108);assert.equal(r.sufficient,true);assert.equal(planRuntime(72,.9,10,20,100).sufficient,false);});
test('boundary and zero reserve',()=>{assert.equal(planRuntime(60,1,0,0,60).sufficient,true);});
test('empty-equivalent, negative, infinite and impossible input cannot yield reassuring result',()=>{for(const args of [[0,1,0,20,120],[60,0,0,20,120],[60,1,-1,20,120],[60,1,0,20,NaN],[60,1,0,101,120],[60,Infinity,0,20,120]])assert.throws(()=>planRuntime(...args));});
