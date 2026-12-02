import assert from 'node:assert/strict';
import {consultationMessage,consultationLinks} from '../lib/consultation.ts';
import {guideKind,guidePage,guideView,destinationsUrl} from '../lib/guide-navigation.ts';
for(const value of [undefined,null,'','-1','0','1.5','NaN','Infinity','1e100'])assert.equal(guidePage(value),1);
assert.equal(guidePage('2'),2);assert.equal(guideKind('private'),'private');assert.equal(guideKind('unknown'),'all');assert.equal(guideView('saved'),'saved');assert.equal(guideView('unknown'),'directory');
const draft={name:'  Test & Example  ',stage:'Exploring',destination:'عُمان + UK',subject:'Arts & design',message:'A question?\nSecond line #1'};
for(const arabic of [false,true]){const message=consultationMessage(draft,arabic);const links=consultationLinks(message,arabic);assert.equal(new URL(links.whatsapp).searchParams.get('text'),message);assert.equal(new URL(links.email).searchParams.get('body'),message);assert.ok(message.includes('Test & Example'));assert.ok(message.includes('عُمان + UK'));assert.ok(message.includes('A question?\nSecond line #1'));}
const blank=consultationMessage({...draft,name:' ',destination:'',subject:''},false);assert.ok(!blank.includes('Name:'));assert.ok(!blank.includes('Subject:'));
console.log('PASS: invalid/shared guide state, bilingual consultation content, optional fields, and safe URL encoding for WhatsApp and email drafts.');

const legacy={country:'australia',view:'saved',q:'Arts & علوم + design',institution:'australia-1',kind:'public',page:'2',tag:['a','b'],empty:undefined};
const migrated=new URL(destinationsUrl(legacy),'https://arjaaom.com');assert.equal(migrated.pathname,'/destinations');for(const [key,value] of Object.entries(legacy)){if(Array.isArray(value))assert.deepEqual(migrated.searchParams.getAll(key),value);else if(value!==undefined)assert.equal(migrated.searchParams.get(key),value);else assert.equal(migrated.searchParams.has(key),false);}assert.equal(destinationsUrl({}),'/destinations');
console.log('PASS: legacy destinations URL preserves country, search, profile, filters and pagination without a second page.');
