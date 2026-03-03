/* =============================================
   Biblioteca Digitală — app.js
   ============================================= */

/* --- Random Header Quote --- */
(function () {
    const quotes = [
        'Ocazia e iute la fugă și leneșă la întors.',
        'Cel mai desăvârşit duşman şi cel mai mângâietor prieten este propria noastră memorie.',
        'Suntem ceea ce iubim.'
    ];

    const el = document.getElementById('random-quote');
    if (el) {
        el.textContent = '„' + quotes[Math.floor(Math.random() * quotes.length)] + '"';
    }
})();


/* --- Genre Data (for genre.html) --- */
const GENRES = {
    romantism: {
        title: 'Romantism',
        description: 'Cărți din genul Romantism în Biblioteca Digitală.',
        books: [
            { id: 'mandrie-si-prejudecata', title: 'Mândrie și Prejudecată', author: 'Jane Austen', color: '800020' },
            { id: 'jane-eyre', title: 'Jane Eyre', author: 'Charlotte Brontë', color: '7b6b8f' },
            { id: 'la-rascruce-de-vanturi', title: 'La Răscruce de Vânturi', author: 'Emily Brontë', color: '1a3622' },
            { id: 'emma', title: 'Emma', author: 'Jane Austen', color: '5c0017' },
            { id: 'pe-aripile-vantului', title: 'Pe aripile vântului', author: 'Margaret Mitchell', color: '4b2e2a' },
            { id: 'ratiune-si-simtire', title: 'Rațiune și Simțire', author: 'Jane Austen', color: '3c544e' }
        ]
    },
    detectiv: {
        title: 'Detectiv',
        description: 'Cărți din genul Detectiv în Biblioteca Digitală.',
        books: [
            { id: 'sherlock-holmes', title: 'Sherlock Holmes', author: 'Arthur Conan Doyle', color: '3c544e' },
            { id: 'zece-negri-mititei', title: 'Zece negri mititei', author: 'Agatha Christie', color: '1a3622' },
            { id: 'crima-din-orient-expres', title: 'Crima din Orient Expres', author: 'Agatha Christie', color: '800020' },
            { id: 'fata-cu-un-dragon-tatuat', title: 'Fata cu un dragon tatuat', author: 'Stieg Larsson', color: '2f2a40' },
            { id: 'omul-de-zapada', title: 'Omul de zăpadă', author: 'Jo Nesbø', color: '61403b' }
        ]
    },
    fantezie: {
        title: 'Fantezie',
        description: 'Cărți din genul Fantezie în Biblioteca Digitală.',
        books: [
            { id: 'stapanul-inelelor', title: 'Stăpânul Inelelor', author: 'J.R.R. Tolkien', color: '1a3622' },
            { id: 'harry-potter', title: 'Harry Potter', author: 'J.K. Rowling', color: '61403b' },
            { id: 'cronicile-din-narnia', title: 'Cronicile din Narnia', author: 'C.S. Lewis', color: '800020' },
            { id: 'urzeala-tronurilor', title: 'Urzeala Tronurilor', author: 'George R.R. Martin', color: '7b6b8f' }
        ]
    },
    sf: {
        title: 'Științifico-fantastic',
        description: 'Cărți din genul Științifico-fantastic în Biblioteca Digitală.',
        books: [
            { id: 'dune', title: 'Dune', author: 'Frank Herbert', color: '3c544e' },
            { id: 'fundatia', title: 'Fundația', author: 'Isaac Asimov', color: '7b6b8f' },
            { id: '1984', title: '1984', author: 'George Orwell', color: '2f2a40' },
            { id: 'fahrenheit-451', title: 'Fahrenheit 451', author: 'Ray Bradbury', color: '1a3622' },
            { id: 'martianul', title: 'Marțianul', author: 'Andy Weir', color: '800020' }
        ]
    },
    aventura: {
        title: 'Aventură',
        description: 'Cărți din genul Aventură în Biblioteca Digitală.',
        books: [
            { id: 'contele-de-monte-cristo', title: 'Contele de Monte Cristo', author: 'Alexandre Dumas', color: '61403b' },
            { id: 'insula-comorilor', title: 'Insula Comorilor', author: 'Robert Louis Stevenson', color: '1a3622' },
            { id: 'tom-sawyer', title: 'Tom Sawyer', author: 'Mark Twain', color: '7b6b8f' },
            { id: 'cei-trei-muschetari', title: 'Cei trei mușchetari', author: 'Alexandre Dumas', color: '3c544e' }
        ]
    },
    groaza: {
        title: 'Groază',
        description: 'Cărți din genul Groază în Biblioteca Digitală.',
        books: [
            { id: 'dracula', title: 'Dracula', author: 'Bram Stoker', color: '800020' },
            { id: 'frankenstein', title: 'Frankenstein', author: 'Mary Shelley', color: '2f2a40' },
            { id: 'it', title: 'IT', author: 'Stephen King', color: '1a3622' },
            { id: 'stralucirea', title: 'Strălucirea', author: 'Stephen King', color: '3c544e' }
        ]
    },
    psihologie: {
        title: 'Psihologie',
        description: 'Cărți din genul Psihologie în Biblioteca Digitală.',
        books: [
            { id: 'gandire-rapida', title: 'Gândire rapidă, gândire lentă', author: 'Daniel Kahneman', color: '1a3622' },
            { id: 'omul-in-cautarea-sensului', title: 'Omul în căutarea sensului vieții', author: 'Viktor Frankl', color: '61403b' },
            { id: 'inteligenta-emotionala', title: 'Inteligența emoțională', author: 'Daniel Goleman', color: '7b6b8f' },
            { id: 'jocurile-noastre', title: 'Jocurile noastre de zi cu zi', author: 'Eric Berne', color: '800020' }
        ]
    }
};

/* --- All Books Data (for book.html) --- */
const BOOKS = {
    /* ---- Romantism ---- */
    'mandrie-si-prejudecata': {
        title: 'Mândrie și Prejudecată',
        author: 'Jane Austen',
        genre: 'Romantism',
        genreKey: 'romantism',
        color: '800020',
        description: [
            'E un adevăr universal recunoscut, că un celibatar, deținător al unei averi frumoase, are nevoie de o nevastă.',
            'Însă dincolo de această celebră afirmație introductivă, "Mândrie și Prejudecată" urmărește dezvoltarea caracterială a personajului principal, Elizabeth Bennet, care învață târziu importanța judecăților pripite și aspre, devenind conștientă de diferența dintre aspectul superficial și bunătatea autentică.',
            'Umorul inteligent, ironia disimulată și critica socială mușcătoare sunt elementele ce conferă acestei opere o deosebită valoare literară. Este, fără îndoială, una dintre cele mai îndrăgite povești de dragoste scrise vreodată, avându-i ca protagoniști pe excepționala Lizzie Bennet și pe enigmaticul domn Darcy.'
        ]
    },
    'jane-eyre': {
        title: 'Jane Eyre',
        author: 'Charlotte Brontë',
        genre: 'Romantism',
        genreKey: 'romantism',
        color: '7b6b8f',
        description: [
            'Jane Eyre este povestea unei tinere orfane care, în ciuda greutăților și a umilinței suferite, nu renunță niciodată la demnitatea și la puterea sa interioară.',
            'De la copilăria grea în casa familiei Reed, la școala Lowood și apoi la conacul Thornfield, unde devine guvernantă, Jane descoperă iubirea și secretele întunecate ale misteriosului Rochester.',
            'Un roman despre curaj, independență și iubire necondiționată, care a revoluționat literatura victoriană.'
        ]
    },
    'la-rascruce-de-vanturi': {
        title: 'La Răscruce de Vânturi',
        author: 'Emily Brontë',
        genre: 'Romantism',
        genreKey: 'romantism',
        color: '1a3622',
        description: [
            'O poveste sălbatică de iubire obsesivă și răzbunare pe câmpiile bătute de vânt ale Yorkshire-ului.',
            'Heathcliff și Catherine Earnshaw trăiesc o pasiune devastatoare care transcende moartea și distruge familii întregi.',
            'Un classic neliniștit și tulburător, unic în intensitatea sa emoțională.'
        ]
    },
    'emma': {
        title: 'Emma',
        author: 'Jane Austen',
        genre: 'Romantism',
        genreKey: 'romantism',
        color: '5c0017',
        description: [
            'Emma Woodhouse este o tânără frumoasă, inteligentă și bogată, care și-a propus un hobby neobișnuit: să aranjeze căsătoriile celor din jurul ei.',
            'Cu toate acestea, încercările ei de a-i pune pe drumul cel bun pe alții duc la complicații neașteptate, iar pe parcurs, Emma descoperă adevărul despre propria inimă.',
            'O comedie de moravuri plină de spirit și observație socială fină.'
        ]
    },
    'pe-aripile-vantului': {
        title: 'Pe aripile vântului',
        author: 'Margaret Mitchell',
        genre: 'Romantism',
        genreKey: 'romantism',
        color: '4b2e2a',
        description: [
            'O frescă epică a Sudului american în timpul și după Războiul Civil, văzută prin ochii curajoasei și amorale Scarlett O\'Hara.',
            'Povestea ei de supraviețuire, de pasiune pentru Ashley Wilkes și de iubire tumultuoasă cu Rhett Butler a captivat generații de cititori.',
            'Un roman grandios despre pierdere, perseverență și puterea de a merge mai departe.'
        ]
    },
    'ratiune-si-simtire': {
        title: 'Rațiune și Simțire',
        author: 'Jane Austen',
        genre: 'Romantism',
        genreKey: 'romantism',
        color: '3c544e',
        description: [
            'Povestea surorilor Elinor și Marianne Dashwood, care reprezintă cele două fețe ale naturii umane: rațiunea și sentimentul.',
            'După moartea tatălui lor, cele două trebuie să navigheze complexitățile sociale și ale inimii, fiecare în stilul ei unic.',
            'Un roman plin de farmec, cu ironie subtilă și observații sociale pătrunzătoare.'
        ]
    },

    /* ---- Detectiv ---- */
    'sherlock-holmes': {
        title: 'Sherlock Holmes',
        author: 'Arthur Conan Doyle',
        genre: 'Detectiv',
        genreKey: 'detectiv',
        color: '3c544e',
        description: [
            'Cel mai celebru detectiv din istoria literaturii, Sherlock Holmes, locuiește la 221B Baker Street împreună cu loialul său prieten, doctorul Watson.',
            'Cu un intelect supraomenesc și o capacitate de deducție uimitoare, Holmes rezolvă cele mai enigmatice cazuri ale Londrei victoriene.',
            'O colecție de aventuri captivante care au definit genul detectiv modern.'
        ]
    },
    'zece-negri-mititei': {
        title: 'Zece negri mititei',
        author: 'Agatha Christie',
        genre: 'Detectiv',
        genreKey: 'detectiv',
        color: '1a3622',
        description: [
            'Zece străini sunt invitați pe o insulă izolată de un gazdă misterioasă. Unul câte unul, oaspeții sunt uciși conform versurilor unei vechi cântece populare.',
            'Suspansul crește pe măsură ce supraviețuitorii încearcă să descopere cine se ascunde printre ei.',
            'Cel mai vândut roman polițist din toate timpurile și o capodoperă a suspansului.'
        ]
    },
    'crima-din-orient-expres': {
        title: 'Crima din Orient Expres',
        author: 'Agatha Christie',
        genre: 'Detectiv',
        genreKey: 'detectiv',
        color: '800020',
        description: [
            'Hercule Poirot călătorește cu legendarul Orient Expres, când trenul este blocat de o avalanșă de zăpadă. În dimineața următoare, un pasager este găsit mort.',
            'Fiecare pasager pare să aibă un alibi, dar și un motiv. Poirot trebuie să dezlege misterul într-un spațiu închis.',
            'Un roman emblematic cu un final surprinzător care a șocat cititorii de generații.'
        ]
    },
    'fata-cu-un-dragon-tatuat': {
        title: 'Fata cu un dragon tatuat',
        author: 'Stieg Larsson',
        genre: 'Detectiv',
        genreKey: 'detectiv',
        color: '2f2a40',
        description: [
            'Jurnalistul Mikael Blomkvist și hackera genială Lisbeth Salander investighează dispariția misterioasă a unei tinere din familia Vanger, care a avut loc cu 40 de ani în urmă.',
            'Un thriller care dezvăluie secrete înfricoșătoare din inima familiei suedeze aparent respectabile.',
            'O operă modernă de suspans care a redefinit genul thriller scandinav.'
        ]
    },
    'omul-de-zapada': {
        title: 'Omul de zăpadă',
        author: 'Jo Nesbø',
        genre: 'Detectiv',
        genreKey: 'detectiv',
        color: '61403b',
        description: [
            'Detectivul Harry Hole urmărește un ucigaș în serie care își anunță crimele prin omuleți de zăpadă sinistri.',
            'Pe fundalul iernilor geroase ale Norvegiei, Harry trebuie să rezolve cel mai complex caz al carierei sale.',
            'Un thriller nordic glacial, plin de suspans și răsturnări de situație.'
        ]
    },

    /* ---- Fantezie ---- */
    'stapanul-inelelor': {
        title: 'Stăpânul Inelelor',
        author: 'J.R.R. Tolkien',
        genre: 'Fantezie',
        genreKey: 'fantezie',
        color: '1a3622',
        description: [
            'O aventură epică în Pământul de Mijloc, unde micul hobbit Frodo Baggins primește misiunea de a distruge Inelul Puterii în focurile Muntelui Doom.',
            'Însoțit de Frăția Inelului, Frodo călătorește prin tărâmuri periculoase, învățând că și cele mai mici ființe pot schimba cursul lumii.',
            'Capodopera absolută a literaturii fantasy, care a creat un întreg univers mitologic.'
        ]
    },
    'harry-potter': {
        title: 'Harry Potter',
        author: 'J.K. Rowling',
        genre: 'Fantezie',
        genreKey: 'fantezie',
        color: '61403b',
        description: [
            'Harry Potter, un băiat orfan care locuiește sub scara familiei Dursley, descoperă în ziua în care împlinește 11 ani că este un vrăjitor.',
            'La Școala de Magie și Vrăjitorie Hogwarts, Harry găsește prieteni adevărați, descoperă lumea magică și înfruntă amenințarea lordului Voldemort.',
            'O serie care a transformat o generație întreagă de cititori, plină de magie, prietenie și curaj.'
        ]
    },
    'cronicile-din-narnia': {
        title: 'Cronicile din Narnia',
        author: 'C.S. Lewis',
        genre: 'Fantezie',
        genreKey: 'fantezie',
        color: '800020',
        description: [
            'Patru frați descoperă un dulap magic care îi transportă în tărâmul fermecat al Narniei, o lume aflată sub blestemul iernii eterne a Vrăjitoarei Albe.',
            'Cu ajutorul maiestuosului leu Aslan, copiii devin regii și reginele unei lumi în care animalele vorbesc și magia e pretutindeni.',
            'O serie fantasy clasică, plină de alegorii și imagini care fascinează cititorii de orice vârstă.'
        ]
    },
    'urzeala-tronurilor': {
        title: 'Urzeala Tronurilor',
        author: 'George R.R. Martin',
        genre: 'Fantezie',
        genreKey: 'fantezie',
        color: '7b6b8f',
        description: [
            'În cele Șapte Regate ale Westerosului, familii nobile se luptă pentru Tronul de Fier în jocuri de putere neiertătoare.',
            'De la zidurile înghețate ale Nordului la palatele fierbinți ale Sudului, un conflict epic se desfășoară pe fondul revenirii unei amenințări antice.',
            'O saga fantasy politică cu personaje complexe, unde nimeni nu este în siguranță și onoarea poate fi mai periculoasă decât trădarea.'
        ]
    },

    /* ---- Științifico-fantastic ---- */
    'dune': {
        title: 'Dune',
        author: 'Frank Herbert',
        genre: 'Științifico-fantastic',
        genreKey: 'sf',
        color: '3c544e',
        description: [
            'Pe planeta deșertică Arrakis, tânărul Paul Atreides este prins într-o conspirație galactică legată de cea mai valoroasă substanță din univers: mirodenia.',
            'Între politică interplanetară, războinici Fremen și viermi de nisip colosali, Paul își descoperă destinul extraordinar.',
            'O capodoperă a genului SF, care îmbină ecologia, religia și filozofia politică într-o aventură grandioasă.'
        ]
    },
    'fundatia': {
        title: 'Fundația',
        author: 'Isaac Asimov',
        genre: 'Științifico-fantastic',
        genreKey: 'sf',
        color: '7b6b8f',
        description: [
            'Matematicianul Hari Seldon prezice căderea iminentă a Imperiului Galactic și creează Fundația pentru a preserva cunoașterea umană.',
            'De-a lungul secolelor, Fundația navighează crize existențiale folosind știința și cunoașterea într-un univers aflat în declin.',
            'Seria care a definit space opera modernă și a inspirat generații de oameni de știință.'
        ]
    },
    '1984': {
        title: '1984',
        author: 'George Orwell',
        genre: 'Științifico-fantastic',
        genreKey: 'sf',
        color: '2f2a40',
        description: [
            'Într-o lume a supravegherii totale, Winston Smith lucrează la Ministerul Adevărului, unde rescrie istoria conform nevoilor Partidului.',
            'Sub privirea atotștiutoare a Fratelui cel Mare, Winston îndrăznește să gândească liber și să iubească — cele mai mari crime din Oceania.',
            'O distopie profetică și tulburătoare care rămâne la fel de relevantă în era digitală.'
        ]
    },
    'fahrenheit-451': {
        title: 'Fahrenheit 451',
        author: 'Ray Bradbury',
        genre: 'Științifico-fantastic',
        genreKey: 'sf',
        color: '1a3622',
        description: [
            'Într-o societate viitoare, pompierul Guy Montag are sarcina de a arde cărțile — obiectele interzise ale lumii.',
            '451°F este temperatura la care hârtia ia foc. Dar o întâlnire neașteptată îl face pe Montag să se întrebe ce se află, de fapt, între copertele cărților pe care le distruge.',
            'O pledoarie arzătoare pentru libertatea gândirii și puterea cuvântului scris.'
        ]
    },
    'martianul': {
        title: 'Marțianul',
        author: 'Andy Weir',
        genre: 'Științifico-fantastic',
        genreKey: 'sf',
        color: '800020',
        description: [
            'Astronautul Mark Watney rămâne blocat singur pe Marte după ce echipajul său e forțat să evacueze planeta.',
            'Cu resurse limitate și fără nicio posibilitate de comunicare cu Pământul, Mark trebuie să-și folosească ingeniozitatea pentru a supraviețui pe o planetă ostilă.',
            'O aventură de supraviețuire captivantă, plină de umor și știință autentică.'
        ]
    },

    /* ---- Aventură ---- */
    'contele-de-monte-cristo': {
        title: 'Contele de Monte Cristo',
        author: 'Alexandre Dumas',
        genre: 'Aventură',
        genreKey: 'aventura',
        color: '61403b',
        description: [
            'Edmond Dantès, un tânăr marinar nevinovat, este aruncat în închisoarea de pe Insula If din cauza unei conspirații a invidioșilor.',
            'După 14 ani de captivitate, evadează, descoperă o comoară imensă și revine ca enigmaticul Conte de Monte Cristo pentru a-și răzbuna.',
            'Cel mai grandios roman de aventuri și răzbunare din literatura universală.'
        ]
    },
    'insula-comorilor': {
        title: 'Insula Comorilor',
        author: 'Robert Louis Stevenson',
        genre: 'Aventură',
        genreKey: 'aventura',
        color: '1a3622',
        description: [
            'Tânărul Jim Hawkins descoperă harta unei comori legendare și pornește într-o călătorie pe mare plină de pericole.',
            'Alături de doctorul Livesey și cavalerul Trelawney, Jim se confruntă cu trădarea charismaticului pirat Long John Silver.',
            'Aventura supremă a literaturii pentru tineri, care a definit imaginea pirateriei în cultura populară.'
        ]
    },
    'tom-sawyer': {
        title: 'Tom Sawyer',
        author: 'Mark Twain',
        genre: 'Aventură',
        genreKey: 'aventura',
        color: '7b6b8f',
        description: [
            'Tom Sawyer este un băiat plin de viață din orășelul St. Petersburg, de pe malul Mississippi, care transformă fiecare zi într-o aventură.',
            'De la vopsirea gardului, la căutarea de comori și explorarea peșterilor, Tom și prietenul său Huckleberry Finn trăiesc aventuri de neuitat.',
            'Un clasic incontestabil al literaturii americane, plin de umor și nostalgie.'
        ]
    },
    'cei-trei-muschetari': {
        title: 'Cei trei mușchetari',
        author: 'Alexandre Dumas',
        genre: 'Aventură',
        genreKey: 'aventura',
        color: '3c544e',
        description: [
            'Tânărul gascon d\'Artagnan sosește la Paris cu visul de a deveni muschetar al regelui. Acolo îi întâlnește pe Athos, Porthos și Aramis.',
            '„Unul pentru toți și toți pentru unul!" — împreună, cei patru prieteni desfășoară intrigi și dueluri în slujba regelui Franței.',
            'O aventură nemuritoare despre prietenie, onoare și curaj în Franța secolului al XVII-lea.'
        ]
    },

    /* ---- Groază ---- */
    'dracula': {
        title: 'Dracula',
        author: 'Bram Stoker',
        genre: 'Groază',
        genreKey: 'groaza',
        color: '800020',
        description: [
            'Contele Dracula, un vampir vechi de secole din Transilvania, pune la cale mutarea în Anglia pentru a-și răspândi blestemul nemorții.',
            'Un grup de eroi conduși de profesorul Van Helsing îl urmăresc pe misteriosul conte într-o cursă contra timpului.',
            'Romanul care a creat mitul modern al vampirului și a inspirat nenumărate adaptări.'
        ]
    },
    'frankenstein': {
        title: 'Frankenstein',
        author: 'Mary Shelley',
        genre: 'Groază',
        genreKey: 'groaza',
        color: '2f2a40',
        description: [
            'Tânărul om de știință Victor Frankenstein reușește să creeze viață din materie moartă, dar rezultatul îl îngrozește.',
            'Creatura, abandonată de creatorul său, caută înțelegere și acceptare într-o lume care o respinge cu groază.',
            'Primul roman SF din istorie și o meditație profundă asupra limitelor științei și responsabilității umane.'
        ]
    },
    'it': {
        title: 'IT',
        author: 'Stephen King',
        genre: 'Groază',
        genreKey: 'groaza',
        color: '1a3622',
        description: [
            'În orășelul Derry, Maine, o entitate malefică se trezește la fiecare 27 de ani, luând chipul clovnului Pennywise pentru a vâna copiii.',
            'Un grup de prieteni, „Clubul Fraierilor", trebuie să înfrunte cel mai mare coșmar al lor, atât ca tineri, cât și ca adulți.',
            'O operă monumentală despre frică, prietenie și puterea amintirilor din copilărie.'
        ]
    },
    'stralucirea': {
        title: 'Strălucirea',
        author: 'Stephen King',
        genre: 'Groază',
        genreKey: 'groaza',
        color: '3c544e',
        description: [
            'Jack Torrance acceptă postul de îngrijitor al Hotelului Overlook pe durata iernii, izolat cu soția și fiul său cu abilități paranormale.',
            'Pe măsură ce iarna se instalează, hotelul dezvăluie spirite malefice care manipulează mintea fragiliă a lui Jack.',
            'Un roman terifiant despre nebunie, familie și locurile care nu vor să fie uitate.'
        ]
    },

    /* ---- Psihologie ---- */
    'gandire-rapida': {
        title: 'Gândire rapidă, gândire lentă',
        author: 'Daniel Kahneman',
        genre: 'Psihologie',
        genreKey: 'psihologie',
        color: '1a3622',
        description: [
            'Laureatul Nobel Daniel Kahneman dezvăluie cele două sisteme care ne guvernează gândirea: Sistemul 1 (rapid și intuitiv) și Sistemul 2 (lent și deliberat).',
            'De la iluzii cognitive la erori sistematice în luarea deciziilor, această carte schimbă modul în care înțelegem propria minte.',
            'O lucrare fundamentală care a revoluționat psihologia și economia comportamentală.'
        ]
    },
    'omul-in-cautarea-sensului': {
        title: 'Omul în căutarea sensului vieții',
        author: 'Viktor Frankl',
        genre: 'Psihologie',
        genreKey: 'psihologie',
        color: '61403b',
        description: [
            'Viktor Frankl, supraviețuitor al lagărelor de concentrare naziste, descrie experiențele sale și dezvoltă logoterapia — terapia prin sens.',
            'Chiar și în cele mai extreme condiții de suferință, omul poate găsi un sens al vieții, ceea ce îi oferă puterea de a merge mai departe.',
            'Una dintre cele mai influente cărți ale secolului XX, tradusă în peste 30 de limbi.'
        ]
    },
    'inteligenta-emotionala': {
        title: 'Inteligența emoțională',
        author: 'Daniel Goleman',
        genre: 'Psihologie',
        genreKey: 'psihologie',
        color: '7b6b8f',
        description: [
            'Daniel Goleman argumentează că inteligența emoțională (EQ) poate fi mai importantă decât coeficientul de inteligență (IQ) în determinarea succesului.',
            'De la autocunoaștere și autoreglare la empatie și abilități sociale, cartea explorează toate fațetele inteligenței emoționale.',
            'O carte care a schimbat paradigma despre ce înseamnă cu adevărat să fii inteligent.'
        ]
    },
    'jocurile-noastre': {
        title: 'Jocurile noastre de zi cu zi',
        author: 'Eric Berne',
        genre: 'Psihologie',
        genreKey: 'psihologie',
        color: '800020',
        description: [
            'Eric Berne dezvăluie „jocurile" psihologice pe care oamenii le joacă inconștient în relațiile de zi cu zi.',
            'De la „De ce nu... Da, dar..." la „Dacă n-ai fi tu...", aceste tipare de comportament ascund nevoi emoționale profunde.',
            'O carte revoluționară în analiza tranzacțională care face psihologia accesibilă tuturor.'
        ]
    }
};


/* --- Genre Page Renderer --- */
(function () {
    const container = document.getElementById('books-container');
    const genreTitle = document.getElementById('genre-title');
    const backBtn = document.getElementById('back-button');

    if (!container || !genreTitle) return; // Not on genre page

    const params = new URLSearchParams(window.location.search);
    const genreKey = params.get('genre');
    const genre = GENRES[genreKey];

    if (!genre) {
        genreTitle.textContent = 'Gen necunoscut';
        container.innerHTML = '<p style="color: var(--color-text-muted); text-align: center; width: 100%;">Nu s-au găsit cărți pentru acest gen.</p>';
        return;
    }

    /* Update page metadata */
    document.title = genre.title + ' | Biblioteca Digitală';
    genreTitle.textContent = genre.title;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute('content', genre.description);

    /* Update aria-label */
    container.setAttribute('aria-label', 'Lista cărților de ' + genre.title.toLowerCase());

    /* Render book cards */
    genre.books.forEach(function (book) {
        const encodedTitle = encodeURIComponent(book.title);
        const card = document.createElement('a');
        card.href = 'book.html?id=' + book.id;
        card.className = 'book-card';

        card.innerHTML =
            '<img src="images/' + book.id + '.jpg" alt="Coperta cărții ' + book.title + '" class="book-cover" onerror="this.src=\'https://via.placeholder.com/220x330/4a2e2b/e9d5b9?text=Fara+Poza\'">' +
            '<article class="book-info">' +
            '<h3>' + book.title + '</h3>' +
            '<p>' + book.author + '</p>' +
            '</article>';

        container.appendChild(card);
    });
})();


/* --- Book Page Renderer --- */
(function () {
    const detailsContainer = document.getElementById('book-details-container');
    if (!detailsContainer) return; // Not on book page

    const params = new URLSearchParams(window.location.search);
    const bookId = params.get('id');
    const book = BOOKS[bookId];

    if (!book) {
        detailsContainer.innerHTML =
            '<p style="color: var(--color-text-muted); text-align: center; width: 100%; font-size: 1.3rem; padding: 4rem 0;">' +
            'Cartea nu a fost găsită.</p>' +
            '<div class="book-actions" style="text-align: center;"><a href="library.html" class="btn">Înapoi la bibliotecă</a></div>';
        return;
    }

    /* Update page metadata */
    document.title = book.title + ' | Biblioteca Digitală';
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute('content', 'Pagina cărții ' + book.title + ' de ' + book.author + '.');

    const encodedTitle = encodeURIComponent(book.title);
    let descHTML = '';
    book.description.forEach(function (p) {
        descHTML += '<p>' + p + '</p>';
    });

    detailsContainer.innerHTML =
        '<img src="images/' + bookId + '.jpg" alt="Coperta completă ' + book.title + '" class="book-details-cover" onerror="this.src=\'https://via.placeholder.com/350x500/4a2e2b/e9d5b9?text=Fara+Poza\'">' +
        '<section class="book-details-info">' +
        '<h1>' + book.title + '</h1>' +
        '<p class="book-author">de ' + book.author + '</p>' +
        '<div class="book-genre">' + book.genre + '</div>' +
        '<div class="book-description">' + descHTML + '</div>' +
        '<div class="book-actions">' +
        '<a href="genre.html?genre=' + book.genreKey + '" class="btn">Înapoi la raft</a>' +
        '</div>' +
        '</section>';
})();
