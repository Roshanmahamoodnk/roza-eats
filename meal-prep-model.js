/* Roza Eats V1.5 menu brief. Figures transcribed from the user's poster, not validated recipes.
 * Protein, calories and dates below are planning references, never a prescribed diet or booking. */
(function(root){
 'use strict';
 var DAY=86400000,IST=330*60000,types=['breakfast','lunch','dinner'];
 var rows=[
  ['mon','Monday','തിങ്കൾ',[
   ['Berry–Chia Cheesecake Overnight Oats','ബെറി–ചിയ ചീസ്‌കേക്ക് ഓവർനൈറ്റ് ഓട്സ്',530,39.8],
   ['Creamy Chicken Shawarma Bowl','ക്രീമി ചിക്കൻ ഷവർമ ബൗൾ',568,88.7],
   ['Lemon–Garlic Chicken with Jowar Roti','ലെമൺ–ഗാർലിക് ചിക്കനും ജോവർ റൊട്ടിയും',571,47.3]]],
  ['tue','Tuesday','ചൊവ്വ',[
   ['Mango–Coconut Overnight Oats','മാങ്ങ–തേങ്ങ ഓവർനൈറ്റ് ഓട്സ്',525,38.7],
   ['Chicken Burrito Little Millet Bowl','ചിക്കൻ ബുറിറ്റോ ലിറ്റിൽ മില്ലറ്റ് ബൗൾ',566,83.1],
   ['Garlic–Paprika Chicken Rice Bowl with Boiled Egg','ഗാർലിക്–പാപ്രിക ചിക്കൻ റൈസ് ബൗളും പുഴുങ്ങിയ മുട്ടയും',554,49.6]]],
  ['wed','Wednesday','ബുധൻ',[
   ['Ragi–Cocoa Berry Overnight Oats','റാഗി–കൊക്കോ ബെറി ഓവർനൈറ്റ് ഓട്സ്',538,40.9],
   ['Lean Beef / Chicken Quinoa Bowl','ലീൻ ബീഫ് / ചിക്കൻ ക്വിനോവ ബൗൾ',577,86.2,true],
   ['Creamy Chicken Pasta','ക്രീമി ചിക്കൻ പാസ്ത',586,46.9]]],
  ['thu','Thursday','വ്യാഴം',[
   ['Banana–Walnut Cinnamon Overnight Oats','വാഴപ്പഴം–വാൽനട്ട് കറുവപ്പട്ട ഓവർനൈറ്റ് ഓട്സ്',555,38.0],
   ['Tandoori Chicken Rice Bowl','തന്തൂരി ചിക്കൻ റൈസ് ബൗൾ',549,85.9],
   ['Grilled Chicken with Boiled Egg & Jowar Roti','ഗ്രിൽഡ് ചിക്കൻ, പുഴുങ്ങിയ മുട്ട, ജോവർ റൊട്ടി',558,47.8]]],
  ['fri','Friday','വെള്ളി',[
   ['Apple–Cinnamon Raisin Overnight Oats','ആപ്പിൾ–കറുവപ്പട്ട ഉണക്കമുന്തിരി ഓവർനൈറ്റ് ഓട്സ്',548,39.2],
   ['Mediterranean Chicken Little Millet Bowl','മെഡിറ്ററേനിയൻ ചിക്കൻ ലിറ്റിൽ മില്ലറ്റ് ബൗൾ',563,85.9],
   ['Garlic–Pepper Beef / Chicken Rice Bowl','ഗാർലിക്–പെപ്പർ ബീഫ് / ചിക്കൻ റൈസ് ബൗൾ',566,49.3,true]]],
  ['sat','Saturday','ശനി',[
   ['Mocha–Almond Overnight Oats','മോക്ക–ബദാം ഓവർനൈറ്റ് ഓട്സ്',558,44.1],
   ['Creamy Chicken Shawarma Bowl','ക്രീമി ചിക്കൻ ഷവർമ ബൗൾ',568,84.3],
   ['Lemon–Herb Chicken with Boiled Egg & Ragi Roti','ലെമൺ–ഹെർബ് ചിക്കൻ, പുഴുങ്ങിയ മുട്ട, റാഗി റൊട്ടി',572,45.5]]],
  ['sun','Sunday','ഞായർ',[
   ['Date–Cardamom Pistachio Overnight Oats','ഈന്തപ്പഴം–ഏലക്ക പിസ്ത ഓവർനൈറ്റ് ഓട്സ്',552,39.4],
   ['Peri–Peri Chicken Rice Bowl','പെരി–പെരി ചിക്കൻ റൈസ് ബൗൾ',582,86.2],
   ['Beef / Chicken Kebabs with Boiled Egg & Jowar Roti','ബീഫ് / ചിക്കൻ കബാബ്, പുഴുങ്ങിയ മുട്ട, ജോവർ റൊട്ടി',576,51.0,true]]]
 ];
 var days=rows.map(function(r,index){return {id:r[0],name:r[1],ml:r[2],index:index,meals:r[3].map(function(m,i){return {id:r[0]+'-'+types[i],type:types[i],name:m[0],ml:m[1],kcal:m[2],protein:m[3],variantPending:m[4]===true,draft:true};})};});
 var meals=days.reduce(function(a,d){return a.concat(d.meals);},[]);
 function round(n){return Math.round((n+Number.EPSILON)*10)/10;}
 function selectedTypes(v){if(v===undefined)return types.slice();if(!Array.isArray(v)||!v.length||v.some(function(x){return !types.includes(x);}))return null;return types.filter(function(x){return v.includes(x);});}
 function dayTotal(index,mealTypes){var selected=selectedTypes(mealTypes);if(!Number.isInteger(index)||index<0||index>6||!selected)return null;var list=days[index].meals.filter(function(m){return selected.includes(m.type);});return {kcal:list.reduce(function(n,m){return n+m.kcal;},0),protein:round(list.reduce(function(n,m){return n+m.protein;},0)),count:list.length,draft:true};}
 function summary(indexes,mealTypes){
  if(indexes===undefined)indexes=[0,1,2,3,4,5,6];
  var selected=selectedTypes(mealTypes);
  if(!Array.isArray(indexes)||!indexes.length||!selected||indexes.some(function(i){return !Number.isInteger(i)||i<0||i>6;}))return null;
  var unique=Array.from(new Set(indexes)),totals=unique.map(function(i){return dayTotal(i,selected);});
  var kcal=totals.reduce(function(n,t){return n+t.kcal;},0),protein=round(totals.reduce(function(n,t){return n+t.protein;},0));
  return {days:unique.length,count:totals.reduce(function(n,t){return n+t.count;},0),kcal:kcal,protein:protein,averageKcal:round(kcal/unique.length),averageProtein:round(protein/unique.length),draft:true};
 }
 // Caller must obtain explicit healthy-adult resistance-training eligibility; this is not a universal requirement.
 function proteinReference(weight,eligible){if(eligible!==true||(typeof weight!=='number'&&typeof weight!=='string')||String(weight).trim()==='')return null;var n=Number(weight);return Number.isFinite(n)&&n>=35&&n<=220?round(n*1.6):null;}
 function validDate(s){if(typeof s!=='string'||!/^20\d{2}-\d{2}-\d{2}$/.test(s))return false;var d=new Date(s+'T00:00:00Z');return Number.isFinite(+d)&&d.toISOString().slice(0,10)===s;}
 function timestamp(now){if(now===undefined)return Date.now();if(now===null||typeof now==='boolean'||Array.isArray(now))return NaN;return now instanceof Date?+now:typeof now==='number'?now:typeof now==='string'?Date.parse(now):NaN;}
 function today(now){var n=timestamp(now);return Number.isFinite(n)?new Date(n+IST).toISOString().slice(0,10):null;}
 function dates(start){if(!validDate(start))return [];var n=Date.parse(start+'T00:00:00Z');return Array.from({length:7},function(_,i){return new Date(n+i*DAY).toISOString().slice(0,10);});}
 function isMonday(start){return validDate(start)&&new Date(start+'T00:00:00Z').getUTCDay()===1;}
 function dropTimestamp(date){return Date.parse(date+'T08:00:00+05:30');}
 function nextMonday(now){var n=timestamp(now);if(!Number.isFinite(n))return null;var start=today(n),candidate=Date.parse(start+'T00:00:00Z'),dow=new Date(candidate).getUTCDay();candidate+=((8-dow)%7)*DAY;start=new Date(candidate).toISOString().slice(0,10);if(dropTimestamp(start)-n<DAY)start=new Date(candidate+7*DAY).toISOString().slice(0,10);return start;}
 function schedule(start,now){
  var n=timestamp(now);
  if(!Number.isFinite(n))return {available:false,reason:'now'};
  if(!validDate(start))return {available:false,reason:'date'};
  if(!isMonday(start))return {available:false,reason:'monday'};
  var calendar=dates(start),first=dropTimestamp(start);
  if(first-n<DAY)return {available:false,reason:'cutoff'};
  return {available:true,start:start,dates:calendar,booked:false,illustrative:true,timezone:'Asia/Kolkata',time:'08:00',drops:[
   {date:calendar[0],cutoff:new Date(first-DAY).toISOString(),time:'08:00',dayIndexes:[0,1,2],mealDates:calendar.slice(0,3)},
   {date:calendar[3],cutoff:new Date(dropTimestamp(calendar[3])-DAY).toISOString(),time:'08:00',dayIndexes:[3,4,5,6],mealDates:calendar.slice(3)}
  ]};
 }
 function totalMeals(ids){if(!Array.isArray(ids)||new Set(ids).size!==ids.length)return null;var list=ids.map(function(id){return meals.find(function(m){return m.id===id;});});if(list.some(function(m){return !m;}))return null;return {kcal:list.reduce(function(n,m){return n+m.kcal;},0),protein:round(list.reduce(function(n,m){return n+m.protein;},0)),count:list.length,draft:true};}
 function freshTracker(date){return validDate(date)?{date:date,completed:[]}:null;}
 function validateTracker(input){
  if(!input||!validDate(input.date))return null;
  var completed=input.completed===undefined?[]:input.completed;
  if(!totalMeals(completed))return null;
  // Deliberate allowlist: body, health, contact and free-text data never survive validation.
  return {date:input.date,completed:completed.slice()};
 }
 function checkIn(input,mealId,completed,now){var clean=validateTracker(input),current=today(now);if(!clean||!current||clean.date>current||typeof completed!=='boolean'||!meals.some(function(m){return m.id===mealId;}))return null;var index=clean.completed.indexOf(mealId);if(completed&&index<0)clean.completed.push(mealId);if(!completed&&index>=0)clean.completed.splice(index,1);return clean;}
 var api={days:days,meals:meals,types:types,totalMeals:totalMeals,dayTotal:dayTotal,summary:summary,proteinReference:proteinReference,validDate:validDate,today:today,dates:dates,nextMonday:nextMonday,schedule:schedule,freshTracker:freshTracker,validateTracker:validateTracker,checkIn:checkIn};
 if(typeof module==='object'&&module.exports)module.exports=api;else root.RozaPrep=api;
})(typeof window!=='undefined'?window:globalThis);
