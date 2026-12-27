const assert=require('node:assert/strict');
const {analyze}=require('./engine');
const cases=[
["My laptop is connected to Wi-Fi but has no internet","Network","KB-101"],
["I cannot sign into my account after a password reset","Identity","KB-102"],
["My Windows laptop is running slowly","Hardware","KB-103"],
["Printer shows offline and will not print","Hardware","KB-104"],
["Suspicious phishing email with a link","Security","KB-105"],
["VPN cannot connect to company network","Network","KB-106"],
["Application crashes on startup","Software","KB-107"],
["External monitor black screen cable","Hardware","KB-108"]
];
for(const [q,cat,id] of cases){const r=analyze(q);assert.equal(r.category,cat,q);assert.equal(r.matches[0].article.id,id,q)}
assert.equal(analyze("ransomware detected").priority,"High");
assert.equal(analyze("zebra pineapple astronomy").matched,false);
assert.equal(analyze("").category,"Other");
console.log("11 retrieval and triage tests passed");
