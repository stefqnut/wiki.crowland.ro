export const serverMeta = {
  name: "Phoenix Crowland",
  domain: "crowland.ro",
  sampIp: "phoenix.crowland.ro:7777",
  ragempIp: "rage.crowland.ro:22005",
  panelUrl: "https://panel.crowland.ro",
  forumUrl: "https://forum.crowland.ro",
  discordUrl: "https://discord.gg/crowland",
  version: "SA-MP 0.3.7-R2 / RAGE:MP",
  gamemode: "Phoenix RPG Modular Architecture (Burned-Optimized Core)",
  slots: "500+",
  status: "Online / Comunitate Istorica Gaming",
  language: "Romana"
};

export const wikiArticles = [
  {
    id: "despre-phoenix",
    category: "despre",
    title: "Prezentare Generala Phoenix Crowland",
    summary: "Istoric, concept si caracteristici de baza ale comunitatii Phoenix Crowland SA-MP si GTA V.",
    readTime: "4 min",
    content: `
      <h2>Despre Comunitatea Crowland</h2>
      <p>Phoenix Crowland reprezinta unul dintre proiectele de referinta din peisajul comunitatilor de San Andreas Multiplayer (SA:MP) si Roleplay din Romania. Conceput initial ca un server de tip RPG (Roleplay Game), proiectul s-a remarcat printr-un gamemode optimizat, cunoscut in comunitate sub denumirea de Phoenix, cu sisteme proprii de economie, interactiune si tranzactionare dinamica.</p>

      <h3>Parametri de Conexiune</h3>
      <table class="data-table">
        <thead>
          <tr>
            <th>Serviciu</th>
            <th>Adresa DNS / URL</th>
            <th>Protocol / Port</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Server SA:MP Principal</td>
            <td>phoenix.crowland.ro</td>
            <td>7777 (UDP)</td>
          </tr>
          <tr>
            <td>Server GTA V (RAGE:MP)</td>
            <td>rage.crowland.ro</td>
            <td>22005</td>
          </tr>
          <tr>
            <td>User Control Panel (UCP)</td>
            <td>panel.crowland.ro</td>
            <td>HTTPS / Web</td>
          </tr>
          <tr>
            <td>Forum Oficial</td>
            <td>forum.crowland.ro</td>
            <td>HTTPS / Invision Community</td>
          </tr>
        </tbody>
      </table>

      <h3>Puncte Cheie ale Gamemode-ului</h3>
      <ul>
        <li><strong>Arhitectura modulara:</strong> Script rescris si optimizat pentru reducerea lagului si sincronizare lina a vehiculelor.</li>
        <li><strong>Economie stabila:</strong> Balans intre veniturile generate la joburi, costul vehiculelor de tip Dealership si cheltuielile de mentenanta ale proprietatilor.</li>
        <li><strong>Sistem extins de tranzactionare:</strong> Integrare PreviewModelDialog pentru piete libere intre jucatori.</li>
        <li><strong>Activitati competitive:</strong> Sistem de razboaie intre mafii (Turf Wars), jafuri bancare organizate si clasamente saptamanale.</li>
      </ul>
    `
  },
  {
    id: "factiuni-departamente",
    category: "factiuni",
    title: "Departamente de Politie si Ordine Publica",
    summary: "Ghid complet pentru LSPD, LVPD, SFPD, FBI si National Guard: cerinte, comenzi si proceduri.",
    readTime: "7 min",
    content: `
      <h2>Departamentele de Aplicare a Legii</h2>
      <p>Departamentele de politie sunt responsabile de mentinerea ordinii publice, arestarea suspectilor urmariti si patrularea pe intreg teritoriul statului San Andreas.</p>

      <h3>Factiuni Active din Categorie</h3>
      <div class="cards-grid">
        <div class="info-card">
          <h4>Los Santos Police Department (LSPD)</h4>
          <p>Jurisdictie: Orasul Los Santos si zonele rurale adiacente (Red County). Se ocupa de arestari curente, radare de viteza si apeluri 911.</p>
          <span class="badge badge-primary">Nivel minim: 5</span>
        </div>
        <div class="info-card">
          <h4>Las Venturas Police Department (LVPD)</h4>
          <p>Jurisdictie: Orasul Las Venturas si desertul Bone County. Asigura securitatea cazinourilor si a rutelor comerciale rapide.</p>
          <span class="badge badge-primary">Nivel minim: 5</span>
        </div>
        <div class="info-card">
          <h4>San Fierro Police Department (SFPD)</h4>
          <p>Jurisdictie: Coasta San Fierro si zona montana Whetstone. Monitorizeaza traficul naval si rutier din zona de vest.</p>
          <span class="badge badge-primary">Nivel minim: 5</span>
        </div>
        <div class="info-card">
          <h4>Federal Bureau of Investigation (FBI)</h4>
          <p>Jurisdictie: Nationala. Preia suspectii periculosi (Wanted 4+ cu drept de predare sau fara drept de predare), operatiuni sub acoperire si investigatii.</p>
          <span class="badge badge-primary">Nivel minim: 10</span>
        </div>
        <div class="info-card">
          <h4>National Guard (NG)</h4>
          <p>Jurisdictie: Nationala si Baza Militara Area 51. Intervine la jafuri armate, urmariri aeriene cu Hydra/Hunter si suspecti cu wanted 6 fara drept de predare.</p>
          <span class="badge badge-primary">Nivel minim: 10</span>
        </div>
      </div>

      <h3>Comenzi Esentiale pentru Membrii Departamentelor</h3>
      <table class="data-table">
        <thead>
          <tr>
            <th>Comanda</th>
            <th>Sintaxa</th>
            <th>Descriere</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>/su</td>
            <td>/su [playerid] [wanted level] [motiv]</td>
            <td>Acorda nivel de urmarire unui jucator conform codului penal.</td>
          </tr>
          <tr>
            <td>/cuff</td>
            <td>/cuff [playerid]</td>
            <td>Incatusaza un suspect aflat in apropiere sau intr-un vehicul oprit.</td>
          </tr>
          <tr>
            <td>/uncuff</td>
            <td>/uncuff [playerid]</td>
            <td>Scoate catusele unui jucator.</td>
          </tr>
          <tr>
            <td>/tazer</td>
            <td>/tazer</td>
            <td>Comuta arma Silenced Pistol in modul tazer paralizant (efect 5 secunde).</td>
          </tr>
          <tr>
            <td>/frisk</td>
            <td>/frisk [playerid]</td>
            <td>Perchezitioneaza un suspect pentru arme ilegale, materiale si droguri.</td>
          </tr>
          <tr>
            <td>/confiscate</td>
            <td>/confiscate [playerid] [item]</td>
            <td>Confisca droguri, arme, materiale sau licenta de conducere/port-arma.</td>
          </tr>
          <tr>
            <td>/arrest</td>
            <td>/arrest [playerid]</td>
            <td>Inchide un suspect in celula sectiei de politie.</td>
          </tr>
          <tr>
            <td>/mdc</td>
            <td>/mdc [playerid]</td>
            <td>Afiseaza istoricul infractional, cazierul si nivelul actual de wanted.</td>
          </tr>
          <tr>
            <td>/gov</td>
            <td>/gov [anunt oficial]</td>
            <td>Transmite un anunt guvernamental (doar Rank 5+ / Lider).</td>
          </tr>
        </tbody>
      </table>
    `
  },
  {
    id: "factiuni-pasnice-servicii",
    category: "factiuni",
    title: "Factiuni Pasnice si Servicii Publice",
    summary: "Paramedic, Taxi Cab Company, News Reporters, Tow Truck Company, School Instructors si Hitman Agency.",
    readTime: "6 min",
    content: `
      <h2>Factiuni Pasnice si Companii de Utilitate Publica</h2>
      <p>Aceste factiuni asigura infrastructura sociala si economica a serverului Phoenix Crowland, de la asistenta medicala si transport, pana la emiterea licentelor si stiri.</p>

      <h3>Structura Factiunilor Pasnice</h3>
      <div class="cards-grid">
        <div class="info-card">
          <h4>Paramedic & SMURD</h4>
          <p>Ofera servicii de prim ajutor, tratament medical si refacerea starii de sanatate (HP) a jucatorilor raniti pe strazile din San Andreas.</p>
          <span class="badge badge-success">Comanda: /heal [id] [pret]</span>
        </div>
        <div class="info-card">
          <h4>Taxi Cab Company</h4>
          <p>Transporta jucatorii intre diverse locatii, cladiri publice, joburi sau proprietati contra unui tarif stabilit pe cursa.</p>
          <span class="badge badge-success">Comanda: /fare [tarif]</span>
        </div>
        <div class="info-card">
          <h4>News Reporters</h4>
          <p>Transmite anunturi de interes public, gazduieste interviuri in direct (Live), pachete de anunturi informative si ziare tiparite.</p>
          <span class="badge badge-success">Comenzi: /news, /live, /paper</span>
        </div>
        <div class="info-card">
          <h4>Tow Truck Company (TTC)</h4>
          <p>Tracteaza vehiculele abandonate neregulamentar, repara vehicule avariate si asigura alimentarea rapida cu combustibil.</p>
          <span class="badge badge-success">Comenzi: /tow, /repair, /refill</span>
        </div>
        <div class="info-card">
          <h4>School Instructors</h4>
          <p>Evalueaza si elibereaza licentele de conducere auto/moto, licenta de navigatie maritima, licenta de zbor si licenta de port-arma.</p>
          <span class="badge badge-success">Comenzi: /givelicence, /startlesson</span>
        </div>
        <div class="info-card">
          <h4>Hitman Agency</h4>
          <p>Factiune mixta/sub acoperire. Membrii preiau contracte anonime plasate de jucatori impotriva tintelor, executand tintele in modul Silent.</p>
          <span class="badge badge-warning">Comenzi: /contracts, /order, /undercover</span>
        </div>
      </div>
    `
  },
  {
    id: "factiuni-mafii-turfs",
    category: "factiuni",
    title: "Mafii, Ganguri si Sistemul de Turf Wars",
    summary: "Reguli de razboi, organizare teritorii, arme de factiune, materiale si seiful comun.",
    readTime: "6 min",
    content: `
      <h2>Factiunile Ilegale (Mafii si Ganguri)</h2>
      <p>Pe serverul Phoenix Crowland, mafiile lupta pentru dominatia cartierelor si a teritoriilor marcate pe harta (Turfs). Fiecare teritoriu controlat ofera venituri pasive in seiful factiunii si materiale.</p>

      <h3>Lista Mafiilor</h3>
      <ul>
        <li><strong>Grove Street:</strong> Cartierul Ganton, Los Santos. Specializati in control urban si trafic de influenta.</li>
        <li><strong>Ballas:</strong> Cartierul Idlewood / East Los Santos. Oponentii traditionali ai strazii Grove.</li>
        <li><strong>Los Santos Vagos:</strong> Teritoriul Los Flores / East Beach. Dominatie pe flancul estic.</li>
        <li><strong>Da Nang Boys:</strong> San Fierro / Esplanade North. Conexiuni maritime si arme grele.</li>
        <li><strong>Mafia Rusa:</strong> Cartierele de nord si afaceri cu trafic de armament militar.</li>
        <li><strong>Mafia Siciliana / Italian Mafia:</strong> Las Venturas, specializati in controlul caselor de pariuri si cazinourilor.</li>
      </ul>

      <h3>Program si Desfasurare War-uri</h3>
      <p>War-urile au loc in intervalele stabilite in regulament (de regula Luni, Miercuri, Vineri si Duminica intre orele 20:00 - 22:00). Fiecare runda de war dureaza 20 de minute.</p>
      <ul>
        <li><strong>Atacarea unui Turf:</strong> Se face prin comanda <code>/attack</code> de catre Lider sau Co-lider.</li>
        <li><strong>Sistem de Punctaj:</strong> Se acumuleaza puncte prin prezenta membrilor in perimetrul teritoriului si prin eliminarea adversarilor.</li>
        <li><strong>Seiful Factiunii:</strong> Membrii pot depune bani, materiale si droguri prin <code>/fdeposit</code>. Doar liderul poate extrage resurse prin <code>/fwithdraw</code>.</li>
      </ul>
    `
  },
  {
    id: "joburi-legale",
    category: "joburi",
    title: "Joburi Legale si Sistemul de Skill",
    summary: "Descrierea activitatilor legale: Fisherman, Trucker, Bus Driver, Courier, Farmer, Miner, Garbageman.",
    readTime: "8 min",
    content: `
      <h2>Joburi Legale pe Phoenix Crowland</h2>
      <p>Joburile reprezinta principala sursa de venit curat pentru jucatorii incepatori si avansati. Pe masura ce acumulezi curse finalizate, nivelul tau de Skill creste de la 1 la 5, deblocand castiguri financiare multiplicatoare.</p>

      <h3>Tabelul Joburilor Legale</h3>
      <table class="data-table">
        <thead>
          <tr>
            <th>Job</th>
            <th>Nivel Necesar</th>
            <th>Vehicul de Lucru</th>
            <th>Specificatii si Rute</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Fisherman (Pescar)</td>
            <td>Nivel 1</td>
            <td>Barca (Reefer / Tropic) sau Undita</td>
            <td>Pescuit in larg sau la mal. Capturile se vand la 24/7 sau la Market. Exista sansa de a prinde pesti rari cu valoare mare.</td>
          </tr>
          <tr>
            <td>Trucker (Tirist)</td>
            <td>Nivel 3</td>
            <td>Linerunner / Roadtrain / Tanker</td>
            <td>Transport de marfuri legale (alimente, piese auto) sau incarcaturi periculoase/inflamabile. Rute interurbane LS-LV-SF.</td>
          </tr>
          <tr>
            <td>Farmer (Fermier)</td>
            <td>Nivel 1</td>
            <td>Tractor / Walton / Combine</td>
            <td>Lucrul pamantului in zonele rurale (Flint County / Red County). Seamana, iriga si recolteaza culturile.</td>
          </tr>
          <tr>
            <td>Miner</td>
            <td>Nivel 2</td>
            <td>Pickaxe / Dumper</td>
            <td>Extractie de minereuri la cariera Hunter Quarry. Minereurile se proceseaza la topitorie pentru obtinerea de lingouri.</td>
          </tr>
          <tr>
            <td>Bus Driver (Sofer de Autobuz)</td>
            <td>Nivel 1</td>
            <td>Bus / Coach</td>
            <td>Parcurgerea statiilor de transport public cu oprire obligatorie in checkpoint-uri. Incasare automata a subventiei municipale.</td>
          </tr>
          <tr>
            <td>Courier / Pizza Boy</td>
            <td>Nivel 1</td>
            <td>Pizzaboy Scooter / Boxville</td>
            <td>Livrarea rapida a comenzilor la adresele solicitate pe radar.</td>
          </tr>
          <tr>
            <td>Garbageman (Gunoier)</td>
            <td>Nivel 2</td>
            <td>Trashmaster</td>
            <td>Curatarea strazilor prin colectarea containerelor reziduale. Poate fi realizat in echipa de 2 jucatori pentru bonus suplimentar.</td>
          </tr>
          <tr>
            <td>Woodcutter (Taietor de Lemne)</td>
            <td>Nivel 2</td>
            <td>Sadler / Chainsaw</td>
            <td>Taierea bustenilor in padurile de langa Mount Chiliad si transportul acestora catre depozitul de cherestea.</td>
          </tr>
        </tbody>
      </table>

      <h3>Nivelurile de Skill si Beneficiile Aferente</h3>
      <ul>
        <li><strong>Skill 1:</strong> Nivel de baza (0 - 50 curse) - Payout 100%.</li>
        <li><strong>Skill 2:</strong> Nivel intermediar (51 - 150 curse) - Payout +15% si timp redus intre curse.</li>
        <li><strong>Skill 3:</strong> Nivel avansat (151 - 350 curse) - Payout +30% si acces la vehicule imbunatatite.</li>
        <li><strong>Skill 4:</strong> Nivel profesionist (351 - 700 curse) - Payout +50%.</li>
        <li><strong>Skill 5 (Maxim):</strong> Nivel master (701+ curse) - Payout +80%, sansa dubla la drop de Crow Points si trofeu in <code>/skills</code>.</li>
      </ul>
    `
  },
  {
    id: "joburi-ilegale",
    category: "joburi",
    title: "Joburi Ilegale si Trafic de Resurse",
    summary: "Arms Dealer, Drugs Dealer, Car Jacker si Pocket Thief: riscuri, comenzi si piete negre.",
    readTime: "5 min",
    content: `
      <h2>Activitati Economice Ilegale</h2>
      <p>Joburile ilegale permit acumularea rapida de resurse esentiale pentru mafii si lupte armate, insa implica un risc ridicat de urmarire de catre departamentele de politie (Wanted).</p>

      <h3>Ghidul Activitatilor Ilegale</h3>
      <div class="cards-grid">
        <div class="info-card">
          <h4>Arms Dealer (Traficant de Arme)</h4>
          <p>Colecteaza pachete de materiale din depozitele clandestine si le asambleaza in arme de foc (Deagle, M4, Shotgun, MP5, Sniper). Poate vinde materiale sau arme direct altor jucatori.</p>
          <span class="badge badge-danger">Comenzi: /materials get, /materials deliver, /sellguns</span>
        </div>
        <div class="info-card">
          <h4>Drugs Dealer (Traficant de Droguri)</h4>
          <p>Cultiva seminte la ferma ascunsa sau cumpara pachete de substante din port. Drogurile consumate ofera refacere instantanee de armura/viata.</p>
          <span class="badge badge-danger">Comenzi: /getdrugs, /selldrugs, /usedrugs</span>
        </div>
        <div class="info-card">
          <h4>Car Jacker (Hot de Masini)</h4>
          <p>Primeste comenzi de la reteaua ilegala pentru a localiza, forta si livra anumite modele de vehicule la docuri.</p>
          <span class="badge badge-danger">Comenzi: /dropcar, /lockpick</span>
        </div>
        <div class="info-card">
          <h4>Pocket Thief (Hot de Buzunare)</h4>
          <p>Permite sustragerea unor sume modice de bani de la jucatorii neatenti aflati in zone neprotejate de No-DM.</p>
          <span class="badge badge-danger">Comanda: /pickpocket</span>
        </div>
      </div>
    `
  },
  {
    id: "sisteme-rob-market-slots",
    category: "sisteme",
    title: "Sistemul de Rob, Market si Jocuri de Cazino",
    summary: "Functionalitatile specifice Phoenix Crowland: spargeri bancare, piata libera cu preview grafic si slots.",
    readTime: "7 min",
    content: `
      <h2>Sistemele de Referinta Phoenix Crowland</h2>
      <p>Serverul s-a facut remarcat in comunitatea SA:MP prin trei sisteme principale optimizate:</p>

      <h3>1. Sistemul Dinamic de Robbery</h3>
      <p>Sistemul de jaf permite grupurilor de jucatori sa organizeze spargeri la bancile principale (Banca Los Santos, Banca Las Venturas, Banca San Fierro) sau la magazine locale.</p>
      <ul>
        <li><strong>Cerinte minime:</strong> Minim 10 puncte de rob (Rob Points acumulate la PayDay) si minim 2-4 membri in echipa.</li>
        <li><strong>Echipament necesar:</strong> Dispozitiv de forzare seif (Drill) sau explozibil plastic achizitionat de la piata neagra.</li>
        <li><strong>Mecanica:</strong> Dupa initierea comenzii <code>/rob</code>, alarma se declanseaza automat in reteaua de politie. Jucatorii trebuie sa apere seiful timp de 120-180 de secunde, dupa care trebuie sa transporte geanta cu bani la punctul de predare (Drop-off point) fara a fi eliminati sau arestati.</li>
        <li><strong>Recompense:</strong> Sume importante de bani, Crow Points si sansa la materiale rare.</li>
      </ul>

      <h3>2. Sistemul de Market (PreviewModelDialog)</h3>
      <p>Sistemul de Market reprezinta o piata centralizata unde jucatorii pot lista spre vanzare masini, case, afaceri si obiecte speciale.</p>
      <ul>
        <li>Interfata grafica foloseste ferestre de tip <code>previewmodeldialog</code>, permitand cumparatorului sa vada modelul 3D al vehiculului, culoarea, jantele si statisticile (kilometraj, zile, stage tuning) inainte de achizitie.</li>
        <li>Banii sunt transferati in siguranta in contul bancar chiar daca vanzatorul este deconectat (offline trading).</li>
        <li>Accesibil prin comanda <code>/market</code> sau la locatia fizica a Targului Auto.</li>
      </ul>

      <h3>3. Sistemul de Slots (Pacanele) si Cazino</h3>
      <p>In incinta cazinourilor din Las Venturas (Caligula's, Four Dragons), jucatorii au acces la aparate interactive de slots.</p>
      <ul>
        <li>Animatii fluide pe textdraw-uri personalizate pentru rolele de joc (cirese, septari, simboluri Phoenix, clopotei).</li>
        <li>Mize configurabile incepand de la 1,000$ pana la pariuri High Roller.</li>
        <li>Jackpot progresiv comunitar afisat pe panoul principal al cazinoului.</li>
        <li>Comanda de zaruri rapida: <code>/dice [playerid] [suma]</code>.</li>
      </ul>
    `
  },
  {
    id: "sisteme-crowpoints-pet-crates",
    category: "sisteme",
    title: "Crow Points, Pet System, Crates si Dealership",
    summary: "Moneda speciala, magazinul premium, animalele de companie, cutiile misterioase si achizitia de vehicule.",
    readTime: "7 min",
    content: `
      <h2>Functionalitati Suplimentare ale Gamemode-ului</h2>

      <h3>Crow Points (CP) si Magazinul Premium</h3>
      <p>Crow Points reprezinta moneda de fidelitate a comunitatii. Se poate castiga prin participarea la evenimente automate, logare consecutiva (Daily Login), finalizarea questurilor zilnice sau sustinerea comunitatii.</p>
      <ul>
        <li><strong>Cont Premium / VIP:</strong> Ofera dobanda bancara marita la PayDay, sloturi extinse de vehicule, acces la chat VIP (<code>/vchat</code>), culori ascunse (Hidden Color) si scurtarea timpului de racire la comenzi.</li>
        <li><strong>Schimbare Nume:</strong> Permite modificarea numelui de cont prin <code>/shop</code> pastrand toate bunurile intacte.</li>
        <li><strong>Numar de inmatriculare VIP:</strong> Text personalizat pe placuta masinii.</li>
      </ul>

      <h3>Sistemul de Animale de Companie (Pet System)</h3>
      <p>Animalele de companie (caini, pasari, feline) pot fi achizitionate din pet shop sau din cutii speciale.</p>
      <ul>
        <li>Pet-ul te urmareste pe harta si primeste nivel pe baza timpului petrecut in joc alaturi de tine.</li>
        <li>Ofera bonusuri pasive configurabile: spor de respect points la PayDay, sanse marite la pescuit sau reduceri la combustibil.</li>
        <li>Comenzi specifice: <code>/pet</code>, <code>/petname</code>, <code>/petfeed</code>.</li>
      </ul>

      <h3>Crates & Mystery Boxes</h3>
      <p>Cutiile de recompense sunt clasificate pe niveluri de raritate:</p>
      <table class="data-table">
        <thead>
          <tr>
            <th>Tip Cutie</th>
            <th>Metoda de Obtinere</th>
            <th>Posibile Recompense</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Bronze Crate</td>
            <td>Quest zilnic / 5 ore jucate</td>
            <td>Bani (100k - 500k), Puncte de Rob, Materiale (5k-15k)</td>
          </tr>
          <tr>
            <td>Silver Crate</td>
            <td>Evenimente saptamanale / PayDay special</td>
            <td>Bani (500k - 2M), Crow Points (50-150 CP), Licente pe 30 de zile</td>
          </tr>
          <tr>
            <td>Gold Crate</td>
            <td>Maratoane de activitate / Magazin CP</td>
            <td>Vehicule rare din Dealership, Crow Points (200-500 CP), Cont Premium 30 zile</td>
          </tr>
          <tr>
            <td>Phoenix Special Crate</td>
            <td>Evenimente sezoniere majore</td>
            <td>Vehicule unice exclusive, Neon permanent, Hidden Color dublu, Slot vehicul gratuit</td>
          </tr>
        </tbody>
      </table>

      <h3>Dealership (DS) si Proprietati Personale</h3>
      <p>Dealership-ul gazduieste peste 80 de modele de vehicule impartite pe categorii (Low-end, Medium, High-end, Sport, Avioane, Barci, Motociclete).</p>
      <ul>
        <li>Fiecare vehicul are kilometraj real si zile contorizate (Days & KM).</li>
        <li>Asigurarea auto (Car Insurance) se consuma in cazul distrugerii vehiculului; poate fi reinnoita la DMV.</li>
        <li>Meniul complet al masinii se acceseaza prin comanda rapida <code>/v</code>.</li>
      </ul>
    `
  },
  {
    id: "economie-si-finante",
    category: "economie",
    title: "Ghidul Economiei si Tranzactiilor",
    summary: "Monede, sistemul bancar, PayDay, dobanzi, taxe si mentenanta proprietatilor.",
    readTime: "5 min",
    content: `
      <h2>Mecanismele Economice pe Phoenix Crowland</h2>
      <p>Economia serverului este calibrata pentru a preveni inflatia si pentru a mentine o valoare reala pentru banii din joc (Cash & Bank).</p>

      <h3>Monedele si Resursele de Valoare</h3>
      <ul>
        <li><strong>Bani Lichizi (Cash in mana):</strong> Utilizati pentru tranzactii rapide, combustibil, reparatii si cumparaturi 24/7. Risc de a fi furati daca nu sunt depusi la banca.</li>
        <li><strong>Contul Bancar (Bank):</strong> Fondurile sigure protejate impotriva furtului. Genereaza dobanda orara la fiecare PayDay (in functie de nivelul de cont si upgrade-urile VIP).</li>
        <li><strong>Crow Points:</strong> Moneda de schimb pentru elemente vizuale, conturi premium si sloturi.</li>
        <li><strong>Materiale (Materials):</strong> Moneda de baza a mafiotilor pentru constructia armelor de foc.</li>
        <li><strong>Droguri (Drugs):</strong> Resurse medicale alternative folosite in timpul luptelor armate.</li>
      </ul>

      <h3>Structura PayDay-ului Orizontal</h3>
      <p>La fiecare fix de ora (:00), toti jucatorii conectati primesc raportul PayDay:</p>
      <ul>
        <li>Salariul de la factiune sau subventia civila.</li>
        <li>Dobanda bancara acumulata (Interest Rate).</li>
        <li>Punctul de respect (+1 Respect Point pentru avansare in nivel).</li>
        <li>Puncte de rob (+1 sau +2 Rob Points).</li>
        <li>Retinerea taxei orare pentru case sau afaceri (Rent / Business Tax).</li>
      </ul>
    `
  },
  {
    id: "regulament-si-sanctiuni",
    category: "regulament",
    title: "Regulamentul General al Serverului",
    summary: "Reguli de conduita, Deathmatch, Drive-By, sanctiuni, banuri, mute si proceduri disciplinare.",
    readTime: "9 min",
    content: `
      <h2>Regulament General de Conduita</h2>
      <p>Pentru a asigura un mediu de joc placut si corect, toti jucatorii inregistrati pe Phoenix Crowland au obligatia de a respecta urmatoarele norme:</p>

      <h3>1. Deathmatch (DM) si Drive-By (DB)</h3>
      <ul>
        <li><strong>Deathmatch (DM):</strong> Atacarea sau uciderea altor jucatori fara un motiv bine intemeiat de roleplay sau in afara zonelor de war/safebox este strict interzisa. Sanctiune: Jail administrativ (30-120 minute) si confiscarea armelor. In cazuri repetate se acorda Faction Warn sau Warn pe cont.</li>
        <li><strong>Drive-By (DB):</strong> Calcarea repetata a jucatorilor cu masina sau tragerea de la volan asupra pietonilor fara acord de war. Sanctiune: Jail administrativ si retinerea permisului de conducere.</li>
        <li><strong>Zone No-DM (Safe Zones):</strong> Cladirile publice (Primarie, Spitale, Banci, Dealership, Spawn civil, Sediile factiunilor). Orice agresiune in aceste zone este sanctionata direct cu Jail prelungit si Warn.</li>
      </ul>

      <h3>2. Limbaj, Comportament si Publicitate</h3>
      <ul>
        <li><strong>Limbajul vulgar si jignirile:</strong> Sanctiuni cuprinse intre Mute (10-60 minute) si Mute extins sau Warn pentru insulte grave la adresa familiei.</li>
        <li><strong>Jigniri aduse staff-ului:</strong> Sanctiune: Mute (60 minute) pana la Ban (3-7 zile).</li>
        <li><strong>Reclama / Publicitate (Advertising):</strong> Mentionarea sau promovarea altor servere de SA:MP/comunitati concurente duce la Ban Permanent pe IP si cont.</li>
      </ul>

      <h3>3. Programe Ilegale, Cheats si Exploits</h3>
      <ul>
        <li>Folosirea de moduri ce ofera un avantaj incorect (Aimbot, Wallhack, Teleport, Speedhack, Infinite Ammo, No-Recoil, S0beit) se sanctioneaza cu <strong>Ban Permanent</strong> sau Ban 90 de zile.</li>
        <li>Exploatarea bugurilor din gamemode (Bug Abuse) fara a le raporta staff-ului pe forum atrage stergerea bunurilor acumulate ilegal si Ban temporar (14-30 zile).</li>
      </ul>

      <h3>4. Inselaciuni, Afaceri Ilegale si Conturi Multiple</h3>
      <ul>
        <li>Inselaciunile (Scam) la vanzari de masini, case sau tranzactii ilegale se pedepsesc cu Ban si recuperarea bunurilor catre victima daca tranzactia s-a facut pe baza dovezilor video.</li>
        <li>Comertul cu bunuri din joc contra banilor reali (RWT - Real World Trading) este strict interzis si duce la banarea tuturor conturilor implicate.</li>
        <li>Detinerea de conturi multiple (Multi-Accounting) pentru acumulare ilegala de bunuri sau evitarea sanctiunilor atrage banarea conturilor secundare.</li>
      </ul>
    `
  },
  {
    id: "ghid-incepatori",
    category: "ghiduri",
    title: "Ghid Pas cu Pas pentru Incepatori",
    summary: "Primele 10 ore pe server: obtinerea licentelor, primul job, achizitia primei masini si intrarea intr-o factiune.",
    readTime: "6 min",
    content: `
      <h2>Primele Pasuri pe Phoenix Crowland</h2>

      <h3>Pasul 1: Inregistrarea si Tutorialul de Initializare</h3>
      <p>Dupa conectarea pe server cu un nume de tip <code>Prenume_Nume</code> (ex: Alex_Popescu), veti parcurge scurtul tutorial introductiv care va prezinta locatiile cheie din Los Santos. Veti primi o suma de pornire si primele puncte de respect.</p>

      <h3>Pasul 2: Obtinerea Permisului de Conducere (DMV)</h3>
      <p>Folositi comanda <code>/gps</code>, selectati <em>Locatii Importante -> Scoala de Soferi (DMV)</em>. Acolo sustineti testul teoretic si cel practic de navigare printre jaloane pentru a obtine licenta auto.</p>

      <h3>Pasul 3: Alegerea Primului Job</h3>
      <p>Pentru un venit stabil la nivelul 1, cele mai recomandate activitati sunt:</p>
      <ul>
        <li><strong>Farmer:</strong> Risc minim, ruta rapida si invatarea hartii rurale.</li>
        <li><strong>Fisherman:</strong> Poti pescui direct la chei si poti vinde captura la magazinul din apropiere.</li>
        <li><strong>Bus Driver:</strong> Venit garantat per statie si explorarea tuturor oraselor.</li>
      </ul>

      <h3>Pasul 4: Deschidere Cont Bancar si Cumpararea Primei Masini</h3>
      <p>Mergeti la cea mai apropiata banca si depuneti banii castigati (<code>/deposit</code>). Cand acumulati suma necesara, vizitati Dealership-ul (<code>/gps -> Dealership</code>) pentru a cumpara un vehicul de inceput (ex: Bravura, Manana, Sadler sau Faggio).</p>

      <h3>Pasul 5: Aplicarea intr-o Factiune</h3>
      <p>Dupa atingerea nivelului minim cerut (Nivel 5 pentru factiuni pasnice sau departamente), accesati platforma web <code>panel.crowland.ro</code>, conectati-va cu datele din joc si depuneti o aplicatie la factiunea dorita.</p>
    `
  },
  {
    id: "staff-si-ierarhie",
    category: "staff",
    title: "Ierarhia Echipei Administrative (Staff)",
    summary: "Roluri, responsabilitati si structura organizatorica: Fondatori, Scripteri, Admini si Helperi.",
    readTime: "4 min",
    content: `
      <h2>Structura Staff-ului Phoenix Crowland</h2>
      <p>Echipa administrativa asigura functionarea tehnica a serverului, solutionarea reclamatiilor si mentinerea disciplinei in joc.</p>

      <h3>Nivelurile Administrative</h3>
      <table class="data-table">
        <thead>
          <tr>
            <th>Pozitie</th>
            <th>Rol Principal</th>
            <th>Atributii</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Owner / Fondator</td>
            <td>Management General</td>
            <td>Gestioneaza infrastructura serverului, comunitatea si directia de dezvoltare.</td>
          </tr>
          <tr>
            <td>Scripter & Developer</td>
            <td>Dezvoltare Tehnica</td>
            <td>Programeaza sistemele gamemode-ului in limbajul Pawn/C++, optimizeaza baza de date MySQL si rezolva bugurile.</td>
          </tr>
          <tr>
            <td>Head Admin (Admin 6)</td>
            <td>Conducere Administrativa</td>
            <td>Supervizeaza intregul corp de administratori, gestioneaza cererile de unban si sanctiunile liderilor.</td>
          </tr>
          <tr>
            <td>Admin Level 1 - 5</td>
            <td>Moderare si Suport Avansat</td>
            <td>Raspund la <code>/report</code>, monitorizeaza suspiciunile de coduri (Spectate), organizeaza evenimente oficiale si aplica sanctiuni.</td>
          </tr>
          <tr>
            <td>Helper Level 1 - 3</td>
            <td>Asistenta Jucatori</td>
            <td>Raspund la intrebarile adresate prin <code>/n</code> (Newbie Chat) si ghideaza noii utilizatori.</td>
          </tr>
          <tr>
            <td>Lider de Factiune</td>
            <td>Management Departamente/Mafii</td>
            <td>Organizeaza recrutarea membrilor, testeaza candidatii si gestioneaza rapoartele de activitate.</td>
          </tr>
        </tbody>
      </table>
    `
  }
];

export const serverCommands = [
  { name: "/help", category: "General", desc: "Deschide meniul principal de ajutor cu toate categoriile de asistenta." },
  { name: "/stats", category: "General", desc: "Afiseaza statisticile complete ale caracterului (nivel, bani, ore, factiune, warnuri)." },
  { name: "/gps", category: "General", desc: "Meniu de navigatie GPS catre locatii importante, joburi, banci si proprietati." },
  { name: "/report", category: "General", desc: "Trimite un tichet catre administratori pentru raportarea unui jucator sau a unui bug." },
  { name: "/n", category: "General", desc: "Newbie Chat: adreseaza o intrebare catre echipa de Helperi a serverului." },
  { name: "/pay", category: "General", desc: "Transfera o suma de bani lichizi catre un jucator din proximitate (/pay [id] [suma])." },
  { name: "/time", category: "General", desc: "Afiseaza ceasul exact al serverului si data curenta." },
  { name: "/id", category: "General", desc: "Cauta un jucator conectat dupa nume sau parte din nume." },
  { name: "/licenses", category: "General", desc: "Afiseaza starea licentelor detinute (auto, zbor, navigatie, arme) si valabilitatea lor." },
  { name: "/skills", category: "General", desc: "Afiseaza nivelul de indemanare (Skill 1-5) pentru fiecare job practicat." },
  { name: "/inventory", category: "General", desc: "Deschide inventarul personal cu obiecte, chei, artificii si resurse." },
  { name: "/daily", category: "General", desc: "Revendica recompensa zilnica de conectare consecutiva (Daily Login Bonus)." },
  { name: "/bonus", category: "General", desc: "Meniu pentru revendicarea pachetelor promotionale si codurilor speciale de eveniment." },
  { name: "/shop", category: "General", desc: "Deschide magazinul de Crow Points pentru conturi VIP, hidden color si servicii speciale." },
  { name: "/v", category: "Vehicule", desc: "Meniul vehiculelor personale: spawn, despawn, incuiere, localizare, transfer." },
  { name: "/lock", category: "Vehicule", desc: "Incuie sau descuie vehiculul personal sau vehiculul de serviciu." },
  { name: "/towcar", category: "Vehicule", desc: "Tracteaza masina personala la garajul sau locatia unde este parcata (/park)." },
  { name: "/park", category: "Vehicule", desc: "Salveaza locatia permanenta de parcare a vehiculului personal." },
  { name: "/carplate", category: "Vehicule", desc: "Modifica numarul de inmatriculare al vehiculului personal." },
  { name: "/fill", category: "Vehicule", desc: "Alimenteaza vehiculul la o statie de combustibil (Peco) sau folosind o canistra." },
  { name: "/hood", category: "Vehicule", desc: "Deschide sau inchide capota motorului." },
  { name: "/trunk", category: "Vehicule", desc: "Deschide sau inchide portbagajul vehiculului." },
  { name: "/housemenu", category: "Proprietati", desc: "Meniul complet al casei detinute: chirie, seif, incuietoare, vanzare." },
  { name: "/bmenu", category: "Proprietati", desc: "Meniul afacerii (Business): pret intrare, fonduri, produse, vanzare." },
  { name: "/rentroom", category: "Proprietati", desc: "Inchirieaza o camera intr-o casa disponibila pentru chirie." },
  { name: "/unrent", category: "Proprietati", desc: "Anuleaza chiria la casa curenta." },
  { name: "/factions", category: "Factiuni", desc: "Lista factiunilor de pe server si numarul de membri online in fiecare." },
  { name: "/f", category: "Factiuni", desc: "Chatul intern rezervat exclusiv membrilor din aceeasi factiune." },
  { name: "/fmembers", category: "Factiuni", desc: "Afiseaza lista membrilor din factiune, rankul si starea lor (online/afk/duty)." },
  { name: "/duty", category: "Factiuni", desc: "Intra sau iese din tura de serviciu la sediul factiunii (HQ)." },
  { name: "/su", category: "Departamente", desc: "Acorda nivel de urmarire unui suspect (/su [id] [wanted] [motiv])." },
  { name: "/cuff", category: "Departamente", desc: "Incatusaza un jucator urmarit sau infractor." },
  { name: "/uncuff", category: "Departamente", desc: "Elibereaza un jucator din catuse." },
  { name: "/tazer", category: "Departamente", desc: "Activeaza pistolul cu socuri electrice pentru imobilizare." },
  { name: "/arrest", category: "Departamente", desc: "Aresteaza suspectul in celulele departamentului de politie." },
  { name: "/frisk", category: "Departamente", desc: "Perchezitioneaza un jucator pentru substante interzise si arme." },
  { name: "/confiscate", category: "Departamente", desc: "Confisca arme, droguri, materiale sau permisul unui jucator." },
  { name: "/mdc", category: "Departamente", desc: "Mobile Data Computer: verifica cazierul si datele unui cetatean." },
  { name: "/heal", category: "Paramedic", desc: "Ofera ingrijiri medicale si reface viata unui jucator ranit (/heal [id] [pret])." },
  { name: "/fare", category: "Taxi", desc: "Activeaza aparatul de taxat pentru cursele de taxi (/fare [tarif])." },
  { name: "/news", category: "News Reporters", desc: "Transmite o stire sau un anunt informativ pe intreg serverul." },
  { name: "/live", category: "News Reporters", desc: "Initiaza o sesiune de interviu in direct cu unul sau mai multi invitati." },
  { name: "/tow", category: "Tow Truck", desc: "Agata un vehicul pe platforma autospecialei de tractare." },
  { name: "/givelicence", category: "Instructors", desc: "Elibereaza o licenta unui elev dupa finalizarea cu succes a testului." },
  { name: "/contracts", category: "Hitman", desc: "Afiseaza lista contractelor de asasinat active pe server." },
  { name: "/undercover", category: "Hitman", desc: "Activeaza modul discret sub acoperire (fara nume vizibil pe radar)." },
  { name: "/attack", category: "Mafii", desc: "Initiaza un razboi pentru preluarea unui teritoriu inamic (Turf War)." },
  { name: "/turfs", category: "Mafii", desc: "Afiseaza harta interactiva a teritoriilor si controlul fiecarei mafii." },
  { name: "/fdeposit", category: "Mafii", desc: "Depune bani, materiale sau droguri in seiful comun al factiunii." },
  { name: "/fwithdraw", category: "Mafii", desc: "Extrage resurse din seiful factiunii (doar Lider/Sublider)." },
  { name: "/materials get", category: "Joburi Ilegale", desc: "Incarca pachete de materiale de la punctul de colectare." },
  { name: "/materials deliver", category: "Joburi Ilegale", desc: "Livreaza materialele la depozit pentru transformarea in stoc." },
  { name: "/sellguns", category: "Joburi Ilegale", desc: "Vinde arme asamblate manual catre alti jucatori." },
  { name: "/selldrugs", category: "Joburi Ilegale", desc: "Vinde pachete de substante interzise." },
  { name: "/usedrugs", category: "Joburi Ilegale", desc: "Consuma o portie de droguri pentru regenerare instantanee." },
  { name: "/rob", category: "Sisteme", desc: "Initiaza spargerea unei banci sau a unui magazin impreuna cu echipa." },
  { name: "/market", category: "Sisteme", desc: "Deschide piata de tranzactionare libera (vehicule, bunuri, case)." },
  { name: "/dice", category: "Casino", desc: "Provoaca un jucator la un joc de zaruri pe o suma de bani (/dice [id] [suma])." },
  { name: "/slots", category: "Casino", desc: "Deschide interfata interactiva de pacanele la aparatele din cazino." },
  { name: "/clan", category: "Clan", desc: "Meniul clanului: membri, seif, teritorii, anunturi si masini de clan." },
  { name: "/c", category: "Clan", desc: "Chatul intern securizat al membrilor clanului." },
  { name: "/deposit", category: "Banca", desc: "Depune o suma de bani in contul bancar personal." },
  { name: "/withdraw", category: "Banca", desc: "Retrage bani din contul bancar." },
  { name: "/transfer", category: "Banca", desc: "Efectueaza un virament bancar catre contul altui jucator." },
  { name: "/balance", category: "Banca", desc: "Verifica soldul curent din contul bancar." }
];

export const faqList = [
  {
    q: "Cum ma pot conecta pe serverul Phoenix Crowland?",
    a: "Pentru SA:MP, descarcati clientul San Andreas Multiplayer 0.3.7, adaugati adresa phoenix.crowland.ro:7777 la Favorite si conectati-va cu un nume de utilizator conform regulamentului (de preferat Nume_Prenume)."
  },
  {
    q: "Ce pot face daca am uitat parola contului?",
    a: "Accesati platforma User Control Panel la adresa panel.crowland.ro, faceti click pe optiunea de Recuperare Parola si introduceti adresa de e-mail asociata contului din joc."
  },
  {
    q: "Cum pot intra intr-o factiune pasnica sau mafie?",
    a: "Trebuie sa acumulati nivelul minim cerut (Nivel 5 pentru factiuni pasnice si departamente, Nivel 7+ pentru mafii), sa aveti un comportament exemplar pe server (fara sanctiuni grave recente in /stats) si sa aplicati pe forum sau panel cand aplicatiile sunt deschise de lider."
  },
  {
    q: "Cum functioneaza cresterea in nivel (Level Up)?",
    a: "La fiecare ora fixa jucata (PayDay), primiti 1 Punct de Respect. Cand acumulati numarul de puncte afisat in comanda /stats, puteti cumpara nivelul urmator prin comanda /buylevel."
  },
  {
    q: "Unde pot raporta un jucator care foloseste coduri sau triseaza?",
    a: "In joc puteti folosi comanda /report [id] [motiv] pentru ca administratorii online sa verifice suspectul. Daca nu este niciun admin conectat, puteti inregistra o dovada video si deschide o reclamatie pe panel.crowland.ro."
  },
  {
    q: "Ce sunt Crow Points si la ce folosesc?",
    a: "Crow Points (CP) reprezinta punctele speciale ale comunitatii obtinute din questuri zilnice, evenimente si maratoane. Ele pot fi cheltuite in meniul /shop pentru conturi Premium, vehicule VIP, culori ascunse si alte facilitati."
  }
];
