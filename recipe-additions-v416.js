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
