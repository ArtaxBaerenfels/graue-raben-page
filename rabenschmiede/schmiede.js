/* Rabenschmiede: baut aus fünf Eigenschaften einen Vorstellungstext.
   {N} = Name, [er|sie] = männliche und weibliche Form.
   weg = warum zu den Raben, tat = was die Figur so treibt, ruf = Nebensatz nach "man erzählt sich," */
const E=[
{l:"Geldgeil",t:"[Der|Die] mit dem Ohr für fallende Münzen",
 weg:"Nicht aus Überzeugung, wie [er|sie] gern zugibt, sondern weil jemand das Wort „Schatzkammer“ hatte fallen lassen.",
 tat:["Eine Münze, die irgendwo in den Rabenlanden zu Boden fällt, hört {N} noch im Tiefschlaf. Kurz darauf ist die Münze weg.","Für ein Kupferstück trägt {N} Wasser, für ein Silberstück trägt [er|sie] Rüstung, und ab einem Goldstück werden auch keine Fragen mehr gestellt."],
 ruf:"dass [er|sie] dem Thane der Münzen einmal die eigene Geldkatze verkauft hat. Mit Gewinn"},
{l:"Trinkfest",t:"Ehrengast der Schenke zum grauen Felsen",
 weg:"Eigentlich wollte [er|sie] nur nach dem Weg zur nächsten Schenke fragen. Am Morgen danach war [er|sie] Mitglied.",
 tat:["In der Schenke „Zum grauen Felsen“ hat {N} einen eigenen Hocker, einen eigenen Krug und eine sehr lange eigene Rechnung.","Wenn andere unter dem Tisch liegen, bestellt {N} noch eine Runde Leckermaul und erkundigt sich höflich, wann es denn endlich losgeht."],
 ruf:"dass der Wirt in Karlshorst nur dank {N} sein Dach neu decken konnte"},
{l:"Verfressen",t:"Schrecken aller Vorratskammern",
 weg:"Der Duft des Eintopfs hatte [ihn|sie] durch den halben Rabenforst gelockt, und der Kessel war noch halb voll.",
 tat:["Vor jeder Schlacht stellt {N} dieselbe Frage: ob es vorher noch etwas zu essen gibt. Und nach jeder Schlacht dieselbe noch einmal.","Marschverpflegung für drei Tage reicht bei {N} ungefähr bis zum Burgtor."],
 ruf:"dass in Hasenbrück die Haselnussküchlein versteckt werden, sobald [er|sie] über die Brücke kommt"},
{l:"Stinkfaul",t:"[Hüter|Hüterin] der weichsten Schlafstatt",
 weg:"Die Raben suchten noch jemanden für die Nachtwache, und {N} hatte „Nacht“ gehört, aber nicht „Wache“.",
 tat:["Arbeit fasziniert {N}. [Er|Sie] kann ihr stundenlang zusehen, am liebsten im Liegen.","Sobald Holz zu hacken ist, plagt {N} eine alte Kriegsverletzung. Sie wechselt je nach Aufgabe die Körperseite."],
 ruf:"dass [er|sie] eine ganze Schlacht verschlafen und danach trotzdem den Sieg gefeiert hat"},
{l:"Großmäulig",t:"Größte Klappe nördlich von Meltron",
 weg:"[Er|Sie] verkündete, man habe [ihn|sie] sicher schon erwartet. Das hatte niemand, aber es klang sehr überzeugend.",
 tat:["Den Drachen, den {N} einst erschlagen hat, gab es wirklich. Er war nur etwas kleiner, hatte Federn und legte Eier.","Bescheidenheit, sagt {N}, sei [seine|ihre] größte Stärke. Dicht gefolgt von allen anderen."],
 ruf:"dass [er|sie] im Alleingang ein Heer besiegt hat. Die Geschichte stammt allerdings von {N}"},
{l:"Feige",t:"[Meister|Meisterin] des geordneten Rückzugs",
 weg:"Hinter so vielen bewaffneten Leuten, dachte [er|sie], steht man eigentlich ganz sicher.",
 tat:["Im Kampf ist {N} stets genau dort, wo man [ihn|sie] am wenigsten vermutet: weit hinten, hinter einem Baum.","{N} nennt es nicht Weglaufen. {N} nennt es Erkundung in die Gegenrichtung."],
 ruf:"dass noch kein Feind je [sein|ihr] Gesicht gesehen hat, sehr wohl aber [seine|ihre] Fersen"},
{l:"Rauflustig",t:"Erste Faust im Getümmel",
 weg:"Am Tor brach [er|sie] einen Streit vom Zaun, gewann ihn knapp und wurde vom Verlierer zum Essen eingeladen.",
 tat:["Meinungsverschiedenheiten klärt {N} gern im Gespräch. Das Gespräch dauert meist einen Satz, dann fliegt ein Hocker.","Wird es irgendwo laut, krempelt {N} schon einmal vorsorglich die Ärmel hoch und fragt erst hinterher, worum es ging."],
 ruf:"dass [er|sie] sich einmal mit dem eigenen Schatten geprügelt hat. Es ging unentschieden aus"},
{l:"Neugierig",t:"Nase in fremden Angelegenheiten",
 weg:"Jemand hatte gesagt, hinter dem Wald gebe es nichts zu sehen. Mehr brauchte es bei {N} nicht.",
 tat:["Steht an einer Tür „Nicht öffnen“, dann hat {N} sie bereits geöffnet und fragt nun, wo die nächste ist.","{N} liest fremde Briefe nur, um sicherzugehen, dass sie auch wirklich für jemand anderen bestimmt sind."],
 ruf:"dass [er|sie] an den alten Steinen bei Hasenbrück gewesen ist. Seither will niemand mehr wissen, ob es Kopfschmerzen waren oder Durchfall"},
{l:"Diebisch",t:"[Finder|Finderin] noch nicht verlorener Dinge",
 weg:"Drei Burgtore weiter südlich hatte man [ihm|ihr] recht deutlich gemacht, dass ein Ortswechsel gesund wäre.",
 tat:["{N} hat noch nie etwas gestohlen. [Er|Sie] findet nur auffallend oft Dinge, bevor sie jemand verloren hat.","Wer {N} die Hand schüttelt, zählt danach besser die Ringe. Und dann die Finger."],
 ruf:"dass selbst die Raben auf den Zinnen ihr Glitzerzeug verstecken, wenn [er|sie] vorbeigeht"},
{l:"Eitel",t:"[Schönster Rabe|Schönste Räbin] weit und breit, nach eigener Aussage",
 weg:"Grau, stellte [er|sie] fest, schmeichelt [seinem|ihrem] Teint ganz außerordentlich.",
 tat:["Vor dem Kampf poliert {N} den Schild. Nicht gegen die Hiebe, sondern weil man sich darin so gut sehen kann.","Eine Narbe käme {N} durchaus gelegen, solange sie gut sitzt und zur Gewandung passt."],
 ruf:"dass [er|sie] einen Angriff abbrechen ließ, weil das Licht ungünstig stand"},
{l:"Abergläubisch",t:"[Träger|Trägerin] von siebzehn Glücksbringern",
 weg:"Ein Rabe hatte [ihm|ihr] auf die Schulter gemacht. Wenn das kein Zeichen war!",
 tat:["{N} betritt keinen Raum mit dem falschen Fuß zuerst. Leider weiß [er|sie] nie genau, welcher der falsche ist.","Gegen den bösen Blick trägt {N} Knoblauch, gegen Geister Salz und gegen Erkältung beides. Man riecht [ihn|sie] rechtzeitig."],
 ruf:"dass [er|sie] vor jeder Reise die Raben zählt und bei ungerader Zahl zu Hause bleibt"},
{l:"Stur",t:"Härtester Schädel seit Blitzwalde",
 weg:"Man sagte [ihm|ihr] dreimal, es sei kein Platz mehr frei. Beim vierten Mal war [er|sie] schon eingezogen.",
 tat:["Mit {N} zu streiten ist wie mit der Eiche von Blitzwalde zu reden, nur dass die Eiche gelegentlich nachgibt.","Wenn {N} sagt, es gehe hier entlang, dann geht es hier entlang. Notfalls durch die Wand."],
 ruf:"dass [er|sie] einmal zwei Tage vor einem Ochsen stand, bis der Ochse auswich"},
{l:"Tollpatschig",t:"Bekannt aus zahlreichen Missgeschicken",
 weg:"Genau genommen kam [er|sie] nicht an, sondern fiel durchs Dach, und die Reparatur wird bis heute abgearbeitet.",
 tat:["Schleichen kann {N} hervorragend, bis auf das Scheppern, das Fluchen und den Sturz am Ende.","{N} hat schon mehr Krüge zerbrochen als Schilde und mehr eigene Zehen getroffen als Feinde."],
 ruf:"dass die Gegner [ihm|ihr] freiwillig Platz machen, weil niemand weiß, wohin der nächste Hieb geht. {N} weiß es auch nicht"},
{l:"Liebestoll",t:"Gebrochene Herzen in allen fünf Dörfern",
 weg:"Auf der Burgmauer stand jemand mit sehr schönen Augen. Wer es war, hat [er|sie] nie herausgefunden, aber die Suche dauert an.",
 tat:["{N} verliebt sich ungefähr so oft, wie andere ihre Socken wechseln, und manchmal deutlich öfter.","An die Müllerstochter von Unterstrom hat {N} vierzehn Gedichte geschrieben. Die Müllerin hat gar keine Tochter."],
 ruf:"dass die Nixen von Unterstrom untertauchen, sobald [er|sie] am Ufer zu singen beginnt"},
{l:"Geheimnistuerisch",t:"Weiß mehr, als [er|sie] sagt. Oder tut so",
 weg:"Über die Gründe schweigt [er|sie], allerdings so auffällig, dass inzwischen alle danach fragen.",
 tat:["Fragt man {N} nach der Uhrzeit, blickt [er|sie] sich erst um, senkt die Stimme und sagt dann: „Das hängt davon ab, wer es wissen will.“","{N} trägt stets einen versiegelten Brief bei sich. Darin steht vermutlich eine Einkaufsliste."],
 ruf:"dass {N} gar nicht {N} heißt. Das Gerücht hat [er|sie] selbst gestreut"},
{l:"Rachsüchtig",t:"[Führer|Führerin] einer sehr langen Liste",
 weg:"Irgendwo da draußen läuft jemand herum, der [ihm|ihr] noch ein Paar Stiefel schuldet, und allein sucht es sich so schlecht.",
 tat:["{N} vergisst nichts und verzeiht noch weniger. Die Liste ist inzwischen in drei Bänden erschienen.","Wer {N} das letzte Stück Braten wegnimmt, sollte in den nächsten zwanzig Jahren vorsichtig schlafen."],
 ruf:"dass [er|sie] sogar der Treppenstufe Rache geschworen hat, über die [er|sie] im Winter gestolpert ist"},
{l:"Treu",t:"[Der|Die] Letzte, [der|die] geht",
 weg:"Eine warme Mahlzeit und ein freundliches Wort genügten, seither würde [er|sie] für jeden Raben durchs Feuer gehen.",
 tat:["Wer {N} an der Seite hat, braucht keinen Schild. Einen nassen Lappen für die Wunden danach allerdings schon.","Ruft ein Rabe um Hilfe, ist {N} schon unterwegs, meist ohne Stiefel und manchmal ohne Hose, aber unterwegs."],
 ruf:"dass [er|sie] einmal drei Nächte im Regen Wache hielt, weil niemand gesagt hatte, dass alle längst zu Hause waren"},
{l:"Besserwisserisch",t:"[Berater|Beraterin] ohne Auftrag",
 weg:"[Er|Sie] hatte gehört, wie die Raben ihre Angelegenheiten regeln, und kam, um es ihnen richtig zu erklären.",
 tat:["„Eigentlich“ ist das Lieblingswort von {N}. Eigentlich hält man das Schwert anders, eigentlich brennt Holz so besser, und eigentlich hat niemand gefragt.","{N} hat die Satzung der Grauen Raben vollständig gelesen und zitiert daraus, auch beim Essen und auch nachts."],
 ruf:"dass [er|sie] einem Schmied das Schmieden erklärt hat. Die Beule sieht man noch"},
{l:"Magisch unbegabt",t:"[Meister|Meisterin] der verpuffenden Zauber",
 weg:"In der Zauberschule hatte man sich in aller Freundschaft getrennt, gleich nach dem Brand.",
 tat:["{N} beherrscht genau einen Zauber. Was er bewirkt, ist jedes Mal eine Überraschung, meist für die Umstehenden.","Beim letzten Ritual sollte {N} nur die Kerze halten. Die Augenbrauen wachsen langsam wieder nach."],
 ruf:"dass [er|sie] eine Kröte in einen Prinzen verwandeln wollte und die Kröte seitdem beleidigt ist"},
{l:"Giftmischerisch",t:"Kostet nie von der eigenen Suppe",
 weg:"Im Rabenforst wachsen Kräuter, die anderswo verboten sind, und [er|sie] hatte ohnehin schon den Korb dabei.",
 tat:["Der Tee von {N} hilft gegen alles. Vor allem dagegen, noch einmal um Tee zu bitten.","{N} schwört, dass der Unterschied zwischen Heiltrank und Gift nur ein Löffelchen ist. Leider verlegt [er|sie] ständig den Löffel."],
 ruf:"dass am Tisch erst gegessen wird, wenn {N} zuerst gekostet hat"},
{l:"Musikalisch (angeblich)",t:"Barde wider jeden Rat",
 weg:"Aus Karlshorst hatte man [ihn|sie] mitsamt [seiner|ihrer] Laute hinausbegleitet, und die Burg hat dickere Mauern.",
 tat:["Wenn {N} abends am Feuer singt, fliegen die Raben auf. Manche halten es für Ergriffenheit.","{N} kennt neun Strophen jeder Ballade, davon stimmen zwei. Gesungen werden alle neun."],
 ruf:"dass [sein|ihr] Gesang einmal eine ganze Belagerung beendet hat. Beide Seiten hatten darum gebeten"},
{l:"Wasserscheu",t:"Gegen den Wind [ein Freund|eine Freundin]",
 weg:"In Unterstrom hatte man [ihm|ihr] ein Bad angeboten. Auf der Flucht davor lief [er|sie] geradewegs den Raben in die Arme.",
 tat:["Das Badehaus von Unterstrom kennt {N} nur vom Hörensagen. Das Badehaus kennt {N} vom Riechen.","Beim Anschleichen achtet {N} streng auf die Windrichtung. Die Kameraden inzwischen auch."],
 ruf:"dass man [ihn|sie] in Pferch für einen Einheimischen hielt, der Nase nach"},
{l:"Morgenmuffelig",t:"Vor Mittag nicht ansprechen",
 weg:"Die Raben waren die Ersten, die [ihn|sie] einfach ausschlafen ließen. Das vergisst man nicht.",
 tat:["Vor dem ersten heißen Becher spricht {N} nicht, sondern knurrt. Erfahrene Raben verstehen drei der sieben Knurrlaute.","Wer {N} vor Sonnenaufgang weckt, hat entweder einen sehr guten Grund oder einen sehr guten Helm."],
 ruf:"dass eine Horde bei Tagesanbruch angriff, {N} weckte und das sofort bereute"},
{l:"Orientierungslos",t:"Kam, sah und bog falsch ab",
 weg:"[Sein|Ihr] Ziel war die Küste. Den Irrtum hat [er|sie] erst nach zwei Wintern bemerkt.",
 tat:["{N} findet jeden Weg, nur nie den, der gesucht wird. So wurden immerhin schon zwei Abkürzungen und ein Sumpf entdeckt.","Als Kundschafter ist {N} unschätzbar: Wo [er|sie] hingeht, ist garantiert nicht der Feind, sondern meist gar nichts."],
 ruf:"dass [er|sie] sich einmal auf dem Weg vom Bett zur Tür verlaufen hat"},
{l:"Rabennärrisch",t:"Spricht fließend Krächz",
 weg:"Ein grauer Rabe setzte sich auf [seinen|ihren] Kopf, und [er|sie] nahm das als Einladung. Der Rabe sitzt dort heute noch oft.",
 tat:["{N} führt lange Gespräche mit den Raben auf den Zinnen. Beunruhigend ist nur, dass [er|sie] danach Dinge weiß.","Jeder Rabe auf Barad Crebain hat von {N} einen Namen bekommen. Etwa vierzig davon heißen Krah."],
 ruf:"dass die Raben {N} für einen etwas zu groß geratenen Artgenossen halten"},
{l:"Waffenverliebt",t:"Gibt jeder Klinge einen Namen",
 weg:"Man versprach [ihm|ihr] einen eigenen Haken an der Waffenwand. Inzwischen sind es elf.",
 tat:["{N} trägt so viele Klingen bei sich, dass man [ihn|sie] beim Hinsetzen eher hört als sieht.","Abends wird bei {N} erst das Schwert zugedeckt und dann, wenn noch Decke übrig ist, {N}."],
 ruf:"dass [er|sie] sich beim Schwert entschuldigt, wenn der Gegner zu hässlich war"},
{l:"Misstrauisch",t:"Schläft mit einem offenen Auge",
 weg:"[Er|Sie] traute den Raben nicht über den Weg und blieb, um sie besser im Auge zu behalten.",
 tat:["{N} glaubt niemandem, prüft alles zweimal und verdächtigt seit Längerem den Koch.","Setzt sich {N} an einen Tisch, dann stets mit dem Rücken zur Wand. Der Wand traut [er|sie] allerdings auch nicht so recht."],
 ruf:"dass [er|sie] diesen Text hier dreimal auf versteckte Botschaften geprüft hat"},
{l:"Abenteuerlustig",t:"Schon weg, bevor der Plan steht",
 weg:"Zu Hause war es warm, trocken und friedlich. Lange hielt [er|sie] das nicht aus.",
 tat:["Der Satz „Was soll schon schiefgehen?“ stammt von {N}. Die Antworten füllen inzwischen ein Regal bei den Schriften.","Bei jeder Unternehmung meldet sich {N} freiwillig, oft noch bevor jemand gesagt hat, worum es geht."],
 ruf:"dass [er|sie] im Rabenforst Orte kennt, die es am nächsten Tag nicht mehr gibt"},
{l:"Mürrisch",t:"Lächelte zuletzt vor drei Wintern",
 weg:"„Schlimmer kann es hier auch nicht sein“, brummte [er|sie] und stellte [sein|ihr] Bündel ab.",
 tat:["{N} hat gegen fast alles etwas einzuwenden: das Wetter, das Essen und vor allem die gute Laune der anderen.","Ein Nicken von {N} gilt als überschwängliches Lob. Zwei Nicken hat noch niemand erlebt."],
 ruf:"dass [er|sie] einmal gelacht hat. Drei Zeugen gibt es, doch keiner will darüber reden"},
{l:"Herzensgut",t:"Adoptiert alles, was humpelt",
 weg:"[Er|Sie] hatte unterwegs einen verletzten Raben aufgelesen und wollte ihn nur schnell nach Hause bringen.",
 tat:["{N} teilt das letzte Brot, den letzten Mantel und ungefragt auch den letzten Mantel der anderen.","In der Kammer von {N} wohnen zurzeit ein Igel, zwei Katzen und ein Räuber, der eigentlich nur überfallen wollte."],
 ruf:"dass [er|sie] sich nach dem Kampf bei den Gegnern erkundigt, ob es sehr wehgetan hat"},
{l:"Verflucht",t:"Es ist kompliziert",
 weg:"Eine alte Frau hatte [ihm|ihr] etwas hinterhergerufen, und seither regnet es überall zuerst auf {N}. Auf Barad Crebain fällt das kaum auf.",
 tat:["Auf {N} liegt ein Fluch. Welcher genau, ist umstritten, aber Milch wird in [seiner|ihrer] Nähe verdächtig schnell sauer.","Wenn irgendwo ein Seil reißt, eine Brücke knarrt oder ein Dach nachgibt, steht {N} in der Regel darunter und seufzt nur noch."],
 ruf:"dass der Fluch längst aufgehoben ist und {N} einfach so ist"},
{l:"Geschwätzig",t:"Kam vor drei Jahren zu Wort und behielt es",
 weg:"Den Grund erzählt [er|sie] gern. Man sollte dafür allerdings zwei Abende und etwas Proviant einplanen.",
 tat:["Ein Geheimnis ist bei {N} sicher, nämlich sicher bis zum Abendessen im ganzen Dorf bekannt.","Gefangene verhört {N} besonders erfolgreich: Nach einer Stunde Zuhören gestehen sie alles, nur damit Ruhe ist."],
 ruf:"dass [er|sie] sogar im Schlaf redet und dabei die besseren Geschichten erzählt"}
];
const AUF=["An einem verregneten Abend stand {N} vor dem Tor von Barad Crebain.","Niemand weiß mehr genau, in welchem Winter {N} zu den Grauen Raben stieß.","Eines Tages war {N} einfach da, und keiner der Raben mochte zugeben, [ihn|sie] eingelassen zu haben.","Über die Herkunft von {N} gibt es drei Geschichten, und alle drei hat [er|sie] selbst erzählt. Sicher ist nur, dass [er|sie] eines Nachts am Feuer der Grauen Raben saß.","Die Raben auf den Zinnen krächzten dreimal, als {N} den Burgweg heraufkam."];
const BRU=["Man erzählt sich in Karlshorst,","Am Feuer wird behauptet,","Böse Zungen sagen,","Die Barden schwören,","Hinter vorgehaltener Hand heißt es,"];
const NACH=["Bestätigen will das niemand, bestreiten allerdings auch nicht.","Darauf angesprochen, lächelt {N} nur und wechselt das Thema.","Wahr ist davon höchstens die Hälfte, und zwar die schlimmere.","Die Raben auf den Zinnen wissen es genau, aber sie sagen nichts."];
const ENDE=["Die Raben würden [ihn|sie] trotzdem gegen niemanden eintauschen. Es hat auch noch niemand gefragt.","Doch wenn es darauf ankommt, steht {N} da, wo [er|sie] hingehört: bei den Grauen Raben.","Kurz gesagt: ein ganz normaler Rabe.","Und wer das alles nicht glaubt, darf gern vorbeikommen und es [ihm|ihr] ins Gesicht sagen.","So ist das eben mit den Raben. Man sucht sie sich nicht aus, sie behalten einen einfach."];
function mische(a){a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
function eins(a){return a[Math.floor(Math.random()*a.length)]}
function setze(s,name,w){return s.replace(/\[([^|\]]*)\|([^\]]*)\]/g,(_,m,f)=>w?f:m).replace(/\{N\}/g,()=>name)}
function schmiede(name,w,wahl){
  const [a,b,c,d,e]=mische(wahl),f=s=>setze(s,name,w);
  return {titel:f(eins(wahl).t),absaetze:[f(eins(AUF)+" "+a.weg),f(eins(b.tat)+" "+eins(c.tat)),f(eins(d.tat)),f(eins(BRU)+" "+e.ruf+". "+eins(NACH)),f(eins(ENDE))]};
}
if(typeof document!=="undefined"){
  const $=i=>document.getElementById(i),liste=$("liste"),form=$("schmiede"),out=$("ergebnis"),feld=$("text"),meld=$("meldung");
  E.forEach((x,i)=>{const l=document.createElement("label"),c=document.createElement("input"),s=document.createElement("span");c.type="checkbox";c.value=i;s.textContent=x.l;l.append(c,s);liste.append(l)});
  const kaestchen=[...liste.querySelectorAll("input")];
  const gewaehlt=()=>kaestchen.filter(c=>c.checked);
  function stand(){const n=gewaehlt().length;$("zahl").textContent=n+" von 5 gewählt";kaestchen.forEach(c=>c.disabled=n>=5&&!c.checked)}
  liste.addEventListener("change",()=>{stand();meld.textContent=""});
  $("zufall").addEventListener("click",()=>{const z=new Set(mische(kaestchen).slice(0,5));kaestchen.forEach(c=>c.checked=z.has(c));stand();meld.textContent=""});
  $("leeren").addEventListener("click",()=>{kaestchen.forEach(c=>c.checked=false);stand()});
  function los(){
    const name=$("name").value.trim(),g=gewaehlt();
    if(!name){meld.textContent="Wie heißt dein Rabe? Der Name fehlt noch.";$("name").focus();return}
    if(g.length!==5){const r=5-g.length;meld.textContent=r===1?"Eine Eigenschaft fehlt noch.":"Es fehlen noch "+r+" Eigenschaften.";kaestchen.find(c=>!c.checked).focus();return}
    meld.textContent="";
    const t=schmiede(name,form.elements.form.value==="sie",g.map(c=>E[c.value]));
    $("rname").textContent=name;$("rtitel").textContent=t.titel;
    feld.replaceChildren(...t.absaetze.map(a=>{const p=document.createElement("p");p.textContent=a;return p}));
    out.hidden=false;$("status").textContent="";
  }
  form.addEventListener("submit",e=>{e.preventDefault();los();if(!meld.textContent){out.scrollIntoView({behavior:matchMedia("(prefers-reduced-motion:reduce)").matches?"auto":"smooth"});$("rname").focus({preventScroll:true})}});
  $("neu").addEventListener("click",()=>{los();if(meld.textContent)form.scrollIntoView()});
  const alles=()=>$("rname").textContent+"\n"+$("rtitel").textContent+"\n\n"+feld.innerText.replace(/\n{3,}/g,"\n\n").trim();
  $("kopieren").addEventListener("click",async()=>{
    try{await navigator.clipboard.writeText(alles());$("status").textContent="Kopiert. Jetzt ab damit an Chris!"}
    catch(e){const r=document.createRange();r.selectNodeContents(out.querySelector(".blatt"));const s=getSelection();s.removeAllRanges();s.addRange(r);$("status").textContent="Der Text ist markiert, bitte von Hand kopieren."}
  });
  if(navigator.share){$("teilen").hidden=false;$("teilen").addEventListener("click",()=>navigator.share({title:$("rname").textContent,text:alles()}).catch(()=>{}))}
  stand();
}
if(typeof module!=="undefined")module.exports={E,AUF,BRU,NACH,ENDE,setze,schmiede};
