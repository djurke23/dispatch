// Povratak: kad je posao gotov, ekipa se sama vraća, a ishod stigne kao kartica. Dodir na karticu otvara ceo izveštaj.
// Coming home: when a job is done the team drives back on its own and the outcome arrives as a card. Tap it for the full report.
let cards=[],cardOn=null,cardT=0,lvWait=[],cardHid=0;
const CARDT=4.6;let cardW=0;/* koliko još loptica igra pre ishoda */
/* ovi ishodi zaslužuju ceo ekran: prvi posao u igri, protivnici i lične misije */
const bigEnd=c=>!!G.tut||BOSS.test(c.k)||!!own(c.k);
function settle(c){if(bigEnd(c)){/* veliki ishod čeka da se zatvori ono što igrač upravo radi */if(V.t=='')show(resolve(c));else if(V.t=='bot')resolve(c);else c.t=.4;return}
 const R=resolve(c);if(R.lv?.length)lvWait=[...new Set([...lvWait,...R.lv])];G.hold=2.4;cards.push(R)}
const cardLine=R=>{const s=tr(CALL[R.k].x[R.win?2:3]),m=s.match(/^.{20,}?[.!?](?=\s|$)/);return m?m[0]:s};
const cardHTML=R=>`<button class="bk ${R.win?'ok':'no'}" data-rep="1" aria-label="${_('Ceo izveštaj','Full report')}"><span class="bkc">${R.crew.map(i=>photo(i,'',won(i,R.win))).join('')}</span><span class="bkt"><b>${tr(CALL[R.k].x[0])}</b><small>${cardLine(R)}</small></span><span class="stamp ${R.win?'ok':'no'}">${R.win?_('Rešeno!','Solved!'):_('Nije uspelo','It didn’t work')}</span>${R.lv.length?`<em>${_('Novi nivo','Level up')}: ${R.lv.map(i=>nm(i)).join(', ')}</em>`:''}<i></i></button>`;
/* prvo petougao sa lopticom, bez ishoda */
const cardAsk=R=>`<button class="bk ask" data-rep="1"><span class="bkc">${pent0(R)}</span><span class="bkt"><b>${tr(CALL[R.k].x[0])}</b><small>${_('Šansa','Chance')} ${pct(R.ch)}%</small></span></button>`;
function cardShow(R){const e=$('#back');cardW=0;e.innerHTML=cardHTML(R);e.classList.add('shown');W3?.burst(CALL[R.k].loc,R.win);floatUp(R);react(R);buzz(R.win?'win':'miss');sfx(R.win?'strum':'flop',R.win?.3:.28)}
function cardTick(dt){const e=$('#back');if(!G||G.over||G.prac){if(cardOn||cards.length||lvWait.length){cards=[];cardOn=null;lvWait=[]}e.classList.remove('on');return}
 /* dok je otvoren neki prozor ili igrica, kartica se skloni; posle se vrati samo ako nije stigla da se pročita */
 if(V.t){if(cardOn&&e.classList.contains('on')){e.classList.remove('on');cardHid=1}return}
 if(cardHid){cardHid=0;if(cardOn){if(cardW<=0&&cardT<CARDT-1.6)cardOn=null;else e.classList.add('on')}}
 if(cardOn&&cardW>0){cardW-=dt;const w=cwOf(cardOn);if(cardW>0)cardBall(cardOn,1-cardW/w);else cardShow(cardOn);return}
 /* dok Radoje objašnjava karticu, ona ne odlazi */if(cardOn&&guide()?.k=='l_card')return;
 if(cardOn){cardT-=dt;if(cardT<=.35)e.classList.remove('on');if(cardT<=0)cardOn=null;return}
 if(cards.length&&cutT<=0){const R=cardOn=cards.shift();cardT=cards.length?CARDT*.6:CARDT;e.classList.remove('on','shown');cardW=cwOf(R);if(cardW)e.innerHTML=cardAsk(R);else cardShow(R);e.offsetWidth;e.classList.add('on');return}
 if(lvWait.length&&cutT<=0&&!cutQ.length)lvShow(lvWait.splice(0))}
/* smena se ne završava dok se poslednji ishod ne vidi */
const cardsOpen=()=>!!(cards.length||lvWait.length||cardOn&&cardT>1.2);
function cardOpen(){const R=cardOn;if(!R)return;/* dodir dok loptica igra odmah otkriva ishod */if(cardW>0)return cardShow(R);cardOn=null;$('#back').classList.remove('on');const l=R.lv;/* novi nivo se pokazuje posle izveštaja */lvWait=lvWait.filter(i=>!l.includes(i));buzz('tap');show(R)}
