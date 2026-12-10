(() => {
  const originalFetch = window.fetch.bind(window);
  const image = 'images/Avocadomad med æg, feta og kiwi.png';
  const common = {
    number: null,
    name: 'Surdejsbrød med avocado, æg, tomat, feta & kiwi',
    image,
    portion: '2 voksne + 2 små børn',
    active: 'ca. 15 min',
    total: 'ca. 15 min',
    freezer: 'Nej',
    tags: ['Næringstæt familieopskrift','surdejsbrød','avocado','æg','tomat','feta','kiwi','15 min'],
    description: 'Næringstæt familieopskrift med surdejsbrød, avocado, æg, tomat, feta og kiwi. Serveres dekonstrueret og alderssikkert til Sophia og Carlo.',
    ingredients: [
      '4 store skiver surdejsbrød, ca. 250–300 g',
      '5 æg',
      '2 modne avocadoer',
      '150 g cherrytomater',
      '40 g feta',
      '1 kiwi',
      '1–2 tsk frisk citronsaft',
      '10 g smør til stegning',
      'Frisk persille eller koriander, valgfrit',
      'Kun til de voksne: friskkværnet sort peber',
      'Kun til de voksne: chiliflager',
      'Kun til de voksne: evt. lidt ekstra jomfruolivenolie'
    ],
    steps: [
      'Avocado: Mos avocadoerne groft med citronsaft. Undlad salt.',
      'Tomat og kiwi: Halvér cherrytomaterne til de voksne. Skær børnenes tomater i små, alderssikre stykker. De kan eventuelt steges kort, så de bliver blødere. Skræl kiwi og skær den i små stykker til servering ved siden af.',
      'Æg: Steg æggene i smør ved middel-lav varme. Voksne får spejlæg med ønsket konsistens. Børnenes æg gennemtilberedes, men holdes bløde og saftige.',
      'Surdejsbrød: Rist voksenportionerne let sprøde. Børnenes brød serveres blødt eller kun ganske let ristet. Fjern meget hård skorpe efter behov.',
      'Avocado-æggecreme til børnene: Hak eller mos noget af det gennemtilberedte æg og bland med avocado til en blød creme.',
      'Voksenservering: Fordel avocado på surdejsbrødet. Top med cherrytomater, spejlæg, smuldret feta og persille/koriander. De voksne kan tilføje sort peber, chiliflager og eventuelt lidt ekstra jomfruolivenolie.'
    ],
    taste: 'De voksne kan afslutte med friskkværnet sort peber, chiliflager og eventuelt lidt ekstra jomfruolivenolie. Der tilsættes ikke ekstra salt.',
    child: 'Sophia og Carlo får retten dekonstrueret: blødt surdejsbrød i passende stykker, avocado-æggecreme, små stykker blød tomat, en lille mængde smuldret feta og kiwi ved siden af. Undgå chiliflager og ekstra salt. Børnenes æg gennemtilberedes, men holdes bløde og saftige.',
    tip: 'Børnenes brød kan serveres helt blødt eller kun ganske let ristet. Fjern meget hård skorpe efter behov.',
    why: [
      'Protein: Æg giver protein.',
      'Energi/stivelse: Surdejsbrød giver en tydelig energikilde.',
      'Fedt: Avocado og æg bidrager med fedt; de voksne kan eventuelt supplere med ekstra jomfruolivenolie.',
      'Frugt og grønt: Tomat, avocado og kiwi giver variation.',
      'C-vitamin: Især kiwi og tomat bidrager med C-vitamin.'
    ]
  };
  const breakfast = {...common, id:'morgenmad-surdejsbroed-avocado-aeg-tomat-feta-kiwi', category:'Morgenmad'};
  const lunch = {...common, id:'frokost-surdejsbroed-avocado-aeg-tomat-feta-kiwi', category:'Frokost'};
  const family = common.ingredients.slice();
  const adult = ['1 stor skive surdejsbrød, ca. 75 g','2 æg','1/2 moden avocado','50 g cherrytomater','15 g feta','1/2 kiwi','1/2–1 tsk frisk citronsaft','5 g smør til stegning','Frisk persille eller koriander, valgfrit','Friskkværnet sort peber','Chiliflager','Evt. lidt ekstra jomfruolivenolie'];
  const kids2 = ['2 mindre stykker blødt surdejsbrød, ca. 100–125 g i alt','1 æg','1 moden avocado','50 g cherrytomater','10 g feta','1/2 kiwi','1/2 tsk frisk citronsaft','5 g smør til stegning'];
  window.fetch = async (...args) => {
    const response = await originalFetch(...args);
    const url = String(args[0] instanceof Request ? args[0].url : args[0]);
    if (url.includes('recipes.json')) {
      const data = await response.clone().json();
      if (!data.some(r => r.id === breakfast.id)) data.push(breakfast);
      // One visible recipe card only; retain lunch portion data for older saved plans.
      return new Response(JSON.stringify(data), {status:response.status, statusText:response.statusText, headers:{'Content-Type':'application/json'}});
    }
    if (url.includes('portions-v3.json')) {
      const data = await response.clone().json();
      data[breakfast.id] = {name:common.name, adult, kids2, family};
      data[lunch.id] = {name:common.name, adult, kids2, family};
      return new Response(JSON.stringify(data), {status:response.status, statusText:response.statusText, headers:{'Content-Type':'application/json'}});
    }
    return response;
  };
})();
// Det Barnemad – første kontrollerede import. Originale batchmængder, separate sundhedstweaks.
(()=>{const imported=[
  {
    "id": "det-barnemad-27",
    "name": "Rødbedeboller · Det Barnemad",
    "source": "Det Barnemad – Ophelia Thomhav",
    "sourcePage": 27,
    "category": "Mellemmåltider",
    "number": null,
    "image": null,
    "portion": "Original batch: 12 boller",
    "active": "ca. 15 min",
    "total": "1 t 30 min – 2 t",
    "freezer": "2–3 mdr.",
    "tags": [
      "Det Barnemad",
      "Bagværk",
      "batch"
    ],
    "description": "Kilde: Det Barnemad – Ophelia Thomhav, side 27.",
    "ingredients": [
      "185 g rå rødbede",
      "300 g vand",
      "325 g hvedemel",
      "30 g finvalsede havregryn",
      "3 spsk valgfri olie",
      "1 tsk fint salt (valgfrit)",
      "0,5 pk tørgær",
      "0,5 dl kerner (valgfrit)"
    ],
    "steps": [
      "Skræl og skær rødbederne i små tern; blend med vandet til fin puré.",
      "Rør resten af ingredienserne undtagen kernerne sammen til en klistret dej. Dæk til og hæv lunt i 1–1½ time.",
      "Tænd ovnen på 200 °C varmluft. Fordel dejen i 12 smurte muffinsforme; drys evt. kerner på.",
      "Bag 14–16 minutter."
    ],
    "taste": "Kostkompassets sundhedstweaks (valgfrie): Vælg ekstra jomfruolivenolie, udelad valgfrit salt til børnene, og server med æg eller hummus samt kiwi. Brug fintmalede kerner eller undlad dem.",
    "child": "Server bløde stykker; undgå hårde kerner og store mængder rødbede på én gang.",
    "tip": "Kilde: Det Barnemad, side 27. 2–3 dage i lukket beholder. Frys i små portioner. Fryser: 2–3 mdr.. Originalens batchmængder er bevaret.",
    "why": [
      "Havre og mel giver energi; rødbede giver grøntsagsvariation."
    ]
  },
  {
    "id": "det-barnemad-29",
    "name": "Den bedste banankage · Det Barnemad",
    "source": "Det Barnemad – Ophelia Thomhav",
    "sourcePage": 29,
    "category": "Mellemmåltider",
    "number": null,
    "image": null,
    "portion": "Original batch: 10 skiver",
    "active": "ca. 10 min",
    "total": "40 min",
    "freezer": "2–3 mdr.",
    "tags": [
      "Det Barnemad",
      "Bagværk",
      "batch"
    ],
    "description": "Kilde: Det Barnemad – Ophelia Thomhav, side 29.",
    "ingredients": [
      "3 modne bananer",
      "150 g hvedemel",
      "50 g rugmel",
      "80 g olie",
      "3 æg",
      "2 tsk bagepulver",
      "2 tsk vaniljesukker (valgfrit)",
      "1 dl friske blåbær (valgfrit)"
    ],
    "steps": [
      "Tænd ovnen på 180 °C varmluft.",
      "Mos bananerne og rør med de øvrige ingredienser undtagen blåbær.",
      "Hæld i en ca. 20 cm brødform med bagepapir og drys evt. blåbær over. Bag ca. 30 minutter."
    ],
    "taste": "Kostkompassets sundhedstweaks (valgfrie): Brug mild ekstra jomfruolivenolie eller smeltet smør. Undlad valgfrit vaniljesukker; behold æggene og rugmelet. Server evt. med naturel yoghurt.",
    "child": "Skær i bløde stykker og tryk hele blåbær flade. Undlad hele eller grofthakkede nødder.",
    "tip": "Kilde: Det Barnemad, side 29. 2–3 dage i køleskab; frys i skiver. Fryser: 2–3 mdr.. Originalens batchmængder er bevaret.",
    "why": [
      "Æg giver protein, rugmel bidrager med fibre, og banan giver sødme og energi."
    ]
  },
  {
    "id": "det-barnemad-30",
    "name": "Babyvenlige rugkiks · Det Barnemad",
    "source": "Det Barnemad – Ophelia Thomhav",
    "sourcePage": 30,
    "category": "Mellemmåltider",
    "number": null,
    "image": null,
    "portion": "Original batch: 60 kiks",
    "active": "ca. 20 min",
    "total": "ca. 1 t 35 min",
    "freezer": "2–3 mdr.",
    "tags": [
      "Det Barnemad",
      "Bagværk",
      "batch"
    ],
    "description": "Kilde: Det Barnemad – Ophelia Thomhav, side 30.",
    "ingredients": [
      "350 g hvedemel",
      "100 g grahamsmel",
      "100 g olivenolie",
      "0,5 pk tørgær",
      "170 g vand",
      "2 g fint salt (valgfrit)"
    ],
    "steps": [
      "Ælt ingredienserne til en ensartet dej. Dæk til og lad hvile 1 time i køleskab.",
      "Del dejen i to. Rul hver del til ca. 40 × 30 cm, ½ cm tyk, og skær 30 firkanter af hver.",
      "Bag på to plader ved 200 °C varmluft i 12–14 minutter."
    ],
    "taste": "Kostkompassets sundhedstweaks (valgfrie): Behold olivenolien, udelad salt og server med en blød bønne- eller æggecreme. Kanel eller oregano kan give smag.",
    "child": "Originalens kiks er sprøde: giv kun konsistens, som barnet sikkert kan håndtere; vælg evt. blødt brød i stedet.",
    "tip": "Kilde: Det Barnemad, side 30. 4–5 dage i lukket beholder. Fryser: 2–3 mdr.. Originalens batchmængder er bevaret.",
    "why": [
      "Fuldkornshvede og olivenolie giver fibre og fedt; kiksene er et supplement, ikke et helt måltid."
    ]
  },
  {
    "id": "det-barnemad-31",
    "name": "Havregrødsboller · Det Barnemad",
    "source": "Det Barnemad – Ophelia Thomhav",
    "sourcePage": 31,
    "category": "Morgenmad",
    "number": null,
    "image": null,
    "portion": "Original batch: 12 boller",
    "active": "ca. 15 min",
    "total": "ca. 1 t 35 min",
    "freezer": "3–4 mdr.",
    "tags": [
      "Det Barnemad",
      "Bagværk",
      "batch"
    ],
    "description": "Kilde: Det Barnemad – Ophelia Thomhav, side 31.",
    "ingredients": [
      "325 g cremet havregrød",
      "450 g hvedemel",
      "200 g grahamsmel",
      "300 g vand",
      "1 pk tørgær",
      "50 g smeltet smør",
      "2 spsk usødet æblemos (valgfrit)",
      "1,5 tsk fint salt (valgfrit)",
      "1,5 spsk sukker (valgfrit)",
      "1 æg (valgfrit, pensling)"
    ],
    "steps": [
      "Rør grøden sammen med mel, vand, gær, smør, æblemos og evt. salt og sukker i 2–3 minutter.",
      "Lad dejen hæve tildækket 1 time.",
      "Tænd ovnen på 200 °C varmluft. Form 12 boller med to skeer på to plader, pensl evt. med pisket æg.",
      "Bag 16–18 minutter."
    ],
    "taste": "Kostkompassets sundhedstweaks (valgfrie): Udelad det valgfrie sukker og reducer saltet. Brug korrekt nedkølede havregrødsrester. Server med æg, avocado og C-vitaminrig frugt.",
    "child": "Giv bløde stykker, fjern hård skorpe ved behov.",
    "tip": "Kilde: Det Barnemad, side 31. 3–4 dage i beholder; frys overskuddet. Fryser: 3–4 mdr.. Originalens batchmængder er bevaret.",
    "why": [
      "Havre og grahamsmel giver fuldkorn, og rester udnyttes."
    ]
  },
  {
    "id": "det-barnemad-33",
    "name": "Rødbedesnegle med ost · Det Barnemad",
    "source": "Det Barnemad – Ophelia Thomhav",
    "sourcePage": 33,
    "category": "Frokost",
    "number": null,
    "image": null,
    "portion": "Original batch: ca. 12–14 snegle",
    "active": "ca. 20 min",
    "total": "ca. 35 min med færdig dej",
    "freezer": "2–3 mdr.",
    "tags": [
      "Det Barnemad",
      "Bagværk",
      "batch"
    ],
    "description": "Kilde: Det Barnemad – Ophelia Thomhav, side 33.",
    "ingredients": [
      "1 stk fuldkornspizzadej",
      "250 g rå rødbede",
      "75 g BUKO pikantost",
      "125 g revet cheddar"
    ],
    "steps": [
      "Lav pizzadejen efter bogens side 56, eller brug færdig dej. Tænd ovnen på 200 °C varmluft.",
      "Skræl rødbederne (ca. 200 g uden skræl), skær i tern, kog 5–7 minutter til møre, afdryp og afkøl.",
      "Blend rødbederne og rør pikantosten i. Rul dejen til 30 × 40 cm og fordel 150 g creme samt revet ost.",
      "Rul sammen på langs, skær i 12–14 snegle og bag 10–12 minutter."
    ],
    "taste": "Kostkompassets sundhedstweaks (valgfrie): Brug fuldkornsdej og evt. en del naturel flødeost i stedet for pikantost for at mindske salt; server med bløde grøntsager eller frugt.",
    "child": "Skær i bløde små stykker; undgå ekstra salt.",
    "tip": "Kilde: Det Barnemad, side 33. 2–3 dage i køleskab; frys overskud. Eventuel overskydende creme kan bruges som smørelse. Fryser: 2–3 mdr.. Originalens batchmængder er bevaret.",
    "why": [
      "Fuldkornsdej giver energi og fibre, ost giver protein og calcium, rødbede giver variation."
    ]
  },
  {
    "id": "det-barnemad-34",
    "name": "Krydderkage · Det Barnemad",
    "source": "Det Barnemad – Ophelia Thomhav",
    "sourcePage": 34,
    "category": "Mellemmåltider",
    "number": null,
    "image": null,
    "portion": "Original batch: 10 portioner",
    "active": "ca. 15 min",
    "total": "ca. 50 min",
    "freezer": "2–3 mdr.",
    "tags": [
      "Det Barnemad",
      "Bagværk",
      "batch"
    ],
    "description": "Kilde: Det Barnemad – Ophelia Thomhav, side 34.",
    "ingredients": [
      "500 g moden banan",
      "4 æg",
      "80 g olie",
      "50 g grahamsmel",
      "200 g hvedemel",
      "2 tsk bagepulver",
      "3 tsk Ceylonkanel",
      "0,5 tsk stødt muskatnød (valgfrit)",
      "0,5 tsk stødt ingefær (valgfrit)",
      "50 g mandler (valgfrit)",
      "100 g rosiner (valgfrit)"
    ],
    "steps": [
      "Tænd ovnen på 200 °C varmluft. Mos banan og rør æg og olie i.",
      "Bland mel, bagepulver og krydderier i. Vend evt. fintmalede mandler og rosiner i.",
      "Hæld i en form på ca. 20 × 25 cm. Bag 10 minutter, dæk med stanniol og bag yderligere 15–20 minutter. Afkøl 10 minutter."
    ],
    "taste": "Kostkompassets sundhedstweaks (valgfrie): Brug ekstra jomfruolivenolie eller smør, mindre kanel efter smag og fintmalede mandler. Udelad rosiner til små børn eller brug kun lidt. Bogen gentager ingefær i ingredienslisten; her står den én gang.",
    "child": "Ingen hele nødder eller store seje rosiner; server bløde mundrette stykker.",
    "tip": "Kilde: Det Barnemad, side 34. 2–3 dage i køleskab; frys stykker. Fryser: 2–3 mdr.. Originalens batchmængder er bevaret.",
    "why": [
      "Æg og mandler bidrager med protein og fedt; banan giver energi og sødme."
    ]
  },
  {
    "id": "det-barnemad-35",
    "name": "Proteinboller · Det Barnemad",
    "source": "Det Barnemad – Ophelia Thomhav",
    "sourcePage": 35,
    "category": "Morgenmad",
    "number": null,
    "image": null,
    "portion": "Original batch: 20 boller",
    "active": "ca. 20 min",
    "total": "ca. 2 t 15 min – 2 t 40 min",
    "freezer": "2–3 mdr.",
    "tags": [
      "Det Barnemad",
      "Bagværk",
      "batch"
    ],
    "description": "Kilde: Det Barnemad – Ophelia Thomhav, side 35.",
    "ingredients": [
      "1 dåse kikærter inkl. væde",
      "550 g hvedemel",
      "50 g finvalsede havregryn",
      "80 g usødet æblemos",
      "170 g vand",
      "3 spsk olie",
      "2 tsk tørgær",
      "1,5 tsk fint salt (valgfrit)",
      "3 spsk birkes (valgfrit)"
    ],
    "steps": [
      "Blend kikærterne og væden til en glat masse. Tilsæt resten undtagen birkes.",
      "Ælt til en jævn dej og lad hæve tildækket 1½–2 timer.",
      "Tænd ovnen på 220 °C varmluft. Fordel dejen på bagepapir til ca. 30 × 35 cm. Pensl evt. med olie og drys birkes. Lav 3 snit på langs og 4 på tværs.",
      "Bag 18–20 minutter."
    ],
    "taste": "Kostkompassets sundhedstweaks (valgfrie): Vælg kikærter uden tilsat salt og ekstra jomfruolivenolie. Udelad valgfrit salt. Server med tomat eller kiwi for C-vitamin sammen med plantejernet.",
    "child": "Giv bløde stykker; undlad birkes efter behov.",
    "tip": "Kilde: Det Barnemad, side 35. 3–4 dage i beholder; frys i portionsposer. Fryser: 2–3 mdr.. Originalens batchmængder er bevaret.",
    "why": [
      "Kikærter bidrager med planteprotein og jern, og havre med fibre."
    ]
  }
];
const previous=window.fetch.bind(window);window.fetch=async(...args)=>{const response=await previous(...args);const url=String(args[0] instanceof Request?args[0].url:args[0]);if(url.includes('recipes.json')&&response.ok){const data=await response.clone().json();for(const r of imported)if(!data.some(x=>x.id===r.id))data.push(r);return new Response(JSON.stringify(data),{status:response.status,headers:{'Content-Type':'application/json'}})}return response;};})();

// Det Barnemad – resterende bagværk
(()=>{const imported=[
  {
    "id": "det-barnemad-37",
    "name": "Kanelgifler med abrikos · Det Barnemad",
    "source": "Det Barnemad – Ophelia Thomhav",
    "sourcePage": 37,
    "sourceCategory": "Bagværk",
    "category": "Mellemmåltider",
    "number": null,
    "image": null,
    "portion": "Original batch: 12 stk",
    "active": "ca. 15 min",
    "total": "ca. 35 min",
    "freezer": "2-3 mdr.",
    "tags": [
      "Det Barnemad",
      "Bagværk",
      "batch"
    ],
    "description": "Kilde: Det Barnemad – Ophelia Thomhav, side 37.",
    "ingredients": [
      "1 stk Butterdej",
      "1 dl Abrikosgrød, hjemmelavet",
      "1 tsk Kanel, Ceylon-kanel (ægte)",
      "0,5 dl Appelsinsaft (valgfri)"
    ],
    "steps": [
      "Start med at lave butterdejen, og rul den ud til cirka 40x30 cm. Du kan også bruge færdiglavet butterdej.",
      "Tænd ovnen på 160 grader varmluft.",
      "Bland abrikosgrød med kanel og friskpresset appelsinsaft, indtil massen er ensartet. Fordel blandingen jævnt på butterdejen, og rul den forsigtigt sammen som en roulade på langs. Du kan tilføje ekstra abrikosgrød, hvis du ønsker mere ”fyld” i kanelgiflerne. Skær rouladen i 12 små stykker, og placer dem på højkant på en bageplade med bagepapir. Pensl eventuelt med lidt af abrikosgrøden, og giv dem et let tryk med håndfladen, så de får form som på billedet.",
      "Bag kanelgiflerne i 16-18 minutter, eller indtil de er let gyldne. Lad dem køle af før servering."
    ],
    "taste": "Kostkompassets sundhedstweaks (valgfrie): Behold abrikosen som sødme; brug Ceylonkanel og server evt. med naturel yoghurt. Butterdej gør den til variation/hygge.",
    "child": "Server blødt og i mundrette stykker; undgå hele nødder, hårde kerner og seje stykker. ",
    "tip": "Kilde: Det Barnemad, side 37. Opbevaring ifølge bogen: 2-3 dage. Fryser: 2-3 mdr. Originalens batchmængder er bevaret. Tider er estimater.",
    "why": [
      "Behold abrikosen som sødme; brug Ceylonkanel og server evt. med naturel yoghurt. Butterdej gør den til variation/hygge."
    ]
  },
  {
    "id": "det-barnemad-39",
    "name": "Baconsnurrer med grønkål · Det Barnemad",
    "source": "Det Barnemad – Ophelia Thomhav",
    "sourcePage": 39,
    "sourceCategory": "Bagværk",
    "category": "Frokost",
    "number": null,
    "image": null,
    "portion": "Original batch: 10 stk",
    "active": "ca. 20 min",
    "total": "ca. 40 min",
    "freezer": "2-3 mdr.",
    "tags": [
      "Det Barnemad",
      "Bagværk",
      "batch"
    ],
    "description": "Kilde: Det Barnemad – Ophelia Thomhav, side 39.",
    "ingredients": [
      "1 stk Pizzadej, hjemmelavet",
      "200 g Bacon, tern (valgfri)",
      "75 g Grønkål, dansk, rå",
      "200 g Flødeost, neutral"
    ],
    "steps": [
      "Start med at lave pizzadejen. Du finder opskriften på den bedste pizzadej på side 56. Alternativt kan du bruge en rulle færdig pizzadej.",
      "Tænd ovnen på 175 grader varmluft.",
      "Steg baconternene på en pande, til de er gyldne uden at blive brændte. Tag dem af varmen, og kom dem i en skål. Tilsæt grønkål (frisk eller optøet) samt flødeost, og blend med en stavblender, til cremen får den ønskede konsistens – du kan lade nogle baconstykker forblive små for ekstra tekstur.",
      "Rul pizzadejen ud til en firkant på cirka 40x30 cm. Smør baconcremen jævnt ud over dejen, og skær den derefter i 10 strimler. Sno hver strimmel ved at dreje enderne modsat hinanden, og form til snurrer. Placer dem på en bageplade med bagepapir, og bag i 12-14 minutter, indtil de er gyldne."
    ],
    "taste": "Kostkompassets sundhedstweaks (valgfrie): Brug bogens alternativ med kogt/stegt kylling i stedet for bacon, og vælg fuldkornspizzadej for mere fibre.",
    "child": "Server blødt og i mundrette stykker; undgå hele nødder, hårde kerner og seje stykker. ",
    "tip": "Kilde: Det Barnemad, side 39. Opbevaring ifølge bogen: 2-3 dage. Fryser: 2-3 mdr. Originalens batchmængder er bevaret. Tider er estimater.",
    "why": [
      "Brug bogens alternativ med kogt/stegt kylling i stedet for bacon, og vælg fuldkornspizzadej for mere fibre."
    ]
  },
  {
    "id": "det-barnemad-41",
    "name": "Rugbrødsvafler med kanel · Det Barnemad",
    "source": "Det Barnemad – Ophelia Thomhav",
    "sourcePage": 41,
    "sourceCategory": "Bagværk",
    "category": "Morgenmad",
    "number": null,
    "image": null,
    "portion": "Original batch: 8 stk",
    "active": "ca. 20 min",
    "total": "ca. 25 min",
    "freezer": "2-3 mdr.",
    "tags": [
      "Det Barnemad",
      "Bagværk",
      "batch"
    ],
    "description": "Kilde: Det Barnemad – Ophelia Thomhav, side 41.",
    "ingredients": [
      "200 g Rugbrød",
      "160 g Banan, moden",
      "2 stk Æg",
      "50 g Havremel (valgfri)",
      "50 g Vand",
      "1 stk Bagepulver",
      "1 tsk Kanel, Ceylon-kanel (ægte) (valgfri)"
    ],
    "steps": [
      "Smuldr rugbrød fint i en skål, og tilsæt de øvrige ingredienser, indtil du får en ensartet dej. Du kan bytte havremel ud med hvedemel, grahamsmel eller majsmel.",
      "For at opnå de bedste vafler i et vaffeljern, er det vigtigt at forvarme jernet grundigt, inden du begynder at bage. Smør vaffeljernet let med smør eller olie, selvom det er non-stick, så vaflerne slipper nemt og får en sprød overflade.",
      "Fyld jernet jævnt med dej, men undgå at overfylde, så dejen ikke flyder ud. Vent, indtil dampen næsten er forsvundet, før du åbner jernet – det er tegn på, at vaflen er sprød og færdigbagt.",
      "OBS! Til børn under 12 måneder anbefales det at blende rugbrødet sammen med æg og banan ved hjælp af en stavblender eller minihakker, da små børns maver ikke tåler hele kerner. Læs mere om kerner på side 18."
    ],
    "taste": "Kostkompassets sundhedstweaks (valgfrie): Brug rugbrød uden hele hårde kerner, og server med kiwi eller bær. Bogen angiver 1 stk bagepulver; kontrollér mængden, inden du bager.",
    "child": "Server blødt og i mundrette stykker; undgå hele nødder, hårde kerner og seje stykker. ",
    "tip": "Kilde: Det Barnemad, side 41. Opbevaring ifølge bogen: 2-3 dage. Fryser: 2-3 mdr. Originalens batchmængder er bevaret. Tider er estimater.",
    "why": [
      "Brug rugbrød uden hele hårde kerner, og server med kiwi eller bær. Bogen angiver 1 stk bagepulver; kontrollér mængden, inden du bager."
    ]
  },
  {
    "id": "det-barnemad-43",
    "name": "Miniboller med havregrød · Det Barnemad",
    "source": "Det Barnemad – Ophelia Thomhav",
    "sourcePage": 43,
    "sourceCategory": "Bagværk",
    "category": "Morgenmad",
    "number": null,
    "image": null,
    "portion": "Original batch: 6 stk",
    "active": "ca. 10 min",
    "total": "ca. 30 min",
    "freezer": "2-3 mdr.",
    "tags": [
      "Det Barnemad",
      "Bagværk",
      "batch"
    ],
    "description": "Kilde: Det Barnemad – Ophelia Thomhav, side 43.",
    "ingredients": [
      "1,5 dl Havregrød",
      "1 dl Hvedemel",
      "1 stk Æg",
      "2 spsk Vand",
      "1 tsk Bagepulver"
    ],
    "steps": [
      "Tænd ovnen på 180 grader varmluft.",
      "Bland alle ingredienserne grundigt sammen i en skål. Jeg anbefaler at bruge en forholdsvis fast havregrød. Hvis din grød virker meget flydende, kan du udelade vandet fra opskriften.",
      "Dejen skal være klæbrig, men ikke alt for tynd.",
      "Lav bollerne ved at placere 6 ”klatter” af 1,5 spsk dej pr. bolle på en bageplade med bagepapir.",
      "Bag bollerne i ca. 16-18 minutter.",
      "For ekstra smag kan du tilsætte et strejf af kardemomme, kanel, vaniljesukker eller muskatnød til dejen."
    ],
    "taste": "Kostkompassets sundhedstweaks (valgfrie): Brug afkølede havregrødsrester, og server med æg eller avocado og frugt.",
    "child": "Server blødt og i mundrette stykker; undgå hele nødder, hårde kerner og seje stykker. ",
    "tip": "Kilde: Det Barnemad, side 43. Opbevaring ifølge bogen: 2-3 dage. Fryser: 2-3 mdr. Originalens batchmængder er bevaret. Tider er estimater.",
    "why": [
      "Brug afkølede havregrødsrester, og server med æg eller avocado og frugt."
    ]
  },
  {
    "id": "det-barnemad-45",
    "name": "Bondebrød · Det Barnemad",
    "source": "Det Barnemad – Ophelia Thomhav",
    "sourcePage": 45,
    "sourceCategory": "Bagværk",
    "category": "Frokost",
    "number": null,
    "image": null,
    "portion": "Original batch: 16 skiver",
    "active": "ca. 10 min",
    "total": "ca. 570 min",
    "freezer": "5-6 mdr.",
    "tags": [
      "Det Barnemad",
      "Bagværk",
      "batch"
    ],
    "description": "Kilde: Det Barnemad – Ophelia Thomhav, side 45.",
    "ingredients": [
      "135 g Hvedemel",
      "230 g Rugmel",
      "180 g Æblemos, usødet",
      "225 g Vand",
      "0,5 tsk Salt, fint",
      "1 tsk Tørgær",
      "2 spsk Citronsaft, friskpresset (valgfri)"
    ],
    "steps": [
      "Rør alle ingredienserne sammen i en stor skå til dejen er glat og jævn. Du kan bruge en røremaskine, en elpisker eller blot en stor ske. Du kan erstatte tørgær med 25 g frisk gær, som du opløser i vandet, inden det kommes i skålen.",
      "Kom bagepapir i en brødform med på 25-30 cm, og hæld dejen heri. Lad den hæve tildækket 7-8 timer i køleskabet.",
      "Tænd ovnen på 180 grader over- og undervarme, og bag brødet i 1 time og 15 minutter.",
      "Jeg anbefaler, at du tilsætter den lille mængde salt, som opskriften angiver, selvom brødet også kan bages uden."
    ],
    "taste": "Kostkompassets sundhedstweaks (valgfrie): Behold rugmelet, begræns salt og smør med æg, hummus eller avocado. Server C-vitaminrig frugt.",
    "child": "Server blødt og i mundrette stykker; undgå hele nødder, hårde kerner og seje stykker. ",
    "tip": "Kilde: Det Barnemad, side 45. Opbevaring ifølge bogen: 4-5 dage. Fryser: 5-6 mdr. Originalens batchmængder er bevaret. Tider er estimater.",
    "why": [
      "Behold rugmelet, begræns salt og smør med æg, hummus eller avocado. Server C-vitaminrig frugt."
    ]
  },
  {
    "id": "det-barnemad-47",
    "name": "Rødkålsboller · Det Barnemad",
    "source": "Det Barnemad – Ophelia Thomhav",
    "sourcePage": 47,
    "sourceCategory": "Bagværk",
    "category": "Frokost",
    "number": null,
    "image": null,
    "portion": "Original batch: 15 stk",
    "active": "ca. 20 min",
    "total": "ca. 110 min",
    "freezer": "2-3 mdr.",
    "tags": [
      "Det Barnemad",
      "Bagværk",
      "batch"
    ],
    "description": "Kilde: Det Barnemad – Ophelia Thomhav, side 47.",
    "ingredients": [
      "450 g Rødkål, rå",
      "550 g Vand, lunkent",
      "70 g Havregryn, finvalsede",
      "1 pk Tørgær",
      "150 g Grahamsmel, fuldkornshvedemel",
      "550 g Hvedemel",
      "1 tsk Salt, fint (valgfri)",
      "1 tsk Løgpulver (valgfri)",
      "1 tsk Spidskommen, stødt (valgfri)"
    ],
    "steps": [
      "Snit rødkålen groft, og kom den i en blender sammen med lunkent vand og havregryn. Hvis du foretrækker at bruge frisk gær, skal du bruge 35 g, som opløses i vandet før det kommes i blenderen. Blend, indtil du får en jævn og glat masse.",
      "Hæld derefter blandingen over i en stor skål, og tilsæt de resterende ingredienser. Rør dejen sammen med en ske.",
      "Dæk skålen med et viskestykke, og lad dejen hæve et lunt sted i cirka 1 time.",
      "Tænd ovnen på 200 grader varmluft.",
      "Beklæd to bageplader med bagepapir, og brug en ske til at fordele 2-3 spsk dej per bolle på pladerne. Top evt. med sesam eller birkes.",
      "Bag bollerne i cirka 25-30 minutter, indtil de er sprøde og gennembagte.",
      "Bollerne vil være mere fugtige end traditionelle boller uden grøntsager. Det er ikke en fejl, men den konsistens, de skal have."
    ],
    "taste": "Kostkompassets sundhedstweaks (valgfrie): Udelad valgfrit salt, og server bollerne med æg, fisk eller bønnecreme.",
    "child": "Server blødt og i mundrette stykker; undgå hele nødder, hårde kerner og seje stykker. ",
    "tip": "Kilde: Det Barnemad, side 47. Opbevaring ifølge bogen: 2-3 dage. Fryser: 2-3 mdr. Originalens batchmængder er bevaret. Tider er estimater.",
    "why": [
      "Udelad valgfrit salt, og server bollerne med æg, fisk eller bønnecreme."
    ]
  },
  {
    "id": "det-barnemad-49",
    "name": "Laksepakker med broccoli · Det Barnemad",
    "source": "Det Barnemad – Ophelia Thomhav",
    "sourcePage": 49,
    "sourceCategory": "Bagværk",
    "category": "Frokost",
    "number": null,
    "image": null,
    "portion": "Original batch: 4 stk",
    "active": "ca. 20 min",
    "total": "ca. 40 min",
    "freezer": "2-3 mdr.",
    "tags": [
      "Det Barnemad",
      "Bagværk",
      "batch"
    ],
    "description": "Kilde: Det Barnemad – Ophelia Thomhav, side 49.",
    "ingredients": [
      "1 stk Fuldkornspizzadej, hjemmelavet",
      "175 g Broccoli, kogt",
      "125 g Laks, varmrøget",
      "100 g Pikantost, BUKO",
      "1,5 tsk Dild, tørret (valgfri)"
    ],
    "steps": [
      "Lav en lækker og nem pizzadej. Mens dejen hæver, kan du forberede resten af ingredienserne til opskriften.",
      "Tænd ovnen på 200 grader varmluft.",
      "Mos den kogte broccoli i en skål, eller blend den med en stavblender, hvis du ønsker en glattere konsistens. Tilsæt tørret dild og flødeost, og rør det godt sammen.",
      "Rul pizzadejen ud på et meldrysset bord til en firkant på 30x40 cm. Del dejen i 8 lige store stykker. Fordel broccolicremen på fire af dejstykkerne, men undgå kanterne. Skær laksen i små stykker, og fordel dem ovenpå cremen.",
      "Læg de resterende dejstykker over fyldet, og luk kanterne ved at trykke dem sammen med fingrene eller en gaffel. Lav små riller i toppen, så dampen kan slippe ud. Pensl dejen med lidt olie, og læg pakkerne på en bageplade med bagepapir.",
      "Bag i 15-16 minutter, indtil de er sprøde og gyldne."
    ],
    "taste": "Kostkompassets sundhedstweaks (valgfrie): Brug gerne frisk tilberedt laks frem for røget laks for mindre salt; behold broccoli og fuldkorn. Fjern alle fiskeben.",
    "child": "Server blødt og i mundrette stykker; undgå hele nødder, hårde kerner og seje stykker. ",
    "tip": "Kilde: Det Barnemad, side 49. Opbevaring ifølge bogen: 2-3 dage. Fryser: 2-3 mdr. Originalens batchmængder er bevaret. Tider er estimater.",
    "why": [
      "Brug gerne frisk tilberedt laks frem for røget laks for mindre salt; behold broccoli og fuldkorn. Fjern alle fiskeben."
    ]
  },
  {
    "id": "det-barnemad-50",
    "name": "Majsbrød · Det Barnemad",
    "source": "Det Barnemad – Ophelia Thomhav",
    "sourcePage": 50,
    "sourceCategory": "Bagværk",
    "category": "Mellemmåltider",
    "number": null,
    "image": null,
    "portion": "Original batch: 8 personer",
    "active": "ca. 10 min",
    "total": "ca. 40 min",
    "freezer": "2-3 mdr.",
    "tags": [
      "Det Barnemad",
      "Bagværk",
      "batch"
    ],
    "description": "Kilde: Det Barnemad – Ophelia Thomhav, side 50.",
    "ingredients": [
      "2 stk Æg",
      "175 g Majsmel",
      "215 g Letmælk",
      "130 g Smør, smeltet",
      "2 tsk Bagepulver"
    ],
    "steps": [
      "Tænd ovnen på 200 grader varmluft.",
      "Pisk æggene grundigt i en skål med en elpisker i 1-2 minutter, indtil de er lette og luftige. Tilsæt derefter de øvrige ingredienser, og rør det hele godt sammen til en ensartet dej. Smør kan nemt erstattes med margarine, og mælken kan skiftes ud med vand eller en anden type mælk, hvis du foretrækker det.",
      "Hæld dejen i en smurt form på 25x30 cm, og bag den i 26-28 minutter.",
      "For ekstra smag kan du tilsætte krydderier som tørret oregano, basilikum, karry, ingefær eller kanel til dejen, alt efter hvad du har lyst til."
    ],
    "taste": "Kostkompassets sundhedstweaks (valgfrie): Behold æggene og server majsbrødet med bønnecreme eller æg og blødt grønt; brug smør i stedet for margarine.",
    "child": "Server blødt og i mundrette stykker; undgå hele nødder, hårde kerner og seje stykker. ",
    "tip": "Kilde: Det Barnemad, side 50. Opbevaring ifølge bogen: 2-3 dage. Fryser: 2-3 mdr. Originalens batchmængder er bevaret. Tider er estimater.",
    "why": [
      "Behold æggene og server majsbrødet med bønnecreme eller æg og blødt grønt; brug smør i stedet for margarine."
    ]
  },
  {
    "id": "det-barnemad-51",
    "name": "Pizzaboller · Det Barnemad",
    "source": "Det Barnemad – Ophelia Thomhav",
    "sourcePage": 51,
    "sourceCategory": "Bagværk",
    "category": "Mellemmåltider",
    "number": null,
    "image": null,
    "portion": "Original batch: 6 stk",
    "active": "ca. 10 min",
    "total": "ca. 30 min",
    "freezer": "2-3 mdr.",
    "tags": [
      "Det Barnemad",
      "Bagværk",
      "batch"
    ],
    "description": "Kilde: Det Barnemad – Ophelia Thomhav, side 51.",
    "ingredients": [
      "1 dl Havregrød",
      "1 dl Hvedemel",
      "1 stk Æg",
      "2 spsk Vand",
      "1,5 spsk Tomatpuré",
      "1 tsk Oregano, tørret (valgfri)",
      "0,25 tsk Løgpulver (valgfri)",
      "1 tsk Bagepulver"
    ],
    "steps": [
      "Tænd ovnen på 180 grader varmluft.",
      "Bland alle ingredienserne sammen i en skål. Hvis havregrøden er lidt for tynd, kan du undlade at tilsætte vand og eventuelt tilføje en smule ekstra mel. Dejen skal være klistret, men stadig fast nok til at arbejde med.",
      "Brug ca. 1,5 spsk dej per bolle, og læg 6 små klatter direkte på en bageplade med bagepapir. Bollerne behøver ikke formes – de små dejklatter klarer det selv.",
      "Bag bollerne i cirka 16 minutter til de er gyldne og sprøde."
    ],
    "taste": "Kostkompassets sundhedstweaks (valgfrie): Server med en blød ægge- eller bønnecreme, så tomat og havre suppleres med jern/protein.",
    "child": "Server blødt og i mundrette stykker; undgå hele nødder, hårde kerner og seje stykker. ",
    "tip": "Kilde: Det Barnemad, side 51. Opbevaring ifølge bogen: 2-3 dage. Fryser: 2-3 mdr. Originalens batchmængder er bevaret. Tider er estimater.",
    "why": [
      "Server med en blød ægge- eller bønnecreme, så tomat og havre suppleres med jern/protein."
    ]
  },
  {
    "id": "det-barnemad-53",
    "name": "Broccolisnegle med laks og flødeost · Det Barnemad",
    "source": "Det Barnemad – Ophelia Thomhav",
    "sourcePage": 53,
    "sourceCategory": "Bagværk",
    "category": "Frokost",
    "number": null,
    "image": null,
    "portion": "Original batch: 10 stk",
    "active": "ca. 15 min",
    "total": "ca. 40 min",
    "freezer": "2-3 mdr.",
    "tags": [
      "Det Barnemad",
      "Bagværk",
      "batch"
    ],
    "description": "Kilde: Det Barnemad – Ophelia Thomhav, side 53.",
    "ingredients": [
      "1 stk Pizzadej, købedej",
      "200 g Flødeost, neutral",
      "225 g Broccoli, kogt",
      "125 g Laks, varmrøget"
    ],
    "steps": [
      "Tænd ovnen på 170 grader varmluft.",
      "Smør pizzadejen med flødeost, og mos broccolien let med en gaffel, inden du fordeler den ovenpå. Læg laksestykkerne jævnt over broccolien.",
      "Rul dejen sammen til en lang pølse, og skær den i 10-12 stykker. Placer dem på en bageplade, og tryk forsigtigt stykkerne flade med hånden, så de bliver lidt større.",
      "Bag dem i 18-20 minutter til de er gyldne."
    ],
    "taste": "Kostkompassets sundhedstweaks (valgfrie): Vælg fuldkornsdej og frisk gennemtilberedt laks i stedet for varmrøget for mindre salt. Fjern alle fiskeben.",
    "child": "Server blødt og i mundrette stykker; undgå hele nødder, hårde kerner og seje stykker. Kontrollér for fiskeben. ",
    "tip": "Kilde: Det Barnemad, side 53. Opbevaring ifølge bogen: 2-3 dage. Fryser: 2-3 mdr. Originalens batchmængder er bevaret. Tider er estimater.",
    "why": [
      "Vælg fuldkornsdej og frisk gennemtilberedt laks i stedet for varmrøget for mindre salt. Fjern alle fiskeben."
    ]
  },
  {
    "id": "det-barnemad-55",
    "name": "Bagt havregrød med hindbær · Det Barnemad",
    "source": "Det Barnemad – Ophelia Thomhav",
    "sourcePage": 55,
    "sourceCategory": "Bagværk",
    "category": "Morgenmad",
    "number": null,
    "image": null,
    "portion": "Original batch: 8 personer",
    "active": "ca. 10 min",
    "total": "ca. 40 min",
    "freezer": "2-3 mdr.",
    "tags": [
      "Det Barnemad",
      "Bagværk",
      "batch"
    ],
    "description": "Kilde: Det Barnemad – Ophelia Thomhav, side 55.",
    "ingredients": [
      "2 stk Banan, moden",
      "6 stk Dadler, tørrede (valgfri)",
      "4 dl Havregryn, finvalsede",
      "2 dl Hindbær, friske",
      "3 dl Kokosmælk, dåse",
      "2 dl Vand",
      "1 dl Kokosmel"
    ],
    "steps": [
      "Tænd ovnen på 200 grader varmluft.",
      "Mos bananerne godt med en gaffel, og hak dadlerne fint efter at have fjernet stenene. Kom alle ingredienserne i et fad eller en silikoneform, og rør det hele godt sammen med en gaffel eller ske. Jeg bruger en rund form på 20 cm i diameter. Sæt formen i ovnen, og bag i 30-35 minutter.",
      "Du kan erstatte kokosmælk med komælk, og både friske og frosne hindbær fungerer fint i opskriften. Halver opskriften, hvis du ønsker en mindre portion – i så fald skal den bages i cirka 25 minutter."
    ],
    "taste": "Kostkompassets sundhedstweaks (valgfrie): Udelad valgfri dadler hvis bananen er sød nok; skift evt. noget kokosmælk med mælk og servér med lidt glat nøddesmør rørt ud.",
    "child": "Server blødt og i mundrette stykker; undgå hele nødder, hårde kerner og seje stykker. ",
    "tip": "Kilde: Det Barnemad, side 55. Opbevaring ifølge bogen: 1-2 dage. Fryser: 2-3 mdr. Originalens batchmængder er bevaret. Tider er estimater.",
    "why": [
      "Udelad valgfri dadler hvis bananen er sød nok; skift evt. noget kokosmælk med mælk og servér med lidt glat nøddesmør rørt ud."
    ]
  },
  {
    "id": "det-barnemad-56",
    "name": "Den bedste pizzadej · Det Barnemad",
    "source": "Det Barnemad – Ophelia Thomhav",
    "sourcePage": 56,
    "sourceCategory": "Bagværk",
    "category": "Aftensmad",
    "number": null,
    "image": null,
    "portion": "Original batch: 2 pizzabunde",
    "active": "ca. 20 min",
    "total": "ca. 65 min",
    "freezer": "2-3 mdr.",
    "tags": [
      "Det Barnemad",
      "Bagværk",
      "batch"
    ],
    "description": "Kilde: Det Barnemad – Ophelia Thomhav, side 56.",
    "ingredients": [
      "625 g Tipo OO hvedemel",
      "1,5 tsk Tørgær",
      "400 g Vand",
      "1 tsk Salt, fint (valgfri)",
      "4 spsk Olivenolie"
    ],
    "steps": [
      "Kom alle ingredienserne i en skål. Hvis du bruger frisk gær, skal du opløse en halv pakke i 400 g lunkent vand først. Ælt dejen grundigt med hænderne på en let meldrysset bordplade, indtil den er glat og smidig. Form dejen til en kugle, og læg den tilbage i skålen. Dæk skålen med husholdningsfilm, og lad dejen hæve et lunt sted i mindst 30 minutter.",
      "Tænd ovnen på 250 grader varmluft. Læg dejen på en meldrysset bordplade, og del den i to kugler. Rul hver kugle til runde, flade pizzabunde med en diameter på cirka 40 cm. Sørg for at drysse mel på både kagerullen og bordet, hvis dejen er klistret. Tilføj din ønskede topping, og bag pizzaerne i 8-12 minutter, indtil de er sprøde og gyldne."
    ],
    "taste": "Kostkompassets sundhedstweaks (valgfrie): Erstat evt. 100–150 g af hvedemelet med fuldkornshvedemel og udelad valgfrit salt. Tilføj protein, grønt og fedt som pizzafyld; dej alene er ikke et måltid.",
    "child": "Server blødt og i mundrette stykker; undgå hele nødder, hårde kerner og seje stykker. ",
    "tip": "Kilde: Det Barnemad, side 56. Opbevaring ifølge bogen: 2-3 dage. Fryser: 2-3 mdr. Originalens batchmængder er bevaret. Tider er estimater.",
    "why": [
      "Erstat evt. 100–150 g af hvedemelet med fuldkornshvedemel og udelad valgfrit salt. Tilføj protein, grønt og fedt som pizzafyld; dej alene er ikke et måltid."
    ]
  },
  {
    "id": "det-barnemad-57",
    "name": "Kanelhapsere med rosiner · Det Barnemad",
    "source": "Det Barnemad – Ophelia Thomhav",
    "sourcePage": 57,
    "sourceCategory": "Bagværk",
    "category": "Mellemmåltider",
    "number": null,
    "image": null,
    "portion": "Original batch: 12 stk",
    "active": "ca. 15 min",
    "total": "ca. 55 min",
    "freezer": "2-3 mdr.",
    "tags": [
      "Det Barnemad",
      "Bagværk",
      "batch"
    ],
    "description": "Kilde: Det Barnemad – Ophelia Thomhav, side 57.",
    "ingredients": [
      "3 stk Banan, moden",
      "3 stk Æg",
      "100 g Mandelmel",
      "100 g Havregryn, finvalsede",
      "100 g Mælk/vand",
      "2 tsk Bagepulver",
      "1g Salt, fint (valgfri)",
      "2,5 tsk Kanel, Ceylon-kanel (ægte)",
      "0,5 dl Rosiner (valgfri)"
    ],
    "steps": [
      "Tænd ovnen på 180 grader varmluft.",
      "Mos bananerne fint med en gaffel, eller blend dem sammen med æggene ved hjælp af en stavblender. Du kan vælge at bruge vand, komælk eller kokosmælk i opskriften, og du kan erstatte havregryn med havremel, hvis du foretrækker det. Rør alle ingredienserne sammen i en skål, og beklæd en form på 30x25 cm med bagepapir.",
      "Fordel dejen jævnt i formen, og bag i cirka 35 minutter. Skær små hapsere på 6x4 cm, eller i en størrelse, der passer til dit barn. Undlad evt. rosiner til de helt små."
    ],
    "taste": "Kostkompassets sundhedstweaks (valgfrie): Udelad valgfrit salt og rosiner til små børn; behold mandelmel og havre og servér evt. med kiwi.",
    "child": "Server blødt og i mundrette stykker; undgå hele nødder, hårde kerner og seje stykker. Undlad evt. seje stykker tørret frugt til børnene. ",
    "tip": "Kilde: Det Barnemad, side 57. Opbevaring ifølge bogen: 2-3 dage. Fryser: 2-3 mdr. Originalens batchmængder er bevaret. Tider er estimater.",
    "why": [
      "Udelad valgfrit salt og rosiner til små børn; behold mandelmel og havre og servér evt. med kiwi."
    ]
  },
  {
    "id": "det-barnemad-59",
    "name": "Rugsnacks med chokolade · Det Barnemad",
    "source": "Det Barnemad – Ophelia Thomhav",
    "sourcePage": 59,
    "sourceCategory": "Bagværk",
    "category": "Mellemmåltider",
    "number": null,
    "image": null,
    "portion": "Original batch: 20 stk",
    "active": "ca. 15 min",
    "total": "ca. 100 min",
    "freezer": "2-3 mdr.",
    "tags": [
      "Det Barnemad",
      "Bagværk",
      "batch"
    ],
    "description": "Kilde: Det Barnemad – Ophelia Thomhav, side 59.",
    "ingredients": [
      "8 stk Dadler, tørrede",
      "50 g Chokolade, mørk (valgfri)",
      "500 g Rugbrødsblanding",
      "1 tsk Tørgær",
      "300 g Vand",
      "200 g Appelsinsaft (valgfri)",
      "40 g Mandelmel"
    ],
    "steps": [
      "Fjern stenene fra dadlerne, og skær dem i små stykker. Du kan erstatte dadler med økologiske tørrede figner eller abrikoser.",
      "Hak chokoladen groft, og bland alle ingredienserne grundigt sammen i en skål. Du kan erstatte appelsinsaften med vand for at reducere sukkerindholdet.",
      "Brug en spiseske til at forme dejen til ovale klatter, som du lægger på en bageplade med bagepapir. Lad dem hæve i mindst 1 time. Forvarm ovnen til 200 grader varmluft, og bag dem i 16-20 minutter, indtil de får en sprød overflade."
    ],
    "taste": "Kostkompassets sundhedstweaks (valgfrie): Udelad valgfri chokolade i hverdagen; brug vand frem for appelsinsaft og skær tørret frugt meget fint.",
    "child": "Server blødt og i mundrette stykker; undgå hele nødder, hårde kerner og seje stykker. Undlad evt. seje stykker tørret frugt til børnene. ",
    "tip": "Kilde: Det Barnemad, side 59. Opbevaring ifølge bogen: 2-3 dage. Fryser: 2-3 mdr. Originalens batchmængder er bevaret. Tider er estimater.",
    "why": [
      "Udelad valgfri chokolade i hverdagen; brug vand frem for appelsinsaft og skær tørret frugt meget fint."
    ]
  },
  {
    "id": "det-barnemad-60",
    "name": "Bananmuffins med blåbær · Det Barnemad",
    "source": "Det Barnemad – Ophelia Thomhav",
    "sourcePage": 60,
    "sourceCategory": "Bagværk",
    "category": "Mellemmåltider",
    "number": null,
    "image": null,
    "portion": "Original batch: 12 stk",
    "active": "ca. 10 min",
    "total": "ca. 30 min",
    "freezer": "2-3 mdr.",
    "tags": [
      "Det Barnemad",
      "Bagværk",
      "batch"
    ],
    "description": "Kilde: Det Barnemad – Ophelia Thomhav, side 60.",
    "ingredients": [
      "250 g Banan, moden",
      "70 g Grahamsmel, fuldkornshvedemel",
      "130 g Hvedemel",
      "3 stk Æg",
      "85 g Olie",
      "2 tsk Vaniljesukker (valgfri)",
      "2 tsk Bagepulver",
      "30 g Blåbær, frost"
    ],
    "steps": [
      "Tænd ovnen på 180 grader varmluft.",
      "Skær bananerne i små tern, eller mos dem let med en gaffel. Bland alle ingredienser i en skål og rør til en jævn dej.",
      "Bærrene kan vendes i dejen eller placeres ovenpå, inden de bages. De kan også moses i dejen til de helt små.",
      "Fordel dejen i 12 muffinsforme. Bag dem i cirka 14 minutter, indtil de er gyldne og gennembagte."
    ],
    "taste": "Kostkompassets sundhedstweaks (valgfrie): Vælg mild ekstra jomfruolivenolie og undlad valgfrit vaniljesukker; behold grahamsmel og æg.",
    "child": "Server blødt og i mundrette stykker; undgå hele nødder, hårde kerner og seje stykker. ",
    "tip": "Kilde: Det Barnemad, side 60. Opbevaring ifølge bogen: 2-3 dage. Fryser: 2-3 mdr. Originalens batchmængder er bevaret. Tider er estimater.",
    "why": [
      "Vælg mild ekstra jomfruolivenolie og undlad valgfrit vaniljesukker; behold grahamsmel og æg."
    ]
  },
  {
    "id": "det-barnemad-61",
    "name": "Verdens bedste franskbrød · Det Barnemad",
    "source": "Det Barnemad – Ophelia Thomhav",
    "sourcePage": 61,
    "sourceCategory": "Bagværk",
    "category": "Morgenmad",
    "number": null,
    "image": null,
    "portion": "Original batch: 12 skiver",
    "active": "ca. 10 min",
    "total": "ca. 90 min",
    "freezer": "2-3 mdr.",
    "tags": [
      "Det Barnemad",
      "Bagværk",
      "batch"
    ],
    "description": "Kilde: Det Barnemad – Ophelia Thomhav, side 61.",
    "ingredients": [
      "1 spsk Tørgær",
      "275 g Hvedemel",
      "275 g Vand",
      "2 spsk Olivenolie",
      "0,5 tsk Salt, fint (valgfri)"
    ],
    "steps": [
      "Bland tørgær og mel i en skål, og tilsæt derefter de øvrige ingredienser. Hvis du bruger frisk gær, skal du bruge 1/3 af en pakke, opløse den i vandet og derefter blande de øvrige ingredienser i. Du kan erstatte 75 g af hvedemelet med rugmel, ølandshvedemel, havregryn eller grahamsmel.",
      "Rør det hele sammen med en gaffel - du kan faktisk røre dejen sammen direkte i brødformen. Brug en form på cirka 20 cm.",
      "Drys eventuelt med hampefrø eller sesamfrø på toppen af brødet. Dæk formen til med et viskestykke, og lad dejen hæve i 50-60 minutter.",
      "Forvarm ovnen til 220 grader varmluft, og bag brødet i 2025 minutter, indtil det er gyldent."
    ],
    "taste": "Kostkompassets sundhedstweaks (valgfrie): Brug bogens forslag om at erstatte 75 g mel med rug- eller fuldkornsmel; behold olivenolie og server med nærende pålæg.",
    "child": "Server blødt og i mundrette stykker; undgå hele nødder, hårde kerner og seje stykker. ",
    "tip": "Kilde: Det Barnemad, side 61. Opbevaring ifølge bogen: 3-4 dage. Fryser: 2-3 mdr. Originalens batchmængder er bevaret. Tider er estimater.",
    "why": [
      "Brug bogens forslag om at erstatte 75 g mel med rug- eller fuldkornsmel; behold olivenolie og server med nærende pålæg."
    ]
  }
];const previous=window.fetch.bind(window);window.fetch=async(...args)=>{const response=await previous(...args);const url=String(args[0] instanceof Request?args[0].url:args[0]);if(url.includes('recipes.json')&&response.ok){const data=await response.clone().json();for(const r of imported)if(!data.some(x=>x.id===r.id))data.push(r);return new Response(JSON.stringify(data),{status:response.status,headers:{'Content-Type':'application/json'}})}return response;};})();
