/* Rabenschmiede: baut aus fünf Eigenschaften einen Vorstellungstext.
   {N} = Name, [er|sie] = männliche und weibliche Form.
   l = Eigenschaft (h:1 = heldenhaft), t = Beinamen, weg = warum zu den Raben,
   tat = was die Figur so treibt, ruf = Nebensatz nach "man erzählt sich,"
   PAAR = Sondersatz, wenn beide Eigenschaften gewählt sind */
const E=[
{l:"Furchtlos",h:1,t:["Kennt das Wort Angst nur vom Hörensagen","Geht voran, wenn andere noch zählen"],
 weg:[
 "Als alle anderen vor dem Rabenforst umkehrten, ging {N} hinein. Allein, bei Nacht und ohne Fackel.",
 "[Er|Sie] suchte Leute, die nicht davonlaufen, und fand auf Barad Crebain gleich eine ganze Burg voll."
],
 tat:[
 "Wo {N} steht, weicht niemand zurück, denn man müsste ja an [ihm|ihr] vorbei.",
 "Einem heranstürmenden Troll blickte {N} so lange in die Augen, bis dieser höflich um Entschuldigung bat.",
 "{N} hat dem Tod schon mehrmals ins Gesicht gesehen. Inzwischen grüßen sich die beiden.",
 "Ist der Feind in der Überzahl, zählt {N} kurz nach und nickt dann zufrieden."
],
 ruf:[
 "dass selbst die Dunkelheit eine Kerze anzündet, wenn [er|sie] den Raum betritt",
 "dass [er|sie] eine Horde Chaos-Kultisten aufhielt, nur mit einem Schwert und sehr schlechter Laune"
]},
{l:"Bärenstark",h:1,t:["Trägt Pferde über schlechte Wege","Zwei Arme wie Eichenäste"],
 weg:[
 "Vor dem Tor lag ein Felsbrocken, den acht Mann nicht bewegen konnten. {N} fragte nur, wohin damit.",
 "Man brauchte jemanden für den Wiederaufbau der Mauern. {N} brachte die Steine gleich mit, unter dem Arm."
],
 tat:[
 "Als am Burgtor die Kette riss, hielt {N} das Fallgitter, bis der letzte Rabe hindurch war.",
 "Einen Rammbock hält {N} für ein handliches Werkzeug.",
 "Wenn {N} jemandem anerkennend auf die Schulter klopft, bekommt der Heiler zu tun.",
 "Verwundete trägt {N} vom Schlachtfeld, immer zwei auf einmal, damit es sich nicht so zieht."
],
 ruf:[
 "dass [er|sie] einmal einen Ochsen aus dem Graben hob und ihn dann fragte, ob er sich wehgetan habe",
 "dass das Badehaus von Unterstrom schief steht, seit [er|sie] sich einmal dagegengelehnt hat"
]},
{l:"Edelmütig",h:1,t:["Kämpft sauber, siegt trotzdem","Ehre zuerst, Frühstück danach"],
 weg:[
 "Ein Dorf in Not hatte um Hilfe gerufen. Zwei kamen: die Grauen Raben und {N}. Danach ging man gemeinsam weiter.",
 "Anderswo hatte man [ihm|ihr] Gold für eine Lüge geboten. [Er|Sie] ließ das Gold liegen und zog in den Norden."
],
 tat:[
 "{N} schlägt niemals einen Gegner, der am Boden liegt. [Er|Sie] hilft ihm auf, reicht ihm sein Schwert und schlägt ihn dann.",
 "Ein Wort von {N} gilt mehr als ein Siegel, und es lässt sich deutlich schwerer brechen.",
 "Den eigenen Anteil an der Beute gibt {N} denen, die nichts haben, und behauptet, es sei ein Versehen gewesen.",
 "Vor jedem Zweikampf verneigt sich {N}. Es soll Gegner geben, die danach vor Rührung verloren haben."
],
 ruf:[
 "dass [er|sie] einen Kampf unterbrochen hat, weil dem Gegner der Schuh aufgegangen war",
 "dass die Witwen von Karlshorst jeden Winter Holz vor der Tür finden und niemand weiß, von wem"
]},
{l:"Treffsicher",h:1,t:["Verfehlt nur mit Absicht","Ein Pfeil, ein Gespräch weniger"],
 weg:[
 "Beim Schützenfest in Karlshorst traf [er|sie] die Scheibe, die Scheibe dahinter und die Aufmerksamkeit der Raben.",
 "Ein Pfeil von {N} brachte einen Raben aus der Not, über zweihundert Schritt und durch zwei Baumkronen."
],
 tat:[
 "Auf hundert Schritt trifft {N} einen Apfel, auf zweihundert den Stiel und auf dreihundert den Wurm.",
 "In der dunkelsten Nacht hört {N} einen Zweig knacken, und der Pfeil ist schon unterwegs, bevor der Zweig am Boden liegt.",
 "{N} braucht pro Feind genau einen Pfeil und holt ihn danach zurück, denn Verschwendung ist keine Tugend.",
 "Wenn {N} den Bogen spannt, halten die Kameraden den Atem an. Der Gegner sollte es auch noch einmal tun."
],
 ruf:[
 "dass [er|sie] einen Pfeil mit einem zweiten gespalten hat und sich über den ersten ärgerte",
 "dass [er|sie] mit einem einzigen Schuss ein Seil durchtrennte und so drei Raben vom Galgen rettete"
]},
{l:"Meisterlich mit der Klinge",h:1,t:["Der Tanz des kalten Stahls","Schneller, als das Auge folgt"],
 weg:[
 "[Er|Sie] forderte den besten Schwertarm der Burg heraus. Der Kampf dauerte bis zum Morgen, die Freundschaft bis heute.",
 "Weit im Osten hatte [er|sie] die Klinge führen gelernt. Bei den Raben lernte [er|sie], wofür."
],
 tat:[
 "Wer {N} kämpfen sieht, vergisst, dass es kein Tanz ist. Der Gegner vergisst es meist nur kurz.",
 "{N} führt das Schwert so ruhig, wie andere ein Buch umblättern, und ebenso selten zweimal auf derselben Seite.",
 "Drei Angreifer zugleich nennt {N} eine Aufwärmübung und bedankt sich hinterher für die Mühe.",
 "Eine Kerze löscht {N} mit einem Hieb, ohne den Docht zu kürzen. In der Halle ist es deshalb oft recht dunkel."
],
 ruf:[
 "dass [er|sie] im Regen fechten kann, ohne nass zu werden",
 "dass ein ganzer Trupp die Waffen streckte, als [er|sie] nur die Hand an den Griff legte"
]},
{l:"Standhaft",h:1,t:["Der Fels, an dem es sich bricht","Bis hierher und nicht weiter"],
 weg:[
 "In einer Schlacht hielt [er|sie] allein eine Brücke, bis die Raben eintrafen. Dann fragte [er|sie], wo sie so lange geblieben seien.",
 "Alles, was [er|sie] besaß, hatte der Krieg genommen. Den Mut nicht, und den brachte [er|sie] mit."
],
 tat:[
 "Wenn die Reihe wankt, stellt sich {N} in die Lücke. Danach wankt nur noch die andere Seite.",
 "Drei Tage ohne Schlaf, zwei Wunden und kein trockenes Hemd: {N} nennt so etwas eine ruhige Wache.",
 "{N} ist schon oft zu Boden gegangen und genau einmal öfter wieder aufgestanden.",
 "Kälte, Hunger und Übermacht haben es bei {N} versucht. Alle drei haben aufgegeben."
],
 ruf:[
 "dass [er|sie] mit einem Pfeil in der Schulter weiterkämpfte und ihn später als Garderobenhaken benutzte",
 "dass die Mauer an der Nordseite nur deshalb noch steht, weil sie sich vor [ihm|ihr] schämen würde"
]},
{l:"Zum Anführen geboren",h:1,t:["Eine Stimme, der man folgt","Erst der Schlachtplan, dann der Nachtisch"],
 weg:[
 "Auf der Straße nach Karlshorst übernahm [er|sie] einen verirrten Haufen und brachte alle heil ans Ziel. Der Haufen waren die Raben.",
 "Man bat [ihn|sie] um Rat und bekam einen Schlachtplan, eine Wachordnung und neuen Mut."
],
 tat:[
 "Wenn alles durcheinanderschreit, sagt {N} einen einzigen Satz, und plötzlich weiß jeder, wo er stehen muss.",
 "{N} führt von vorn. Wer den Befehl nicht versteht, muss nur dem Umhang folgen.",
 "Vor der Schlacht kennt {N} jeden Namen in der Reihe, nach der Schlacht fragt [er|sie] nach jedem einzelnen.",
 "{N} hat für jede Lage einen Plan und für den Fall, dass er scheitert, einen besseren."
],
 ruf:[
 "dass sogar feindliche Krieger schon aus Versehen [seinen|ihren] Befehlen gefolgt sind",
 "dass selbst die Gänse in Pferch in Formation gehen, wenn [er|sie] vorbeikommt"
]},
{l:"Beschützend",h:1,t:["Schild der Schwachen","Wer an die Raben will, muss hier vorbei"],
 weg:[
 "Am Tag, als die Straße überfallen wurde, stellte sich [er|sie] vor die Händler. Die Raben stellten sich daneben.",
 "Für ein paar Flüchtlinge suchte [er|sie] ein sicheres Dach. Als alle versorgt waren, blieb [er|sie] selbst."
],
 tat:[
 "Der Schild von {N} hat mehr Kerben als Holz, und keine einzige davon galt {N}.",
 "Schlafen die anderen, geht {N} noch eine Runde. Und dann noch eine, nur zur Sicherheit.",
 "Wer einem Raben ein Haar krümmen will, muss an {N} vorbei. Eine Warteschlange gibt es nicht mehr.",
 "Kinder aus allen fünf Dörfern wissen: Wenn es brenzlig wird, läuft man zu {N}."
],
 ruf:[
 "dass [er|sie] sich einmal zwischen zwei Heere stellte, weil auf dem Feld noch ein Kitz lag",
 "dass [er|sie] im Schlaf den Arm schützend über den Nebenmann legt, was nicht jeder zu schätzen weiß"
]},
{l:"Weise",h:1,t:["Hat das Ende schon gelesen","Fragt, bevor [er|sie] zuschlägt"],
 weg:[
 "Drei Winter lang las [er|sie] in alten Schriften, dann stand der Entschluss fest: Dieses Wissen braucht jemanden, der es beschützt.",
 "Die Raben stritten seit Tagen über eine Frage. {N} kam zur Tür herein, beantwortete sie und bat um einen Tee."
],
 tat:[
 "{N} hat Kriege verhindert, von denen niemand weiß, dass sie beinahe stattgefunden hätten.",
 "Wo andere das Schwert ziehen, zieht {N} eine Augenbraue hoch. Es wirkt erstaunlich oft.",
 "{N} spricht selten, aber wenn, dann schreibt am besten jemand mit.",
 "Alte Runen, vergessene Lieder und die Launen des Kochs: {N} kann sie alle deuten."
],
 ruf:[
 "dass sogar die Raben auf den Zinnen verstummen, wenn [er|sie] zu erzählen beginnt",
 "dass [er|sie] einen Rätselgeist so lange mit Gegenfragen quälte, bis er freiwillig den Schatz herausgab"
]},
{l:"Legendär",h:1,t:["Steht schon im Lied, bevor es geschrieben ist","Größer als jede Übertreibung"],
 weg:[
 "Die Lieder über {N} waren schon vor [ihm|ihr] da. Man hatte auf der Burg eigentlich jemand Größeren erwartet, aber nur bis zum ersten Kampf.",
 "Drei Reiche boten [ihm|ihr] Titel und Land. {N} wählte ein zugiges Zimmer unter den Raben."
],
 tat:[
 "In Blitzwalde schwören sie, dass der Blitz einst nicht die Eiche treffen wollte, sondern {N}. Er hat sich dann nicht getraut.",
 "Wo {N} gekämpft hat, stellt man später Steine auf. Die Steinmetze kommen kaum noch nach.",
 "Neugeborene in Karlshorst werden nach {N} benannt, mitunter auch Schwerter und einmal ein besonders tapferer Hahn.",
 "Zieht {N} in die Schlacht, stimmen die Barden schon einmal die Laute. Meist lohnt es sich."
],
 ruf:[
 "dass ein Drache einen Umweg über drei Länder fliegt, um [ihm|ihr] nicht zu begegnen",
 "dass man [seinen|ihren] Namen nur dreimal rufen muss, und der Feind sucht sich eine andere Burg"
]},
{l:"Kampferprobt",h:1,t:["Gezählte Schlachten, ungezählte Narben","War schon dabei, als es noch schlimmer war"],
 weg:[
 "Nach der zwanzigsten Schlacht wollte [er|sie] sich zur Ruhe setzen. Barad Crebain klang nach einem ruhigen Ort.",
 "Eine Klinge, ein alter Mantel und ein Blick, der mehr gesehen hatte als mancher Friedhof: Man fragte nicht lange, man rückte zusammen."
],
 tat:[
 "Am Klang der Hörner erkennt {N}, wie viele es sind, wie müde sie sind und wer von ihnen falsch bläst.",
 "Junge Raben fragen {N} vor dem ersten Kampf um Rat. Er lautet stets: „Atmen. Und dann nicht aufhören.“",
 "{N} hat unter vielen Bannern gekämpft, aber nur unter einem würde [er|sie] sterben. Es zeigt einen Raben.",
 "Mit den Narben von {N} könnte man eine Karte aller Schlachtfelder des Nordens zeichnen."
],
 ruf:[
 "dass [er|sie] auf dem Klingenfelde eine Gasse schlug, durch die später ein Fuhrwerk passte",
 "dass [sein|ihr] Schwert mehr Schlachten gesehen hat als die meisten Könige und besser darüber schweigen kann"
]},
{l:"Vom Schicksal erwählt",h:1,t:["[Der|Die], von [dem|der] die Knochen sprachen","Das stand so in der Prophezeiung"],
 weg:[
 "In einer alten Prophezeiung hieß es, zur dunkelsten Stunde werde jemand kommen. {N} kam zur Mittagszeit, aber sonst stimmte alles.",
 "Ein grauer Rabe hatte [ihm|ihr] im Traum den Weg gezeigt, drei Nächte lang, und in der vierten wurde er ungeduldig."
],
 tat:[
 "Als {N} zum ersten Mal die Burg betrat, erhoben sich alle Raben zugleich. Seither fragt niemand mehr, warum [er|sie] hier ist.",
 "{N} trägt ein seltsames Mal am Arm. Die Weisen sehen darin ein uraltes Zeichen, der Koch eine Suppenkelle.",
 "Schwerter, die in Steinen stecken, lassen sich von {N} mühelos herausziehen. Das Zurückstecken übt [er|sie] noch.",
 "Dreimal hätte {N} fallen müssen, und dreimal drehte im letzten Augenblick der Wind."
],
 ruf:[
 "dass über [ihn|sie] eine zweite Prophezeiung existiert, die man [ihm|ihr] lieber noch nicht vorgelesen hat",
 "dass der Graue Rabe selbst [ihm|ihr] eine Feder überlassen hat"
]},
{l:"Geldgeil",t:["[Der|Die] mit dem Ohr für fallende Münzen","Zählt nachts keine Schafe, sondern Münzen"],
 weg:[
 "Nicht aus Überzeugung, wie [er|sie] gern zugibt, sondern weil jemand das Wort „Schatzkammer“ hatte fallen lassen.",
 "Der Sold war mager, aber jemand hatte „vorerst“ gesagt, und darin hörte [er|sie] bereits die Zinsen."
],
 tat:[
 "Eine Münze, die irgendwo in den Rabenlanden zu Boden fällt, hört {N} noch im Tiefschlaf. Kurz darauf ist die Münze weg.",
 "Für ein Kupferstück trägt {N} Wasser, für ein Silberstück trägt [er|sie] Rüstung, und ab einem Goldstück werden auch keine Fragen mehr gestellt.",
 "Freundschaft, sagt {N}, sei unbezahlbar. Danach nennt [er|sie] trotzdem einen Preis.",
 "Beim Plündern der Vorräte denken andere an Brot. {N} denkt an die Truhe, in der das Brot liegt."
],
 ruf:[
 "dass [er|sie] dem Thane der Münzen einmal die eigene Geldkatze verkauft hat. Mit Gewinn",
 "dass [er|sie] für [seine|ihre] letzten Worte Eintritt verlangen will"
]},
{l:"Trinkfest",t:["Ehrengast der Schenke zum grauen Felsen","[Bezwinger|Bezwingerin] des Bäckerslieblings"],
 weg:[
 "Eigentlich wollte [er|sie] nur nach dem Weg zur nächsten Schenke fragen. Am Morgen danach war [er|sie] Mitglied.",
 "In einem Weinkeller war [er|sie] eingeschlafen, und als [er|sie] aufwachte, gehörte der Keller zu Barad Crebain."
],
 tat:[
 "In der Schenke „Zum grauen Felsen“ hat {N} einen eigenen Hocker, einen eigenen Krug und eine sehr lange eigene Rechnung.",
 "Wenn andere unter dem Tisch liegen, bestellt {N} noch eine Runde Leckermaul und erkundigt sich höflich, wann es denn endlich losgeht.",
 "Wasser trinkt {N} nur im Notfall. Der letzte Notfall ist neun Winter her.",
 "Den Bäckersliebling, von dem andere nach zwei Bechern singen, nimmt {N} zum Frühstück, und zwar ohne Gesang."
],
 ruf:[
 "dass der Wirt in Karlshorst nur dank {N} sein Dach neu decken konnte",
 "dass [er|sie] einen Ork unter den Tisch getrunken und ihm dann den Tisch verkauft hat"
]},
{l:"Verfressen",t:["Schrecken aller Vorratskammern","Isst auf, was andere Vorrat nennen"],
 weg:[
 "Der Duft des Eintopfs hatte [ihn|sie] durch den halben Rabenforst gelockt, und der Kessel war noch halb voll.",
 "Gesucht wurden Leute mit großem Hunger auf Abenteuer. Den hinteren Teil des Satzes hat [er|sie] überhört."
],
 tat:[
 "Vor jeder Schlacht stellt {N} dieselbe Frage: ob es vorher noch etwas zu essen gibt. Und nach jeder Schlacht dieselbe noch einmal.",
 "Marschverpflegung für drei Tage reicht bei {N} ungefähr bis zum Burgtor.",
 "Pilze unterscheidet {N} in essbar, sehr essbar und einmalig essbar.",
 "Belagerungen fürchtet {N} nicht wegen der Feinde, sondern wegen der kleinen Portionen."
],
 ruf:[
 "dass in Hasenbrück die Haselnussküchlein versteckt werden, sobald [er|sie] über die Brücke kommt",
 "dass ein Rindvieh aus Pferch bei [seinem|ihrem] Anblick freiwillig in den Stall zurückgekehrt ist"
]},
{l:"Stinkfaul",t:["[Hüter|Hüterin] der weichsten Schlafstatt","Ruht in sich, vor allem vormittags"],
 weg:[
 "Die Raben suchten noch jemanden für die Nachtwache, und {N} hatte „Nacht“ gehört, aber nicht „Wache“.",
 "Der Aufstieg zur Burg hatte [ihn|sie] so erschöpft, dass der Rückweg nie ernsthaft in Betracht kam."
],
 tat:[
 "Arbeit fasziniert {N}. [Er|Sie] kann ihr stundenlang zusehen, am liebsten im Liegen.",
 "Sobald Holz zu hacken ist, plagt {N} eine alte Kriegsverletzung. Sie wechselt je nach Aufgabe die Körperseite.",
 "{N} schläft nicht, {N} schont Kräfte. Für den Ernstfall liegen inzwischen Kräfte für mehrere Jahrzehnte bereit.",
 "Hat {N} eine Aufgabe übernommen, dann ist sie in guten Händen, sobald [er|sie] jemanden mit guten Händen gefunden hat."
],
 ruf:[
 "dass [er|sie] eine ganze Schlacht verschlafen und danach trotzdem den Sieg gefeiert hat",
 "[dass sich in seinem Bart ein Vogel eingenistet hat|dass sich in ihrem Haar ein Vogel eingenistet hat]"
]},
{l:"Großmäulig",t:["Größte Klappe nördlich von Meltron","Held[|in] der eigenen Erzählungen"],
 weg:[
 "[Er|Sie] verkündete, man habe [ihn|sie] sicher schon erwartet. Das hatte niemand, aber es klang sehr überzeugend.",
 "[Er|Sie] stellte sich als [Bezwinger|Bezwingerin] von sieben Trollen vor. Beim Abendessen waren es schon zwölf."
],
 tat:[
 "Den Drachen, den {N} einst erschlagen hat, gab es wirklich. Er war nur etwas kleiner, hatte Federn und legte Eier.",
 "Bescheidenheit, sagt {N}, sei [seine|ihre] größte Stärke. Dicht gefolgt von allen anderen.",
 "Hört man {N} zu, fragt man sich, wozu es überhaupt noch andere Raben gibt. {N} fragt sich das auch.",
 "{N} kündigt jede Heldentat rechtzeitig an. Zur Ausführung kommt es seltener, aber die Ankündigungen sind großartig."
],
 ruf:[
 "dass [er|sie] im Alleingang ein Heer besiegt hat. Die Geschichte stammt allerdings von {N}",
 "dass sogar das Echo im Rabenforst bei [ihm|ihr] nicht zu Wort kommt"
]},
{l:"Feige",t:["[Meister|Meisterin] des geordneten Rückzugs","Lebt noch, und das hat Gründe"],
 weg:[
 "Hinter so vielen bewaffneten Leuten, dachte [er|sie], steht man eigentlich ganz sicher.",
 "Vor irgendetwas lief [er|sie] davon, bog einmal zu oft ab und stand plötzlich mitten unter Kriegern."
],
 tat:[
 "Im Kampf ist {N} stets genau dort, wo man [ihn|sie] am wenigsten vermutet: weit hinten, hinter einem Baum.",
 "{N} nennt es nicht Weglaufen. {N} nennt es Erkundung in die Gegenrichtung.",
 "{N} hat keine Angst vor dem Tod. [Er|Sie] möchte nur möglichst nicht dabei sein.",
 "Beim Ruf zu den Waffen fällt {N} ein, dass dringend jemand die Hühner bewachen muss."
],
 ruf:[
 "dass noch kein Feind je [sein|ihr] Gesicht gesehen hat, sehr wohl aber [seine|ihre] Fersen",
 "dass [er|sie] vor einem Schaf geflohen ist. Es soll allerdings sehr entschlossen geschaut haben"
]},
{l:"Rauflustig",t:["Erste Faust im Getümmel","Klärt das gern vor der Tür"],
 weg:[
 "Am Tor brach [er|sie] einen Streit vom Zaun, gewann ihn knapp und wurde vom Verlierer zum Essen eingeladen.",
 "In Karlshorst war niemand mehr übrig, der sich noch prügeln wollte."
],
 tat:[
 "Meinungsverschiedenheiten klärt {N} gern im Gespräch. Das Gespräch dauert meist einen Satz, dann fliegt ein Hocker.",
 "Wird es irgendwo laut, krempelt {N} schon einmal vorsorglich die Ärmel hoch und fragt erst hinterher, worum es ging.",
 "Ein blaues Auge hält {N} für einen gelungenen Abend, zwei für ein Volksfest.",
 "{N} hat noch nie einen Streit angefangen, sagt {N}. [Er|Sie] war nur auffallend oft als [Erster|Erste] fertig."
],
 ruf:[
 "dass [er|sie] sich einmal mit dem eigenen Schatten geprügelt hat. Es ging unentschieden aus",
 "[dass der Wirt vom grauen Felsen die Hocker seinetwegen festgenagelt hat|dass der Wirt vom grauen Felsen die Hocker ihretwegen festgenagelt hat]"
]},
{l:"Neugierig",t:["Nase in fremden Angelegenheiten","Wollte nur mal kurz gucken"],
 weg:[
 "Jemand hatte gesagt, hinter dem Wald gebe es nichts zu sehen. Mehr brauchte es bei {N} nicht.",
 "[Er|Sie] wollte bloß wissen, was hinter dem Burgtor ist. Dann hinter der nächsten Tür. Und dann war Winter."
],
 tat:[
 "Steht an einer Tür „Nicht öffnen“, dann hat {N} sie bereits geöffnet und fragt nun, wo die nächste ist.",
 "{N} liest fremde Briefe nur, um sicherzugehen, dass sie auch wirklich für jemand anderen bestimmt sind.",
 "Knöpfe, Hebel und seltsame Runen sind für {N} keine Warnung, sondern eine Einladung.",
 "{N} stellt am Tag etwa zweihundert Fragen. Auf die Antworten wartet [er|sie] nur bei den spannenden."
],
 ruf:[
 "dass [er|sie] an den alten Steinen bei Hasenbrück gewesen ist. Seither will niemand mehr wissen, ob es Kopfschmerzen waren oder Durchfall",
 "dass [er|sie] einer Hexe in den Kessel geschaut und ihr dann Verbesserungen vorgeschlagen hat"
]},
{l:"Diebisch",t:["[Finder|Finderin] noch nicht verlorener Dinge","Lange Finger, kurzes Gedächtnis"],
 weg:[
 "Drei Burgtore weiter südlich hatte man [ihm|ihr] recht deutlich gemacht, dass ein Ortswechsel gesund wäre.",
 "Eigentlich galt der Besuch nur dem Silberbesteck. Dann bot man [ihm|ihr] höflich einen Platz am Tisch an, und es wurde kompliziert."
],
 tat:[
 "{N} hat noch nie etwas gestohlen. [Er|Sie] findet nur auffallend oft Dinge, bevor sie jemand verloren hat.",
 "Wer {N} die Hand schüttelt, zählt danach besser die Ringe. Und dann die Finger.",
 "Fehlt auf der Burg ein Löffel, fragt man {N}. Fehlen zwei, fragt man {N} mit Nachdruck.",
 "{N} besitzt nichts, was nicht schon einmal jemand anderem gehört hätte, einschließlich der Unterwäsche."
],
 ruf:[
 "dass selbst die Raben auf den Zinnen ihr Glitzerzeug verstecken, wenn [er|sie] vorbeigeht",
 "dass [er|sie] einem Taschendieb die Taschen gestohlen hat"
]},
{l:"Eitel",t:["[Schönster Rabe|Schönste Räbin] weit und breit, nach eigener Aussage","Nie ohne Spiegel im Gepäck"],
 weg:[
 "Grau, stellte [er|sie] fest, schmeichelt [seinem|ihrem] Teint ganz außerordentlich.",
 "Man hatte [ihm|ihr] ein Porträt versprochen. Den Rest hat [er|sie] gar nicht mehr gehört."
],
 tat:[
 "Vor dem Kampf poliert {N} den Schild. Nicht gegen die Hiebe, sondern weil man sich darin so gut sehen kann.",
 "Eine Narbe käme {N} durchaus gelegen, solange sie gut sitzt und zur Gewandung passt.",
 "Bevor {N} in die Schlacht zieht, muss die Frisur sitzen. Zwei Schlachten waren deshalb schon vorbei.",
 "{N} fragt gern, wie der Umhang aussieht. Es gibt genau eine richtige Antwort und dreißig sehr lange Abende."
],
 ruf:[
 "dass [er|sie] einen Angriff abbrechen ließ, weil das Licht ungünstig stand",
 "dass [er|sie] einem Gegner gedankt hat, weil dessen Klinge so schön spiegelte"
]},
{l:"Abergläubisch",t:["[Träger|Trägerin] von siebzehn Glücksbringern","Klopft auf Holz, notfalls auf fremde Köpfe"],
 weg:[
 "Ein Rabe hatte [ihm|ihr] auf die Schulter gemacht. Wenn das kein Zeichen war!",
 "Die Knochen hatten nach Norden gezeigt. Dass es Hühnerknochen vom Abendessen waren, spielte keine Rolle."
],
 tat:[
 "{N} betritt keinen Raum mit dem falschen Fuß zuerst. Leider weiß [er|sie] nie genau, welcher der falsche ist.",
 "Gegen den bösen Blick trägt {N} Knoblauch, gegen Geister Salz und gegen Erkältung beides. Man riecht [ihn|sie] rechtzeitig.",
 "Pfeift jemand nach Einbruch der Dunkelheit, muss {N} dreimal um die Burg laufen. Die anderen pfeifen inzwischen recht oft.",
 "Für {N} ist alles ein Omen: der Nebel, der Rabe, der Rabe im Nebel und die Suppe."
],
 ruf:[
 "dass [er|sie] vor jeder Reise die Raben zählt und bei ungerader Zahl zu Hause bleibt",
 "dass [er|sie] einen Glücksbringer gegen das Verlieren von Glücksbringern trägt"
]},
{l:"Stur",t:["Härtester Schädel seit Blitzwalde","Umwege sind für andere"],
 weg:[
 "Man sagte [ihm|ihr] dreimal, es sei kein Platz mehr frei. Beim vierten Mal war [er|sie] schon eingezogen.",
 "Der Wald wollte [ihn|sie] vergessen lassen, wohin [er|sie] ging. {N} ging trotzdem weiter, aus Prinzip."
],
 tat:[
 "Mit {N} zu streiten ist wie mit der Eiche von Blitzwalde zu reden, nur dass die Eiche gelegentlich nachgibt.",
 "Wenn {N} sagt, es gehe hier entlang, dann geht es hier entlang. Notfalls durch die Wand.",
 "{N} hat noch nie einen Irrtum zugegeben. Einmal hat [er|sie] sich beinahe geirrt, aber das stellte sich als Irrtum heraus.",
 "Einen Karren im Schlamm schiebt {N} so lange an, bis entweder der Karren nachgibt oder der Schlamm."
],
 ruf:[
 "dass [er|sie] einmal zwei Tage vor einem Ochsen stand, bis der Ochse auswich",
 "dass [er|sie] einmal bei Regen draußen blieb, weil [er|sie] gesagt hatte, es regne gleich nicht mehr"
]},
{l:"Tollpatschig",t:["Bekannt aus zahlreichen Missgeschicken","Fällt auf, meist der Länge nach"],
 weg:[
 "Genau genommen kam [er|sie] nicht an, sondern fiel durchs Dach, und die Reparatur wird bis heute abgearbeitet.",
 "Beim Anklopfen löste sich das Tor aus den Angeln. So hatte man wenigstens gleich ein Gesprächsthema."
],
 tat:[
 "Schleichen kann {N} hervorragend, bis auf das Scheppern, das Fluchen und den Sturz am Ende.",
 "{N} hat schon mehr Krüge zerbrochen als Schilde und mehr eigene Zehen getroffen als Feinde.",
 "Gibt man {N} etwas Zerbrechliches, dann hat man danach zwei davon, nur kleiner.",
 "{N} stolpert über Wurzeln, Schwellen und Schatten, und das mit einer Würde, die man bewundern muss."
],
 ruf:[
 "dass die Gegner [ihm|ihr] freiwillig Platz machen, weil niemand weiß, wohin der nächste Hieb geht. {N} weiß es auch nicht",
 "dass [er|sie] eine Falle entschärft hat, indem [er|sie] hineinfiel"
]},
{l:"Liebestoll",t:["Gebrochene Herzen in allen fünf Dörfern","Seufzt lauter als der Nordwind"],
 weg:[
 "Auf der Burgmauer stand jemand mit sehr schönen Augen. Wer es war, hat [er|sie] nie herausgefunden, aber die Suche dauert an.",
 "Nach dem siebten gebrochenen Herzen in Karlshorst war ein Ortswechsel ratsam. Es war übrigens jedes Mal [seines|ihres]."
],
 tat:[
 "{N} verliebt sich ungefähr so oft, wie andere ihre Socken wechseln, und manchmal deutlich öfter.",
 "An die Müllerstochter von Unterstrom hat {N} vierzehn Gedichte geschrieben. Die Müllerin hat gar keine Tochter.",
 "Ein freundlicher Blick genügt, und {N} sucht bereits Namen für die gemeinsame Ziege aus.",
 "{N} schreibt vor jedem Kampf einen Abschiedsbrief an die große Liebe. Der Name wird erst kurz vorher eingesetzt."
],
 ruf:[
 "dass die Nixen von Unterstrom untertauchen, sobald [er|sie] am Ufer zu singen beginnt",
 "dass die Barden [ihm|ihr] Mengenrabatt auf Liebeslieder geben"
]},
{l:"Geheimnistuerisch",t:["Weiß mehr, als [er|sie] sagt. Oder tut so","Name der Redaktion unbekannt"],
 weg:[
 "Über die Gründe schweigt [er|sie], allerdings so auffällig, dass inzwischen alle danach fragen.",
 "[Er|Sie] kam in einer Neumondnacht, durch die Hintertür und mit falschem Bart, obwohl die Vordertür offen stand."
],
 tat:[
 "Fragt man {N} nach der Uhrzeit, blickt [er|sie] sich erst um, senkt die Stimme und sagt dann: „Das hängt davon ab, wer es wissen will.“",
 "{N} trägt stets einen versiegelten Brief bei sich. Darin steht vermutlich eine Einkaufsliste.",
 "{N} verschwindet manchmal für Tage und kehrt mit ernster Miene zurück. Einmal hatte [er|sie] dabei ein Brot unter dem Arm.",
 "Notizen verfasst {N} nur in Geheimschrift. Leider hat [er|sie] den Schlüssel dazu in Geheimschrift notiert."
],
 ruf:[
 "dass {N} gar nicht {N} heißt. Das Gerücht hat [er|sie] selbst gestreut",
 "dass [er|sie] für drei Seiten zugleich spioniert und selbst nicht mehr weiß, welche davon die eigene ist"
]},
{l:"Rachsüchtig",t:["[Führer|Führerin] einer sehr langen Liste","Vergeben? Vergessen? Verlesen!"],
 weg:[
 "Irgendwo da draußen läuft jemand herum, der [ihm|ihr] noch ein Paar Stiefel schuldet, und allein sucht es sich so schlecht.",
 "Man versprach [ihm|ihr] „Blut für Blut“. Das klang nach Leuten, mit denen man arbeiten kann."
],
 tat:[
 "{N} vergisst nichts und verzeiht noch weniger. Die Liste ist inzwischen in drei Bänden erschienen.",
 "Wer {N} das letzte Stück Braten wegnimmt, sollte in den nächsten zwanzig Jahren vorsichtig schlafen.",
 "{N} führt Buch über jede Kränkung, mit Datum, Uhrzeit und einer kleinen Skizze.",
 "Rache, sagt {N}, serviert man kalt. Deshalb steht in [seiner|ihrer] Kammer auch immer das Fenster offen."
],
 ruf:[
 "dass [er|sie] sogar der Treppenstufe Rache geschworen hat, über die [er|sie] im Winter gestolpert ist",
 "dass [er|sie] einer Mücke bis nach Unterstrom gefolgt ist"
]},
{l:"Treu",t:["[Der|Die] Letzte, [der|die] geht","Steht noch, wo man [ihn|sie] hingestellt hat"],
 weg:[
 "Eine warme Mahlzeit und ein freundliches Wort genügten, seither würde [er|sie] für jeden Raben durchs Feuer gehen.",
 "Jemand hatte gesagt: „Bleib mal kurz hier.“ Das ist nun einige Jahre her."
],
 tat:[
 "Wer {N} an der Seite hat, braucht keinen Schild. Einen nassen Lappen für die Wunden danach allerdings schon.",
 "Ruft ein Rabe um Hilfe, ist {N} schon unterwegs, meist ohne Stiefel und manchmal ohne Hose, aber unterwegs.",
 "{N} würde das letzte Hemd geben und hat es auch schon getan. Zweimal, am selben Tag, im Winter.",
 "Versprochen ist bei {N} versprochen, selbst wenn sich außer [ihm|ihr] niemand mehr an das Versprechen erinnert."
],
 ruf:[
 "dass [er|sie] einmal drei Nächte im Regen Wache hielt, weil niemand gesagt hatte, dass alle längst zu Hause waren",
 "dass man [ihn|sie] in tiefster Nacht wecken kann und [er|sie] nicht fragt, warum, sondern nur, wohin"
]},
{l:"Besserwisserisch",t:["[Berater|Beraterin] ohne Auftrag","Hat es gleich gesagt"],
 weg:[
 "[Er|Sie] hatte gehört, wie die Raben ihre Angelegenheiten regeln, und kam, um es ihnen richtig zu erklären.",
 "Auf dem Schild am Burgtor stand ein Schreibfehler. Seit dem Hinweis darauf ist [er|sie] nicht mehr gegangen."
],
 tat:[
 "„Eigentlich“ ist das Lieblingswort von {N}. Eigentlich hält man das Schwert anders, eigentlich brennt Holz so besser, und eigentlich hat niemand gefragt.",
 "{N} hat die Satzung der Grauen Raben vollständig gelesen und zitiert daraus, auch beim Essen und auch nachts.",
 "Mitten im Gefecht erklärt {N} dem Gegner, was er falsch macht. Einige haben sich schon bedankt.",
 "{N} weiß, welcher Pilz giftig ist, welcher Mond günstig steht und warum du die Suppe falsch umrührst."
],
 ruf:[
 "dass [er|sie] einem Schmied das Schmieden erklärt hat. Die Beule sieht man noch",
 "dass [er|sie] der Jarla die Satzung vorgelesen hat, mit Anmerkungen"
]},
{l:"Magisch unbegabt",t:["[Meister|Meisterin] der verpuffenden Zauber","Es sollte eigentlich leuchten"],
 weg:[
 "In der Zauberschule hatte man sich in aller Freundschaft getrennt, gleich nach dem Brand.",
 "Laut [seiner|ihrer] Kristallkugel lag der Weg im Süden. Zum Glück hatte [er|sie] die Kugel verkehrt herum gehalten."
],
 tat:[
 "{N} beherrscht genau einen Zauber. Was er bewirkt, ist jedes Mal eine Überraschung, meist für die Umstehenden.",
 "Beim letzten Ritual sollte {N} nur die Kerze halten. Die Augenbrauen wachsen langsam wieder nach.",
 "Wenn {N} den Zauberstab hebt, heben alle anderen die Schilde.",
 "Einen Lichtzauber hat {N} jahrelang geübt. Heute gelingt er fast immer, nur eben als Rauch."
],
 ruf:[
 "dass [er|sie] eine Kröte in einen Prinzen verwandeln wollte und die Kröte seitdem beleidigt ist",
 "dass die Magier [ihn|sie] zu jedem Ritual einladen, und zwar an einen anderen Ort"
]},
{l:"Giftmischerisch",t:["Kostet nie von der eigenen Suppe","Bitte nicht umrühren"],
 weg:[
 "Im Rabenforst wachsen Kräuter, die anderswo verboten sind, und [er|sie] hatte ohnehin schon den Korb dabei.",
 "Bei der letzten Anstellung hatte die Suppe geschmeckt, nur eben nicht allen gleich lange."
],
 tat:[
 "Der Tee von {N} hilft gegen alles. Vor allem dagegen, noch einmal um Tee zu bitten.",
 "{N} schwört, dass der Unterschied zwischen Heiltrank und Gift nur ein Löffelchen ist. Leider verlegt [er|sie] ständig den Löffel.",
 "In [seinem|ihrem] Beutel trägt {N} dreißig Fläschchen. Beschriftet sind zwei, und auf beiden steht „Vorsicht“.",
 "Husten kuriert {N} binnen einer Stunde. Danach hat man andere Sorgen."
],
 ruf:[
 "dass am Tisch erst gegessen wird, wenn {N} zuerst gekostet hat",
 "dass Ratten einen Bogen um [seine|ihre] Kammer machen und die Köche auch"
]},
{l:"Musikalisch (angeblich)",t:["Barde wider jeden Rat","Trifft jeden Ton, nur nicht den richtigen"],
 weg:[
 "Aus Karlshorst hatte man [ihn|sie] mitsamt [seiner|ihrer] Laute hinausbegleitet, und die Burg hat dickere Mauern.",
 "In der Schenke hatte man für ein Lied bezahlt. Es stellte sich heraus, dass das Geld fürs Aufhören gedacht war."
],
 tat:[
 "Wenn {N} abends am Feuer singt, fliegen die Raben auf. Manche halten es für Ergriffenheit.",
 "{N} kennt neun Strophen jeder Ballade, davon stimmen zwei. Gesungen werden alle neun.",
 "Die Laute von {N} hat fünf Saiten und mindestens sieben Meinungen darüber, was gerade gespielt wird.",
 "{N} dichtet über jede Schlacht ein Lied. Die Besiegten finden, sie hätten schon genug gelitten."
],
 ruf:[
 "dass [sein|ihr] Gesang einmal eine ganze Belagerung beendet hat. Beide Seiten hatten darum gebeten",
 "dass die Wölfe im Rabenforst [ihm|ihr] antworten, und zwar in der richtigen Tonart"
]},
{l:"Wasserscheu",t:["Gegen den Wind [ein Freund|eine Freundin]","Trägt den Dreck mit Haltung"],
 weg:[
 "In Unterstrom hatte man [ihm|ihr] ein Bad angeboten. Auf der Flucht davor lief [er|sie] geradewegs den Raben in die Arme.",
 "Auf Barad Crebain, hieß es, sei das Wasser knapp. Das gab den Ausschlag."
],
 tat:[
 "Das Badehaus von Unterstrom kennt {N} nur vom Hörensagen. Das Badehaus kennt {N} vom Riechen.",
 "Beim Anschleichen achtet {N} streng auf die Windrichtung. Die Kameraden inzwischen auch.",
 "Unter der obersten Schicht soll {N} blond sein. Beweisen lässt es sich nicht.",
 "Bei Regen bleibt {N} im Haus, bei Tau auf dem Weg und bei Seife im Nachbardorf."
],
 ruf:[
 "dass man [ihn|sie] in Pferch für einen Einheimischen hielt, der Nase nach",
 "dass die Zuberfrau von Unterstrom ein Kopfgeld auf [ihn|sie] ausgesetzt hat"
]},
{l:"Morgenmuffelig",t:["Vor Mittag nicht ansprechen","Der frühe Vogel kann [ihn|sie] mal"],
 weg:[
 "Die Raben waren die Ersten, die [ihn|sie] einfach ausschlafen ließen. Das vergisst man nicht.",
 "Eigentlich wollte [er|sie] morgens weiterziehen. Seither ist noch kein passender Morgen gekommen."
],
 tat:[
 "Vor dem ersten heißen Becher spricht {N} nicht, sondern knurrt. Erfahrene Raben verstehen drei der sieben Knurrlaute.",
 "Wer {N} vor Sonnenaufgang weckt, hat entweder einen sehr guten Grund oder einen sehr guten Helm.",
 "Einen Sonnenaufgang hat {N} erst einmal gesehen, und zwar vom falschen Ende her.",
 "Vormittags hält man {N} für einen Fluch, mittags für ein Gerücht und abends für beste Gesellschaft."
],
 ruf:[
 "dass eine Horde bei Tagesanbruch angriff, {N} weckte und das sofort bereute",
 "dass der Hahn von Karlshorst seit einem Besuch von {N} erst nach dem Mittag kräht"
]},
{l:"Orientierungslos",t:["Kam, sah und bog falsch ab","Der Weg ist das Ziel, notgedrungen"],
 weg:[
 "[Sein|Ihr] Ziel war die Küste. Den Irrtum hat [er|sie] erst nach zwei Wintern bemerkt.",
 "Der Zauber im Rabenforst lässt Fremde den Weg vergessen. Bei {N} gab es da nichts zu vergessen."
],
 tat:[
 "{N} findet jeden Weg, nur nie den, der gesucht wird. So wurden immerhin schon zwei Abkürzungen und ein Sumpf entdeckt.",
 "Als Kundschafter ist {N} unschätzbar: Wo [er|sie] hingeht, ist garantiert nicht der Feind, sondern meist gar nichts.",
 "Drückt man {N} eine Karte in die Hand, sollte man dazusagen, wo oben ist.",
 "{N} hat schon in fremden Lagern übernachtet, dort gefrühstückt und sich erst beim Abschied gewundert."
],
 ruf:[
 "dass [er|sie] sich einmal auf dem Weg vom Bett zur Tür verlaufen hat",
 "dass [er|sie] einmal eine feindliche Festung eingenommen hat, weil [er|sie] sie für das Badehaus hielt"
]},
{l:"Rabennärrisch",t:["Spricht fließend Krächz","Mehr Feder als Verstand"],
 weg:[
 "Ein grauer Rabe setzte sich auf [seinen|ihren] Kopf, und [er|sie] nahm das als Einladung. Der Rabe sitzt dort heute noch oft.",
 "Die Raben auf den Zinnen hatten [ihn|sie] gerufen. Alle anderen hörten nur Krächzen."
],
 tat:[
 "{N} führt lange Gespräche mit den Raben auf den Zinnen. Beunruhigend ist nur, dass [er|sie] danach Dinge weiß.",
 "Jeder Rabe auf Barad Crebain hat von {N} einen Namen bekommen. Etwa vierzig davon heißen Krah.",
 "In den Taschen von {N} finden sich stets Nüsse, Brotkrumen und mindestens ein sehr zufriedener Rabe.",
 "{N} sammelt jede graue Feder auf. Beim Hinsetzen raschelt es inzwischen."
],
 ruf:[
 "dass die Raben {N} für einen etwas zu groß geratenen Artgenossen halten",
 "dass [er|sie] im Schlaf mit den Armen flattert"
]},
{l:"Waffenverliebt",t:["Gibt jeder Klinge einen Namen","[Verlobt mit einer Streitaxt|Verlobt mit einem Langschwert]"],
 weg:[
 "Man versprach [ihm|ihr] einen eigenen Haken an der Waffenwand. Inzwischen sind es elf.",
 "Im Hof lag ein herrenloses Schwert und sah einsam aus. Seitdem sind die beiden unzertrennlich."
],
 tat:[
 "{N} trägt so viele Klingen bei sich, dass man [ihn|sie] beim Hinsetzen eher hört als sieht.",
 "Abends wird bei {N} erst das Schwert zugedeckt und dann, wenn noch Decke übrig ist, {N}.",
 "Fragt man {N} nach der Familie, bekommt man die Klingen vorgestellt, der Größe nach.",
 "{N} schleift das Schwert so oft, dass es beim Einzug noch zwei Hände breiter war."
],
 ruf:[
 "dass [er|sie] sich beim Schwert entschuldigt, wenn der Gegner zu hässlich war",
 "dass [er|sie] beim Essen nach einem kleineren Dolch verlangt, für den Nachtisch"
]},
{l:"Misstrauisch",t:["Schläft mit einem offenen Auge","Das habt ihr doch abgesprochen"],
 weg:[
 "[Er|Sie] traute den Raben nicht über den Weg und blieb, um sie besser im Auge zu behalten.",
 "Es war zu ruhig auf der Burg. Der Sache wollte [er|sie] auf den Grund gehen, und das dauert noch an."
],
 tat:[
 "{N} glaubt niemandem, prüft alles zweimal und verdächtigt seit Längerem den Koch.",
 "Setzt sich {N} an einen Tisch, dann stets mit dem Rücken zur Wand. Der Wand traut [er|sie] allerdings auch nicht so recht.",
 "Geschenke öffnet {N} mit einem langen Stock und aus sicherer Entfernung.",
 "Wenn zwei Raben tuscheln, schreibt {N} mit. Wenn sie schweigen, schreibt [er|sie] doppelt so viel."
],
 ruf:[
 "dass [er|sie] diesen Text hier dreimal auf versteckte Botschaften geprüft hat",
 "dass [er|sie] im Kreis geht, um zu sehen, wer [ihm|ihr] folgt. Bisher war es immer {N}"
]},
{l:"Abenteuerlustig",t:["Schon weg, bevor der Plan steht","Rucksack gepackt, Verstand vergessen"],
 weg:[
 "Zu Hause war es warm, trocken und friedlich. Lange hielt [er|sie] das nicht aus.",
 "Auf der Karte stand an dieser Stelle „Besser nicht“. Da stand der Entschluss fest."
],
 tat:[
 "Der Satz „Was soll schon schiefgehen?“ stammt von {N}. Die Antworten füllen inzwischen ein Regal bei den Schriften.",
 "Bei jeder Unternehmung meldet sich {N} freiwillig, oft noch bevor jemand gesagt hat, worum es geht.",
 "Gefährlich, verflucht oder streng verboten: Bei jedem dieser Worte leuchten die Augen von {N} etwas heller.",
 "{N} hat mehr Narben als Pläne und zu jeder Narbe eine Geschichte, die mit „Haltet mal kurz“ beginnt."
],
 ruf:[
 "dass [er|sie] im Rabenforst Orte kennt, die es am nächsten Tag nicht mehr gibt",
 "dass [er|sie] schon einmal zu einem Drachen in die Höhle gestiegen ist, weil es draußen langweilig war"
]},
{l:"Mürrisch",t:["Lächelte zuletzt vor drei Wintern","Hat sich das anders vorgestellt"],
 weg:[
 "„Schlimmer kann es hier auch nicht sein“, brummte [er|sie] und stellte [sein|ihr] Bündel ab.",
 "Überall sonst waren die Leute [ihm|ihr] zu fröhlich gewesen."
],
 tat:[
 "{N} hat gegen fast alles etwas einzuwenden: das Wetter, das Essen und vor allem die gute Laune der anderen.",
 "Ein Nicken von {N} gilt als überschwängliches Lob. Zwei Nicken hat noch niemand erlebt.",
 "„Hm“ bedeutet bei {N} ja, „Hm“ bedeutet auch nein, und „Hm!“ bedeutet, dass man jetzt besser geht.",
 "Bei Sonnenschein klagt {N} über die Hitze, bei Schnee über die Kälte und bei Festen über beides."
],
 ruf:[
 "dass [er|sie] einmal gelacht hat. Drei Zeugen gibt es, doch keiner will darüber reden",
 "dass Milch schneller zu Käse wird, wenn [er|sie] sie ansieht"
]},
{l:"Herzensgut",t:["Adoptiert alles, was humpelt","Gibt zurück, was andere verlieren"],
 weg:[
 "[Er|Sie] hatte unterwegs einen verletzten Raben aufgelesen und wollte ihn nur schnell nach Hause bringen.",
 "Am Wegrand saß ein weinendes Kind aus Hasenbrück. Als es wieder lachte, hatte [er|sie] schon das halbe Dorf ins Herz geschlossen."
],
 tat:[
 "{N} teilt das letzte Brot, den letzten Mantel und ungefragt auch den letzten Mantel der anderen.",
 "In der Kammer von {N} wohnen zurzeit ein Igel, zwei Katzen und ein Räuber, der eigentlich nur überfallen wollte.",
 "{N} entschuldigt sich bei Türen, an denen [er|sie] sich stößt, und fragt sie danach, ob alles in Ordnung ist.",
 "Gefangene bekommen bei {N} eine zweite Decke, eine dritte Portion und am Ende meist einen Freund fürs Leben."
],
 ruf:[
 "dass [er|sie] sich nach dem Kampf bei den Gegnern erkundigt, ob es sehr wehgetan hat",
 "dass [er|sie] einen Räuber so lange bemuttert hat, bis er freiwillig Bäcker wurde"
]},
{l:"Verflucht",t:["Es ist kompliziert","Bitte zwei Schritte Abstand"],
 weg:[
 "Eine alte Frau hatte [ihm|ihr] etwas hinterhergerufen, und seither regnet es überall zuerst auf {N}. Auf Barad Crebain fällt das kaum auf.",
 "Kein Dorf wollte [ihn|sie] länger als einen Tag behalten, denn danach fehlte meist ein Dach. Barad Crebain hatte ohnehin keines mehr."
],
 tat:[
 "Auf {N} liegt ein Fluch. Welcher genau, ist umstritten, aber Milch wird in [seiner|ihrer] Nähe verdächtig schnell sauer.",
 "Wenn irgendwo ein Seil reißt, eine Brücke knarrt oder ein Dach nachgibt, steht {N} in der Regel darunter und seufzt nur noch.",
 "Vier Kundige haben den Fluch von {N} untersucht. Drei sind ratlos, einer ist seitdem ein Huhn.",
 "{N} hat sich mit dem Fluch arrangiert. Sie frühstücken getrennt."
],
 ruf:[
 "dass der Fluch längst aufgehoben ist und {N} einfach so ist",
 "dass der Blitz von Blitzwalde [ihn|sie] beim Vornamen kennt"
]},
{l:"Geschwätzig",t:["Kam vor drei Jahren zu Wort und behielt es","Holt nur kurz Luft"],
 weg:[
 "Den Grund erzählt [er|sie] gern. Man sollte dafür allerdings zwei Abende und etwas Proviant einplanen.",
 "Beim Vorstellen redete [er|sie] so lange, bis es dunkel war und man [ihn|sie] schlecht wieder fortschicken konnte."
],
 tat:[
 "Ein Geheimnis ist bei {N} sicher, nämlich sicher bis zum Abendessen im ganzen Dorf bekannt.",
 "Gefangene verhört {N} besonders erfolgreich: Nach einer Stunde Zuhören gestehen sie alles, nur damit Ruhe ist.",
 "Eine kurze Geschichte von {N} beginnt stets bei den Großeltern, und zwar bei deren Kindheit.",
 "{N} kann schweigen wie ein Grab. Es hat nur noch niemand den richtigen Friedhof gefunden."
],
 ruf:[
 "dass [er|sie] sogar im Schlaf redet und dabei die besseren Geschichten erzählt",
 "dass [er|sie] einen Hinterhalt verraten hat, weil [er|sie] die Feinde kurz grüßen wollte"
]}
];
const PAAR=[
 ["Geldgeil","Diebisch","Die Abrechnung nach einem gemeinsamen Raubzug übernimmt stets {N}. Seltsamerweise schulden danach alle anderen [ihm|ihr] Geld."],
 ["Trinkfest","Musikalisch (angeblich)","Je später der Abend, desto lauter singt {N}, und je mehr die anderen getrunken haben, desto besser wird es."],
 ["Trinkfest","Kampferprobt","Die schwerste Schlacht, sagt {N}, war die am Tresen von Karlshorst. Davon stammen auch die meisten Narben."],
 ["Verfressen","Diebisch","Das Verschwinden von elf Würsten in einer einzigen Nacht gilt offiziell als ungeklärt. Alle sehen dabei {N} an."],
 ["Verfressen","Giftmischerisch","{N} kocht gern, und {N} isst gern. Nur niemals dasselbe Gericht."],
 ["Stinkfaul","Morgenmuffelig","Zwischen Mittag und Abendessen soll {N} schon einmal wach angetroffen worden sein."],
 ["Stinkfaul","Bärenstark","{N} könnte die halbe Burg allein wieder aufbauen. Der Konjunktiv ist dabei entscheidend."],
 ["Feige","Großmäulig","Auf der Flucht ruft {N} den Feinden über die Schulter zu, sie hätten gerade noch einmal Glück gehabt."],
 ["Feige","Furchtlos","{N} fürchtet weder Tod noch Teufel, nur Spinnen, Gänse und laute Geräusche."],
 ["Feige","Legendär","Die Legende von {N} ist deshalb so makellos, weil es nie Augenzeugen gab, auch nicht {N}."],
 ["Neugierig","Verflucht","Woher der Fluch stammt? Auf der Truhe stand „Nicht öffnen“, und {N} konnte lesen."],
 ["Eitel","Wasserscheu","{N} hält Wasser für schlecht für den Teint und löst das Problem mit sehr viel Duftöl. Es sind nun zwei Probleme."],
 ["Stur","Orientierungslos","Dass {N} in die falsche Richtung läuft, wäre halb so wild, würde [er|sie] sich nicht weigern umzukehren."],
 ["Tollpatschig","Waffenverliebt","Die Sammlung scharfer Klingen und das Talent zum Stolpern haben bei {N} schon zu sehr kurzen Vorführungen geführt."],
 ["Tollpatschig","Meisterlich mit der Klinge","Mit dem Schwert in der Hand ist {N} die Anmut selbst. Beim Einstecken braucht [er|sie] Hilfe."],
 ["Liebestoll","Rachsüchtig","Wer {N} das Herz bricht, bekommt erst ein Gedicht und dann einen Eintrag in der Liste."],
 ["Geheimnistuerisch","Geschwätzig","{N} hütet das größte Geheimnis der Rabenlande und erzählt jedem davon, der es nicht wissen will."],
 ["Besserwisserisch","Weise","{N} hat immer recht. Das wäre leichter zu ertragen, wenn [er|sie] es nicht jedes Mal erwähnen würde."],
 ["Magisch unbegabt","Vom Schicksal erwählt","Dass die Prophezeiung ausgerechnet {N} meinte, hält die gesamte Zunft der Magier bis heute für einen Schreibfehler."],
 ["Mürrisch","Herzensgut","{N} schimpft laut über jeden Bittsteller, während [er|sie] ihm bereits eine Decke um die Schultern legt."],
 ["Rauflustig","Edelmütig","{N} prügelt sich nur aus guten Gründen, findet allerdings überall welche."],
 ["Geldgeil","Edelmütig","{N} rettet Witwen und Waisen selbstverständlich umsonst. Nur die Quittung kostet extra."],
 ["Misstrauisch","Treu","{N} traut keinem Menschen auf der Welt, aber für die Raben, denen [er|sie] nicht traut, würde [er|sie] sterben."],
 ["Orientierungslos","Zum Anführen geboren","Alle folgen {N} ohne Zögern. Wohin, wird meist erst unterwegs klar."],
 ["Furchtlos","Abenteuerlustig","Einen Selbsterhaltungstrieb hat {N} auch, er kommt nur immer erst am nächsten Tag an."],
 ["Beschützend","Bärenstark","{N} ist gewissermaßen die zweite Burgmauer, nur dass diese hier zurückschlägt."],
 ["Standhaft","Trinkfest","Im Feld wie am Tresen gilt: {N} steht, wenn alle anderen liegen."],
 ["Rabennärrisch","Geschwätzig","Die Raben auf den Zinnen haben inzwischen gelernt, sich schlafend zu stellen, wenn {N} kommt."]
];
const AUF=[
 "An einem verregneten Abend stand {N} vor dem Tor von Barad Crebain.",
 "Niemand weiß mehr genau, in welchem Winter {N} zu den Grauen Raben stieß.",
 "Eines Tages war {N} einfach da, und keiner der Raben mochte zugeben, [ihn|sie] eingelassen zu haben.",
 "Über die Herkunft von {N} gibt es drei Geschichten, und alle drei hat [er|sie] selbst erzählt. Sicher ist nur, dass [er|sie] eines Nachts am Feuer der Grauen Raben saß.",
 "Die Raben auf den Zinnen krächzten dreimal, als {N} den Burgweg heraufkam.",
 "Es war Markttag in Karlshorst, als die Grauen Raben zum ersten Mal von {N} hörten.",
 "Als der Nebel an jenem Morgen aufriss, stand {N} mitten im Burghof.",
 "Mit einem Bündel, zwei Narben und einer halb wahren Geschichte erreichte {N} die Rabenlande.",
 "Fragt man fünf Raben, wie {N} zu ihnen fand, bekommt man sechs Antworten. Diese hier gefällt den meisten.",
 "In der längsten Nacht des Jahres klopfte es, und draußen stand {N}, vom Schnee kaum zu unterscheiden.",
 "Der Zauber des Rabenforsts lässt keinen Fremden hindurch. Bei {N} machte er eine Ausnahme."
];
const VOR=[
 "Vor {N} wird gewarnt, und das hat Gründe.",
 "Wer {N} zum ersten Mal begegnet, sollte ein paar Dinge wissen.",
 "Unter den Grauen Raben gibt es viele Sonderlinge, aber nur eine Gestalt wie {N}.",
 "Über {N} ließe sich ein Buch schreiben. Hier ist die kurze Fassung."
];
const BRU=[
 "Man erzählt sich in Karlshorst,",
 "Am Feuer wird behauptet,",
 "Böse Zungen sagen,",
 "Die Barden schwören,",
 "Hinter vorgehaltener Hand heißt es,",
 "In der Schenke geht die Geschichte um,",
 "Alte Weiber und junge Wachen sind sich einig,",
 "Von Hasenbrück bis Pferch weiß jedes Kind,",
 "Ein fahrender Händler beschwor bei seinem Bart,",
 "In Unterstrom flüstert man am Mühlrad,"
];
const NACH=[
 "Bestätigen will das niemand, bestreiten allerdings auch nicht.",
 "Darauf angesprochen, lächelt {N} nur und wechselt das Thema.",
 "Wahr ist davon höchstens die Hälfte, und zwar die schlimmere.",
 "Die Raben auf den Zinnen wissen es genau, aber sie sagen nichts.",
 "Widersprochen hat bisher niemand, jedenfalls niemand, der noch spricht.",
 "Fragt man {N} selbst, war alles noch viel dramatischer.",
 "Es gibt Zeugen, aber die hatten getrunken.",
 "Aufgeschrieben ist es nirgends, erzählt wird es überall.",
 "",
 ""
];
const ENDE=[
 "Die Raben würden [ihn|sie] trotzdem gegen niemanden eintauschen. Es hat auch noch niemand gefragt.",
 "Doch wenn es darauf ankommt, steht {N} da, wo [er|sie] hingehört: bei den Grauen Raben.",
 "Kurz gesagt: ein ganz normaler Rabe.",
 "Und wer das alles nicht glaubt, darf gern vorbeikommen und es [ihm|ihr] ins Gesicht sagen.",
 "So ist das eben mit den Raben. Man sucht sie sich nicht aus, sie behalten einen einfach.",
 "So steht es hier geschrieben, und wer es besser weiß, soll selbst zur Feder greifen.",
 "Wer {N} zum Freund hat, braucht keine Feinde mehr zu fürchten, höchstens die nächste gute Idee.",
 "Ohne {N} wäre es auf Barad Crebain ruhiger, wärmer und sehr viel langweiliger.",
 "Eines Tages wird man Lieder darüber singen. {N} hofft, dass sie sich reimen.",
 "Und wenn die Raben rufen, ist {N} da. Meistens sogar pünktlich.",
 "Mehr muss man nicht wissen. Mehr will man vermutlich auch nicht wissen."
];
const BR=["","","","Und als wäre das nicht genug:","Dazu muss man wissen:","Eines steht fest:","Zur vollen Wahrheit gehört auch:"];
function mische(a){a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
// zieht zufällig, aber bevorzugt, was zuletzt noch nicht dran war
const oft=new Map();
function eins(a){const m=Math.min(...a.map(x=>oft.get(x)||0)),r=a.filter(x=>(oft.get(x)||0)===m),x=r[Math.floor(Math.random()*r.length)];if(x)oft.set(x,m+1);return x}
function setze(s,name,w){return s.replace(/\[([^|\]]*)\|([^\]]*)\]/g,(_,m,f)=>w?f:m).replace(/\{N\}/g,()=>name)}
function schmiede(name,w,wahl){
  const [a,b,c,d,e]=mische(wahl),ab=(...s)=>setze(s.filter(Boolean).join(" "),name,w);
  const br=()=>BR[Math.floor(Math.random()*BR.length)],nach=()=>NACH[Math.floor(Math.random()*NACH.length)];
  const ruf=x=>eins(BRU)+" "+eins(x.ruf)+".",tat=x=>eins(x.tat);
  const bau=[
    ()=>[ab(eins(AUF),eins(a.weg)),ab(tat(b),br(),tat(c)),ab(tat(d)),ab(ruf(e),nach())],
    ()=>[ab(eins(AUF),eins(a.weg)),ab(tat(b)),ab(ruf(c),nach()),ab(tat(d),br(),tat(e))],
    ()=>[ab(eins(VOR),tat(a)),ab(eins(AUF),eins(b.weg)),ab(tat(c),br(),tat(d)),ab(ruf(e),nach())],
    ()=>[ab(eins(AUF),eins(a.weg)),ab(ruf(b),nach()),ab(tat(c)),ab(tat(d)),ab(br(),tat(e))],
    ()=>[ab(eins(VOR),ruf(a)),ab(tat(b),br(),tat(c)),ab(eins(AUF),eins(d.weg)),ab(tat(e))]
  ];
  const t=bau[Math.floor(Math.random()*bau.length)](),l=wahl.map(x=>x.l),p=mische(PAAR.filter(x=>l.includes(x[0])&&l.includes(x[1])));
  if(p.length&&Math.random()<.8)t.push(ab(eins(p.map(x=>x[2]))));
  t.push(ab(eins(ENDE)));
  return {titel:ab(eins(eins(wahl).t)),absaetze:t};
}
if(typeof document!=="undefined"){
  const $=i=>document.getElementById(i),liste=$("listen"),form=$("schmiede"),out=$("ergebnis"),feld=$("text"),meld=$("meldung");
  E.forEach((x,i)=>{const l=document.createElement("label"),c=document.createElement("input"),s=document.createElement("span");c.type="checkbox";c.value=i;s.textContent=x.l;l.append(c,s);$(x.h?"helden":"liste").append(l)});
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
if(typeof module!=="undefined")module.exports={E,PAAR,AUF,VOR,BRU,NACH,ENDE,BR,setze,schmiede};
