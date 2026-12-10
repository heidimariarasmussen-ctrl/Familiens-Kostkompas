
let deferredInstallPrompt=null;
window.addEventListener('beforeinstallprompt',e=>{
  e.preventDefault();
  deferredInstallPrompt=e;
  localStorage.setItem('kostkompas-install-available','1');
});
window.addEventListener('appinstalled',()=>{
  localStorage.setItem('kostkompas-installed','1');
  deferredInstallPrompt=null;
});
async function installApp(){
  if(deferredInstallPrompt){
    deferredInstallPrompt.prompt();
    await deferredInstallPrompt.userChoice;
    deferredInstallPrompt=null;
    return;
  }
  alert('På iPhone/iPad: tryk Del → Føj til hjemmeskærm. På Android/Chrome: brug browsermenuen → Installer app.');
}

let recipes=[];let baseRecipes=[];let portionData={};let shoppingV4={};let ingredientRegistryV4={};let currentCategory=null;let scale=1;let currentPlan=null;let draftPlan=null;let recipeFeedback={};let pantryState={};let shoppingChecks={};let customRecipes=[];let planHistory=[];let recipeViewContext=null;
const FLEX_OUT='__OUT__';
const feedbackKey='kostkompas-recipe-feedback';
const pantryKey='kostkompas-pantry';
const shoppingChecksKey='kostkompas-shop-checked';
const customRecipesKey='kostkompas-custom-recipes';
const planHistoryKey='kostkompas-plan-history';
const PANTRY_CATEGORIES=["Mad · Tørvarer & køkkenskab","Mad · Køl & frisk","Fryser","Voksne · Kaffe & drikke","Børn","Papirvarer & husholdning","Rengøring","Tøjvask","Bad & personlig pleje","Husapotek","Småting & praktisk"];
const defaultPantryItems=[
  {
    "id": "pantry-havregryn",
    "name": "Havregryn",
    "category": "Mad · Tørvarer & køkkenskab",
    "keywords": [
      "havregryn"
    ]
  },
  {
    "id": "pantry-rugbroed",
    "name": "Rugbrød",
    "category": "Mad · Tørvarer & køkkenskab",
    "keywords": [
      "rugbrød"
    ]
  },
  {
    "id": "pantry-pasta",
    "name": "Pasta",
    "category": "Mad · Tørvarer & køkkenskab",
    "keywords": [
      "pasta"
    ]
  },
  {
    "id": "pantry-ris",
    "name": "Ris",
    "category": "Mad · Tørvarer & køkkenskab",
    "keywords": [
      "ris"
    ]
  },
  {
    "id": "pantry-mel",
    "name": "Mel",
    "category": "Mad · Tørvarer & køkkenskab",
    "keywords": [
      "mel"
    ]
  },
  {
    "id": "pantry-bagepulver",
    "name": "Bagepulver",
    "category": "Mad · Tørvarer & køkkenskab",
    "keywords": [
      "bagepulver"
    ]
  },
  {
    "id": "pantry-toergaer",
    "name": "Tørgær",
    "category": "Mad · Tørvarer & køkkenskab",
    "keywords": [
      "tørgær"
    ]
  },
  {
    "id": "pantry-roede-linser",
    "name": "Røde linser",
    "category": "Mad · Tørvarer & køkkenskab",
    "keywords": [
      "røde linser"
    ]
  },
  {
    "id": "pantry-kikaerter",
    "name": "Kikærter",
    "category": "Mad · Tørvarer & køkkenskab",
    "keywords": [
      "kikærter"
    ]
  },
  {
    "id": "pantry-boenner",
    "name": "Bønner",
    "category": "Mad · Tørvarer & køkkenskab",
    "keywords": [
      "bønner"
    ]
  },
  {
    "id": "pantry-letmaelk",
    "name": "Letmælk",
    "category": "Mad · Tørvarer & køkkenskab",
    "keywords": [
      "letmælk"
    ]
  },
  {
    "id": "pantry-mandelmaelk",
    "name": "Mandelmælk",
    "category": "Mad · Tørvarer & køkkenskab",
    "keywords": [
      "mandelmælk"
    ]
  },
  {
    "id": "pantry-hakkede-flaede-tomater",
    "name": "Hakkede/flåede tomater",
    "category": "Mad · Tørvarer & køkkenskab",
    "keywords": [
      "hakkede/flåede tomater"
    ]
  },
  {
    "id": "pantry-tomatpure",
    "name": "Tomatpuré",
    "category": "Mad · Tørvarer & køkkenskab",
    "keywords": [
      "tomatpuré"
    ]
  },
  {
    "id": "pantry-kokosmaelk",
    "name": "Kokosmælk",
    "category": "Mad · Tørvarer & køkkenskab",
    "keywords": [
      "kokosmælk"
    ]
  },
  {
    "id": "pantry-100-smooth-peanutbutter",
    "name": "100 % smooth peanutbutter",
    "category": "Mad · Tørvarer & køkkenskab",
    "keywords": [
      "100 % smooth peanutbutter"
    ]
  },
  {
    "id": "pantry-mandelsmoer",
    "name": "Mandelsmør",
    "category": "Mad · Tørvarer & køkkenskab",
    "keywords": [
      "mandelsmør"
    ]
  },
  {
    "id": "pantry-ekstra-jomfruolivenolie",
    "name": "Ekstra jomfruolivenolie",
    "category": "Mad · Tørvarer & køkkenskab",
    "keywords": [
      "ekstra jomfruolivenolie"
    ]
  },
  {
    "id": "pantry-eddike",
    "name": "Eddike",
    "category": "Mad · Tørvarer & køkkenskab",
    "keywords": [
      "eddike"
    ]
  },
  {
    "id": "pantry-kanel",
    "name": "Kanel",
    "category": "Mad · Tørvarer & køkkenskab",
    "keywords": [
      "kanel"
    ]
  },
  {
    "id": "pantry-mild-karry",
    "name": "Mild karry",
    "category": "Mad · Tørvarer & køkkenskab",
    "keywords": [
      "mild karry"
    ]
  },
  {
    "id": "pantry-paprika",
    "name": "Paprika",
    "category": "Mad · Tørvarer & køkkenskab",
    "keywords": [
      "paprika"
    ]
  },
  {
    "id": "pantry-spidskommen",
    "name": "Spidskommen",
    "category": "Mad · Tørvarer & køkkenskab",
    "keywords": [
      "spidskommen"
    ]
  },
  {
    "id": "pantry-oregano",
    "name": "Oregano",
    "category": "Mad · Tørvarer & køkkenskab",
    "keywords": [
      "oregano"
    ]
  },
  {
    "id": "pantry-basilikum",
    "name": "Basilikum",
    "category": "Mad · Tørvarer & køkkenskab",
    "keywords": [
      "basilikum"
    ]
  },
  {
    "id": "pantry-hvidloegspulver",
    "name": "Hvidløgspulver",
    "category": "Mad · Tørvarer & køkkenskab",
    "keywords": [
      "hvidløgspulver"
    ]
  },
  {
    "id": "pantry-peber",
    "name": "Peber",
    "category": "Mad · Tørvarer & køkkenskab",
    "keywords": [
      "peber"
    ]
  },
  {
    "id": "pantry-salt",
    "name": "Salt",
    "category": "Mad · Tørvarer & køkkenskab",
    "keywords": [
      "salt"
    ]
  },
  {
    "id": "pantry-bouillon",
    "name": "Bouillon",
    "category": "Mad · Tørvarer & køkkenskab",
    "keywords": [
      "bouillon"
    ]
  },
  {
    "id": "pantry-heinz-organic-tomato-ketchup",
    "name": "Heinz Organic Tomato Ketchup",
    "category": "Mad · Tørvarer & køkkenskab",
    "keywords": [
      "heinz organic tomato ketchup"
    ]
  },
  {
    "id": "pantry-chosen-foods-classic-mayo-med-avocado-olie",
    "name": "Chosen Foods Classic Mayo med avocado-olie",
    "category": "Mad · Tørvarer & køkkenskab",
    "keywords": [
      "chosen foods classic mayo med avocado-olie"
    ]
  },
  {
    "id": "pantry-aeg",
    "name": "Æg",
    "category": "Mad · Køl & frisk",
    "keywords": [
      "æg"
    ]
  },
  {
    "id": "pantry-smoer",
    "name": "Smør",
    "category": "Mad · Køl & frisk",
    "keywords": [
      "smør"
    ]
  },
  {
    "id": "pantry-graesk-yoghurt",
    "name": "Græsk yoghurt",
    "category": "Mad · Køl & frisk",
    "keywords": [
      "græsk yoghurt"
    ]
  },
  {
    "id": "pantry-maelk",
    "name": "Mælk",
    "category": "Mad · Køl & frisk",
    "keywords": [
      "mælk"
    ]
  },
  {
    "id": "pantry-mild-ost",
    "name": "Mild ost",
    "category": "Mad · Køl & frisk",
    "keywords": [
      "mild ost"
    ]
  },
  {
    "id": "pantry-parmesan",
    "name": "Parmesan",
    "category": "Mad · Køl & frisk",
    "keywords": [
      "parmesan"
    ]
  },
  {
    "id": "pantry-avocado",
    "name": "Avocado",
    "category": "Mad · Køl & frisk",
    "keywords": [
      "avocado"
    ]
  },
  {
    "id": "pantry-citron",
    "name": "Citron",
    "category": "Mad · Køl & frisk",
    "keywords": [
      "citron"
    ]
  },
  {
    "id": "pantry-lime",
    "name": "Lime",
    "category": "Mad · Køl & frisk",
    "keywords": [
      "lime"
    ]
  },
  {
    "id": "pantry-guleroedder",
    "name": "Gulerødder",
    "category": "Mad · Køl & frisk",
    "keywords": [
      "gulerødder"
    ]
  },
  {
    "id": "pantry-kartofler",
    "name": "Kartofler",
    "category": "Mad · Køl & frisk",
    "keywords": [
      "kartofler"
    ]
  },
  {
    "id": "pantry-soede-kartofler",
    "name": "Søde kartofler",
    "category": "Mad · Køl & frisk",
    "keywords": [
      "søde kartofler"
    ]
  },
  {
    "id": "pantry-agurk",
    "name": "Agurk",
    "category": "Mad · Køl & frisk",
    "keywords": [
      "agurk"
    ]
  },
  {
    "id": "pantry-loeg",
    "name": "Løg",
    "category": "Mad · Køl & frisk",
    "keywords": [
      "løg"
    ]
  },
  {
    "id": "pantry-hvidloeg",
    "name": "Hvidløg",
    "category": "Mad · Køl & frisk",
    "keywords": [
      "hvidløg"
    ]
  },
  {
    "id": "pantry-bananer",
    "name": "Bananer",
    "category": "Mad · Køl & frisk",
    "keywords": [
      "bananer"
    ]
  },
  {
    "id": "pantry-aebler",
    "name": "Æbler",
    "category": "Mad · Køl & frisk",
    "keywords": [
      "æbler"
    ]
  },
  {
    "id": "pantry-paerer",
    "name": "Pærer",
    "category": "Mad · Køl & frisk",
    "keywords": [
      "pærer"
    ]
  },
  {
    "id": "pantry-friske-baer",
    "name": "Friske bær",
    "category": "Mad · Køl & frisk",
    "keywords": [
      "friske bær"
    ]
  },
  {
    "id": "pantry-rugbroed-pa-frost",
    "name": "Rugbrød på frost",
    "category": "Fryser",
    "keywords": [
      "rugbrød på frost"
    ]
  },
  {
    "id": "pantry-aerter",
    "name": "Ærter",
    "category": "Fryser",
    "keywords": [
      "ærter"
    ]
  },
  {
    "id": "pantry-croissant",
    "name": "Croissant",
    "category": "Fryser",
    "keywords": [
      "croissant"
    ]
  },
  {
    "id": "pantry-kaffeboenner",
    "name": "Kaffebønner",
    "category": "Voksne · Kaffe & drikke",
    "keywords": [
      "kaffebønner"
    ]
  },
  {
    "id": "pantry-te",
    "name": "Te",
    "category": "Voksne · Kaffe & drikke",
    "keywords": [
      "te"
    ]
  },
  {
    "id": "pantry-danskvand",
    "name": "Danskvand",
    "category": "Voksne · Kaffe & drikke",
    "keywords": [
      "danskvand"
    ]
  },
  {
    "id": "pantry-usoedet-kakao",
    "name": "Usødet kakao",
    "category": "Voksne · Kaffe & drikke",
    "keywords": [
      "usødet kakao"
    ]
  },
  {
    "id": "pantry-sodavand",
    "name": "Sodavand",
    "category": "Voksne · Kaffe & drikke",
    "keywords": [
      "sodavand"
    ]
  },
  {
    "id": "pantry-bleer",
    "name": "Bleer",
    "category": "Børn",
    "keywords": [
      "bleer"
    ]
  },
  {
    "id": "pantry-vadservietter",
    "name": "Vådservietter",
    "category": "Børn",
    "keywords": [
      "vådservietter"
    ]
  },
  {
    "id": "pantry-skumklude",
    "name": "Skumklude",
    "category": "Børn",
    "keywords": [
      "skumklude"
    ]
  },
  {
    "id": "pantry-bleposer",
    "name": "Bleposer",
    "category": "Børn",
    "keywords": [
      "bleposer"
    ]
  },
  {
    "id": "pantry-blecreme-barrierecreme-olivy",
    "name": "Blecreme/barrierecreme Olivy",
    "category": "Børn",
    "keywords": [
      "blecreme/barrierecreme olivy"
    ]
  },
  {
    "id": "pantry-boerneshampoo-badesaebe",
    "name": "Børneshampoo/badesæbe",
    "category": "Børn",
    "keywords": [
      "børneshampoo/badesæbe"
    ]
  },
  {
    "id": "pantry-tandpasta-til-boern",
    "name": "Tandpasta til børn",
    "category": "Børn",
    "keywords": [
      "tandpasta til børn"
    ]
  },
  {
    "id": "pantry-ekstra-tandboerster",
    "name": "Ekstra tandbørster",
    "category": "Børn",
    "keywords": [
      "ekstra tandbørster"
    ]
  },
  {
    "id": "pantry-solcreme",
    "name": "Solcreme",
    "category": "Børn",
    "keywords": [
      "solcreme"
    ]
  },
  {
    "id": "pantry-klemmeposer",
    "name": "Klemmeposer",
    "category": "Børn",
    "keywords": [
      "klemmeposer"
    ]
  },
  {
    "id": "pantry-nemme-snacks",
    "name": "Nemme snacks",
    "category": "Børn",
    "keywords": [
      "nemme snacks"
    ]
  },
  {
    "id": "pantry-toiletpapir",
    "name": "Toiletpapir",
    "category": "Papirvarer & husholdning",
    "keywords": [
      "toiletpapir"
    ]
  },
  {
    "id": "pantry-koekkenrulle",
    "name": "Køkkenrulle",
    "category": "Papirvarer & husholdning",
    "keywords": [
      "køkkenrulle"
    ]
  },
  {
    "id": "pantry-servietter",
    "name": "Servietter",
    "category": "Papirvarer & husholdning",
    "keywords": [
      "servietter"
    ]
  },
  {
    "id": "pantry-bagepapir",
    "name": "Bagepapir",
    "category": "Papirvarer & husholdning",
    "keywords": [
      "bagepapir"
    ]
  },
  {
    "id": "pantry-stanniol",
    "name": "Stanniol",
    "category": "Papirvarer & husholdning",
    "keywords": [
      "stanniol"
    ]
  },
  {
    "id": "pantry-fryseposer",
    "name": "Fryseposer",
    "category": "Papirvarer & husholdning",
    "keywords": [
      "fryseposer"
    ]
  },
  {
    "id": "pantry-affaldsposer",
    "name": "Affaldsposer",
    "category": "Papirvarer & husholdning",
    "keywords": [
      "affaldsposer"
    ]
  },
  {
    "id": "pantry-ziplockposer",
    "name": "Ziplockposer",
    "category": "Papirvarer & husholdning",
    "keywords": [
      "ziplockposer"
    ]
  },
  {
    "id": "pantry-elastikker-klemmer-til-poser",
    "name": "Elastikker/klemmer til poser",
    "category": "Papirvarer & husholdning",
    "keywords": [
      "elastikker/klemmer til poser"
    ]
  },
  {
    "id": "pantry-opvasketabs",
    "name": "Opvasketabs",
    "category": "Rengøring",
    "keywords": [
      "opvasketabs"
    ]
  },
  {
    "id": "pantry-opvaskemiddel",
    "name": "Opvaskemiddel",
    "category": "Rengøring",
    "keywords": [
      "opvaskemiddel"
    ]
  },
  {
    "id": "pantry-afspaendingsmiddel",
    "name": "Afspændingsmiddel",
    "category": "Rengøring",
    "keywords": [
      "afspændingsmiddel"
    ]
  },
  {
    "id": "pantry-filtersalt",
    "name": "Filtersalt",
    "category": "Rengøring",
    "keywords": [
      "filtersalt"
    ]
  },
  {
    "id": "pantry-universalrengoering",
    "name": "Universalrengøring",
    "category": "Rengøring",
    "keywords": [
      "universalrengøring"
    ]
  },
  {
    "id": "pantry-koekkenrens",
    "name": "Køkkenrens",
    "category": "Rengøring",
    "keywords": [
      "køkkenrens"
    ]
  },
  {
    "id": "pantry-badevaerelsesrens",
    "name": "Badeværelsesrens",
    "category": "Rengøring",
    "keywords": [
      "badeværelsesrens"
    ]
  },
  {
    "id": "pantry-toiletrens",
    "name": "Toiletrens",
    "category": "Rengøring",
    "keywords": [
      "toiletrens"
    ]
  },
  {
    "id": "pantry-kalkfjerner",
    "name": "Kalkfjerner",
    "category": "Rengøring",
    "keywords": [
      "kalkfjerner"
    ]
  },
  {
    "id": "pantry-glasrens",
    "name": "Glasrens",
    "category": "Rengøring",
    "keywords": [
      "glasrens"
    ]
  },
  {
    "id": "pantry-svampe",
    "name": "Svampe",
    "category": "Rengøring",
    "keywords": [
      "svampe"
    ]
  },
  {
    "id": "pantry-opvaskeboerster",
    "name": "Opvaskebørster",
    "category": "Rengøring",
    "keywords": [
      "opvaskebørster"
    ]
  },
  {
    "id": "pantry-gummihandsker",
    "name": "Gummihandsker",
    "category": "Rengøring",
    "keywords": [
      "gummihandsker"
    ]
  },
  {
    "id": "pantry-vaskemiddel-til-kuloert",
    "name": "Vaskemiddel til kulørt",
    "category": "Tøjvask",
    "keywords": [
      "vaskemiddel til kulørt"
    ]
  },
  {
    "id": "pantry-vaskemiddel-til-hvidt",
    "name": "Vaskemiddel til hvidt",
    "category": "Tøjvask",
    "keywords": [
      "vaskemiddel til hvidt"
    ]
  },
  {
    "id": "pantry-pletfjerner",
    "name": "Pletfjerner",
    "category": "Tøjvask",
    "keywords": [
      "pletfjerner"
    ]
  },
  {
    "id": "pantry-uldvaskemiddel",
    "name": "Uldvaskemiddel",
    "category": "Tøjvask",
    "keywords": [
      "uldvaskemiddel"
    ]
  },
  {
    "id": "pantry-skyllemiddel",
    "name": "Skyllemiddel",
    "category": "Tøjvask",
    "keywords": [
      "skyllemiddel"
    ]
  },
  {
    "id": "pantry-vaskeposer-til-sarte-ting",
    "name": "Vaskeposer til sarte ting",
    "category": "Tøjvask",
    "keywords": [
      "vaskeposer til sarte ting"
    ]
  },
  {
    "id": "pantry-handsaebe",
    "name": "Håndsæbe",
    "category": "Bad & personlig pleje",
    "keywords": [
      "håndsæbe"
    ]
  },
  {
    "id": "pantry-shampoo",
    "name": "Shampoo",
    "category": "Bad & personlig pleje",
    "keywords": [
      "shampoo"
    ]
  },
  {
    "id": "pantry-balsam",
    "name": "Balsam",
    "category": "Bad & personlig pleje",
    "keywords": [
      "balsam"
    ]
  },
  {
    "id": "pantry-bodywash",
    "name": "Bodywash",
    "category": "Bad & personlig pleje",
    "keywords": [
      "bodywash"
    ]
  },
  {
    "id": "pantry-deodorant",
    "name": "Deodorant",
    "category": "Bad & personlig pleje",
    "keywords": [
      "deodorant"
    ]
  },
  {
    "id": "pantry-tandpasta",
    "name": "Tandpasta",
    "category": "Bad & personlig pleje",
    "keywords": [
      "tandpasta"
    ]
  },
  {
    "id": "pantry-tandboerster",
    "name": "Tandbørster",
    "category": "Bad & personlig pleje",
    "keywords": [
      "tandbørster"
    ]
  },
  {
    "id": "pantry-tandtrad",
    "name": "Tandtråd",
    "category": "Bad & personlig pleje",
    "keywords": [
      "tandtråd"
    ]
  },
  {
    "id": "pantry-barberblade",
    "name": "Barberblade",
    "category": "Bad & personlig pleje",
    "keywords": [
      "barberblade"
    ]
  },
  {
    "id": "pantry-barbergel",
    "name": "Barbergel",
    "category": "Bad & personlig pleje",
    "keywords": [
      "barbergel"
    ]
  },
  {
    "id": "pantry-bodylotion",
    "name": "Bodylotion",
    "category": "Bad & personlig pleje",
    "keywords": [
      "bodylotion"
    ]
  },
  {
    "id": "pantry-laebepomade",
    "name": "Læbepomade",
    "category": "Bad & personlig pleje",
    "keywords": [
      "læbepomade"
    ]
  },
  {
    "id": "pantry-vatpinde",
    "name": "Vatpinde",
    "category": "Bad & personlig pleje",
    "keywords": [
      "vatpinde"
    ]
  },
  {
    "id": "pantry-vatrondeller",
    "name": "Vatrondeller",
    "category": "Bad & personlig pleje",
    "keywords": [
      "vatrondeller"
    ]
  },
  {
    "id": "pantry-plastre-i-forskellige-stoerrelser",
    "name": "Plastre i forskellige størrelser",
    "category": "Husapotek",
    "keywords": [
      "plastre i forskellige størrelser"
    ]
  },
  {
    "id": "pantry-sarvask",
    "name": "Sårvask",
    "category": "Husapotek",
    "keywords": [
      "sårvask"
    ]
  },
  {
    "id": "pantry-sterile-kompresser",
    "name": "Sterile kompresser",
    "category": "Husapotek",
    "keywords": [
      "sterile kompresser"
    ]
  },
  {
    "id": "pantry-forbinding",
    "name": "Forbinding",
    "category": "Husapotek",
    "keywords": [
      "forbinding"
    ]
  },
  {
    "id": "pantry-termometer",
    "name": "Termometer",
    "category": "Husapotek",
    "keywords": [
      "termometer"
    ]
  },
  {
    "id": "pantry-pincet",
    "name": "Pincet",
    "category": "Husapotek",
    "keywords": [
      "pincet"
    ]
  },
  {
    "id": "pantry-saltvand",
    "name": "Saltvand",
    "category": "Husapotek",
    "keywords": [
      "saltvand"
    ]
  },
  {
    "id": "pantry-smertestillende-til-voksne",
    "name": "Smertestillende til voksne",
    "category": "Husapotek",
    "keywords": [
      "smertestillende til voksne"
    ]
  },
  {
    "id": "pantry-alderssvarende-feber-smertestillende-til-boern",
    "name": "Alderssvarende feber-/smertestillende til børn",
    "category": "Husapotek",
    "keywords": [
      "alderssvarende feber-/smertestillende til børn"
    ]
  },
  {
    "id": "pantry-koelepose",
    "name": "Kølepose",
    "category": "Husapotek",
    "keywords": [
      "kølepose"
    ]
  },
  {
    "id": "pantry-myggemiddel-efter-behov",
    "name": "Myggemiddel efter behov",
    "category": "Husapotek",
    "keywords": [
      "myggemiddel efter behov"
    ]
  },
  {
    "id": "pantry-aa-batterier",
    "name": "AA-batterier",
    "category": "Småting & praktisk",
    "keywords": [
      "aa-batterier"
    ]
  },
  {
    "id": "pantry-aaa-batterier",
    "name": "AAA-batterier",
    "category": "Småting & praktisk",
    "keywords": [
      "aaa-batterier"
    ]
  },
  {
    "id": "pantry-taendstikker-lighter",
    "name": "Tændstikker/lighter",
    "category": "Småting & praktisk",
    "keywords": [
      "tændstikker/lighter"
    ]
  },
  {
    "id": "pantry-tape",
    "name": "Tape",
    "category": "Småting & praktisk",
    "keywords": [
      "tape"
    ]
  },
  {
    "id": "pantry-pakketape",
    "name": "Pakketape",
    "category": "Småting & praktisk",
    "keywords": [
      "pakketape"
    ]
  },
  {
    "id": "pantry-saks",
    "name": "Saks",
    "category": "Småting & praktisk",
    "keywords": [
      "saks"
    ]
  },
  {
    "id": "pantry-lim",
    "name": "Lim",
    "category": "Småting & praktisk",
    "keywords": [
      "lim"
    ]
  },
  {
    "id": "pantry-kuglepenne",
    "name": "Kuglepenne",
    "category": "Småting & praktisk",
    "keywords": [
      "kuglepenne"
    ]
  },
  {
    "id": "pantry-permanent-marker",
    "name": "Permanent marker",
    "category": "Småting & praktisk",
    "keywords": [
      "permanent marker"
    ]
  },
  {
    "id": "pantry-handsprit",
    "name": "Håndsprit",
    "category": "Småting & praktisk",
    "keywords": [
      "håndsprit"
    ]
  }
];

function inferPantryCategory(name){
  const n=String(name||'').toLowerCase();
  if(/ble|vådserviet|skumklud|blepose|olivy|børneshampoo|børnetand|klemmepose|nemme snacks/.test(n))return 'Børn';
  if(/opvask|afspænd|filtersalt|rengøring|rens|kalkfjerner|glasrens|svamp|gummihandsk/.test(n))return 'Rengøring';
  if(/vaskemiddel|pletfjerner|uldvask|skyllemiddel|vaskepose/.test(n))return 'Tøjvask';
  if(/plaster|sårvask|kompres|forbinding|termometer|pincet|saltvand|smertestillende|feber|kølepose|myggemiddel/.test(n))return 'Husapotek';
  if(/toiletpapir|køkkenrulle|serviet|bagepapir|stanniol|frysepose|affaldspose|ziplock|elastik|klemme/.test(n))return 'Papirvarer & husholdning';
  if(/shampoo|balsam|bodywash|deodorant|tandpasta|tandbørst|tandtråd|barber|bodylotion|læbepomade|vatpind|vatrondel|håndsæbe/.test(n))return 'Bad & personlig pleje';
  if(/batteri|tændstik|lighter|tape|saks|lim|kuglepen|marker|håndsprit/.test(n))return 'Småting & praktisk';
  if(/kaffe|\bte\b|danskvand|kakao|sodavand/.test(n))return 'Voksne · Kaffe & drikke';
  if(/frost|ærter|croissant/.test(n))return 'Fryser';
  if(/æg|smør|yoghurt|mælk|ost|parmesan|avocado|citron|lime|gulerod|kartoff|agurk|løg|hvidløg|banan|æble|pære|bær/.test(n))return 'Mad · Køl & frisk';
  return 'Mad · Tørvarer & køkkenskab';
}
function loadHouseholdState(){
  try{pantryState=JSON.parse(localStorage.getItem(pantryKey)||'{}')||{}}catch(e){pantryState={}}
  try{shoppingChecks=JSON.parse(localStorage.getItem(shoppingChecksKey)||'{}')||{}}catch(e){shoppingChecks={}}
  try{customRecipes=JSON.parse(localStorage.getItem(customRecipesKey)||'[]')||[]}catch(e){customRecipes=[]}
  try{planHistory=JSON.parse(localStorage.getItem(planHistoryKey)||'[]')||[]}catch(e){planHistory=[]}
  if(!Array.isArray(pantryState.custom))pantryState.custom=[];
  pantryState.custom=pantryState.custom.map(item=>({...item,category:(!item.category||item.category==='Egne varer')?inferPantryCategory(item.name):item.category}));
  if(!pantryState.items||typeof pantryState.items!=='object')pantryState.items={};
  if(!Array.isArray(customRecipes))customRecipes=[];
  if(!Array.isArray(planHistory))planHistory=[];
}
function rebuildRecipes(){recipes=[...baseRecipes,...customRecipes]}
function saveHouseholdStateLocal(){localStorage.setItem(pantryKey,JSON.stringify(pantryState));localStorage.setItem(shoppingChecksKey,JSON.stringify(shoppingChecks));localStorage.setItem(customRecipesKey,JSON.stringify(customRecipes));localStorage.setItem(planHistoryKey,JSON.stringify(planHistory))}
async function saveHouseholdStateCloud(){
  saveHouseholdStateLocal();
  try{
    const remote=await fetchCloudPlan()||{};
    remote.recipeFeedback=recipeFeedback;
    remote.pantryState=pantryState;
    remote.shoppingChecks=shoppingChecks;
    remote.customRecipes=customRecipes;
    remote.planHistory=planHistory;
    await saveCloudState(remote);
    if(currentPlan){currentPlan.pantryState=pantryState;currentPlan.shoppingChecks=shoppingChecks;currentPlan.customRecipes=customRecipes;currentPlan.planHistory=planHistory;localStorage.setItem('kostkompas-current-plan',JSON.stringify(currentPlan))}
  }catch(e){console.warn('Household cloud save failed',e)}
}
function allPantryItems(){const seen=new Set();return [...defaultPantryItems,...(pantryState.custom||[])].filter(item=>{const k=String(item.name||'').trim().toLowerCase();if(!k||seen.has(k))return false;seen.add(k);return true})}
function pantryHas(id){return !!pantryState.items?.[id]}
function pantryMatches(name){
  const n=normName(name).toLowerCase();
  return allPantryItems().some(item=>pantryHas(item.id)&&(item.keywords||[item.name]).some(k=>n.includes(String(k).toLowerCase())));
}


// ----- V2.4: Fælles aktiv madplan via Supabase -----
const SUPABASE_URL='https://rjipiaghngxzaqgmcawr.supabase.co';
const SUPABASE_KEY='sb_publishable_ceyzhUI2V1kIKTpbQTZ0fQ_mJoT2NHI';
let cloudSession=null;
const sessionKey='kostkompas-supabase-session';
function loadCloudSession(){try{cloudSession=JSON.parse(localStorage.getItem(sessionKey)||'null')}catch(e){cloudSession=null}}
function saveCloudSession(s){cloudSession=s;if(s)localStorage.setItem(sessionKey,JSON.stringify(s));else localStorage.removeItem(sessionKey)}
function sessionValid(){return cloudSession?.access_token && (!cloudSession.expires_at || cloudSession.expires_at*1000>Date.now()+60000)}
async function refreshCloudSession(){
  if(sessionValid())return true;
  if(!cloudSession?.refresh_token)return false;
  try{
    const r=await fetch(`${SUPABASE_URL}/auth/v1/token?grant_type=refresh_token`,{method:'POST',headers:{'apikey':SUPABASE_KEY,'Content-Type':'application/json'},body:JSON.stringify({refresh_token:cloudSession.refresh_token})});
    if(!r.ok){if(r.status===400||r.status===401)saveCloudSession(null);return false} const d=await r.json(); d.expires_at=Math.floor(Date.now()/1000)+(d.expires_in||3600); saveCloudSession(d); return true;
  }catch(e){console.warn('Kunne ikke forny login lige nu',e);return !!cloudSession?.access_token}
}
async function cloudLogin(email,password){
  const r=await fetch(`${SUPABASE_URL}/auth/v1/token?grant_type=password`,{method:'POST',headers:{'apikey':SUPABASE_KEY,'Content-Type':'application/json'},body:JSON.stringify({email,password})});
  if(!r.ok){let d={};try{d=await r.json()}catch(e){};throw new Error(d.error_description||d.msg||'Login mislykkedes')}
  const d=await r.json();d.expires_at=Math.floor(Date.now()/1000)+(d.expires_in||3600);saveCloudSession(d);return d;
}
async function cloudLogout(){saveCloudSession(null);currentPlan=null;recipeFeedback={};pantryState={};shoppingChecks={};customRecipes=[];planHistory=[];localStorage.removeItem('kostkompas-current-plan');localStorage.removeItem(feedbackKey);localStorage.removeItem(pantryKey);localStorage.removeItem(shoppingChecksKey);localStorage.removeItem(customRecipesKey);localStorage.removeItem(planHistoryKey);rebuildRecipes();loginScreen('Du er logget ud.');}
async function cloudHeaders(){if(!await refreshCloudSession())return null;return {'apikey':SUPABASE_KEY,'Authorization':`Bearer ${cloudSession.access_token}`,'Content-Type':'application/json'};}
async function fetchCloudPlan(){
  const h=await cloudHeaders();if(!h)return null;
  const r=await fetch(`${SUPABASE_URL}/rest/v1/active_plan?id=eq.1&select=plan_data,updated_at`,{headers:h});
  if(!r.ok)throw new Error('Kunne ikke hente den fælles madplan');const rows=await r.json();return rows[0]?.plan_data||{};
}
async function saveCloudState(state){
  const h=await cloudHeaders();if(!h)return;
  const r=await fetch(`${SUPABASE_URL}/rest/v1/active_plan?id=eq.1`,{method:'PATCH',headers:{...h,'Prefer':'return=minimal'},body:JSON.stringify({plan_data:state||{},updated_at:new Date().toISOString()})});
  if(!r.ok)console.warn('Cloud save failed',await r.text());
}
async function saveCloudPlan(plan=currentPlan){
  if(!plan)return;
  plan.recipeFeedback=recipeFeedback;plan.pantryState=pantryState;plan.shoppingChecks=shoppingChecks;plan.customRecipes=customRecipes;plan.planHistory=planHistory;
  localStorage.setItem('kostkompas-current-plan',JSON.stringify(plan));
  await saveCloudState(plan);
}
function persistPlan(){if(!currentPlan)return;currentPlan.recipeFeedback=recipeFeedback;currentPlan.pantryState=pantryState;currentPlan.shoppingChecks=shoppingChecks;currentPlan.customRecipes=customRecipes;currentPlan.planHistory=planHistory;localStorage.setItem('kostkompas-current-plan',JSON.stringify(currentPlan));saveCloudPlan(currentPlan).catch(console.warn)}
function loadRecipeFeedback(){try{recipeFeedback=JSON.parse(localStorage.getItem(feedbackKey)||'{}')||{}}catch(e){recipeFeedback={}}}
function persistRecipeFeedbackLocal(){localStorage.setItem(feedbackKey,JSON.stringify(recipeFeedback))}
async function saveRecipeFeedbackCloud(){
  persistRecipeFeedbackLocal();
  if(currentPlan){currentPlan.recipeFeedback=recipeFeedback;persistPlan();return}
  try{const remote=await fetchCloudPlan()||{};remote.recipeFeedback=recipeFeedback;await saveCloudState(remote)}catch(e){console.warn('Feedback cloud save failed',e)}
}
function loginScreen(message=''){
  app.innerHTML=`<div class="login-shell"><section class="login-card"><div class="brand">Familiens Kostkompas</div><h1>Familielogin</h1><p>Log ind for at åbne den samme aktive madplan på computer og telefon.</p>${message?`<div class="login-message">${message}</div>`:''}<form onsubmit="submitFamilyLogin(event)"><label>E-mail</label><input id="login-email" type="email" autocomplete="username" required><label>Adgangskode</label><input id="login-password" type="password" autocomplete="current-password" required><button class="btn" type="submit">Log ind</button></form><button class="text-link" onclick="forgotPasswordScreen()">Glemt adgangskode?</button><p class="small muted">Brug den Supabase-bruger, du allerede har oprettet.</p></section></div>`;
}
async function submitFamilyLogin(e){
  e.preventDefault();const btn=e.target.querySelector('button');btn.disabled=true;btn.textContent='Logger ind…';
  try{await cloudLogin(document.getElementById('login-email').value.trim(),document.getElementById('login-password').value);await syncAfterLogin();home()}catch(err){loginScreen('Login kunne ikke gennemføres. Kontrollér e-mail og adgangskode.')} 
}
function appBaseUrl(){return `${location.origin}${location.pathname}`}
function forgotPasswordScreen(message=''){
  app.innerHTML=`<div class="login-shell"><section class="login-card"><div class="brand">Familiens Kostkompas</div><h1>Nulstil adgangskode</h1><p>Skriv din e-mail. Så sender Supabase et link, der åbner Kostkompasset og lader dig vælge en ny adgangskode.</p>${message?`<div class="login-message ${message.startsWith('✓')?'success':''}">${message}</div>`:''}<form onsubmit="requestPasswordReset(event)"><label>E-mail</label><input id="reset-email" type="email" autocomplete="email" required><button class="btn" type="submit">Send reset-link</button></form><button class="text-link" onclick="loginScreen()">← Tilbage til login</button></section></div>`;
}
async function requestPasswordReset(e){
  e.preventDefault();const btn=e.target.querySelector('button');btn.disabled=true;btn.textContent='Sender…';
  const email=document.getElementById('reset-email').value.trim();
  try{
    const redirectUrl='https://heidimariarasmussen-ctrl.github.io/Familiens-Kostkompas/';
    const r=await fetch(`${SUPABASE_URL}/auth/v1/recover?redirect_to=${encodeURIComponent(redirectUrl)}`,{method:'POST',headers:{'apikey':SUPABASE_KEY,'Content-Type':'application/json'},body:JSON.stringify({email})});
    if(!r.ok){let d={};try{d=await r.json()}catch(_e){};throw new Error(d.msg||d.error_description||'Kunne ikke sende mail')}
    forgotPasswordScreen('✓ Reset-link er sendt. Tjek din e-mail.');
  }catch(err){
    const msg=(err.message||'').toLowerCase().includes('rate')?'Der er sendt for mange mails på kort tid. Vent et øjeblik og prøv igen.':'Kunne ikke sende reset-mailen. Prøv igen om lidt.';
    forgotPasswordScreen(msg);
  }
}
function parseRecoveryHash(){
  const raw=location.hash.replace(/^#/,'');if(!raw)return null;
  const p=new URLSearchParams(raw);if(p.get('type')!=='recovery'||!p.get('access_token'))return null;
  const expiresIn=Number(p.get('expires_in')||3600);
  return {access_token:p.get('access_token'),refresh_token:p.get('refresh_token')||'',token_type:p.get('token_type')||'bearer',expires_in:expiresIn,expires_at:Math.floor(Date.now()/1000)+expiresIn,type:'recovery'};
}
function newPasswordScreen(message=''){
  app.innerHTML=`<div class="login-shell"><section class="login-card"><div class="brand">Familiens Kostkompas</div><h1>Vælg ny adgangskode</h1><p>Reset-linket er godkendt. Skriv din nye adgangskode to gange.</p>${message?`<div class="login-message">${message}</div>`:''}<form onsubmit="submitNewPassword(event)"><label>Ny adgangskode</label><input id="new-password" type="password" autocomplete="new-password" minlength="8" required><label>Gentag adgangskode</label><input id="new-password-2" type="password" autocomplete="new-password" minlength="8" required><button class="btn" type="submit">Gem ny adgangskode</button></form><p class="small muted">Brug mindst 8 tegn.</p></section></div>`;
}
async function submitNewPassword(e){
  e.preventDefault();const p1=document.getElementById('new-password').value,p2=document.getElementById('new-password-2').value;
  if(p1!==p2){newPasswordScreen('De to adgangskoder er ikke ens.');return}
  const btn=e.target.querySelector('button');btn.disabled=true;btn.textContent='Gemmer…';
  try{
    const r=await fetch(`${SUPABASE_URL}/auth/v1/user`,{method:'PUT',headers:{'apikey':SUPABASE_KEY,'Authorization':`Bearer ${cloudSession.access_token}`,'Content-Type':'application/json'},body:JSON.stringify({password:p1})});
    if(!r.ok){let d={};try{d=await r.json()}catch(_e){};throw new Error(d.msg||d.error_description||'Kunne ikke gemme adgangskoden')}
    const user=await r.json();cloudSession.user=user;saveCloudSession(cloudSession);history.replaceState({},document.title,appBaseUrl());
    await syncAfterLogin();home();
    setTimeout(()=>alert('Din nye adgangskode er gemt. Kostkompasset er nu logget ind.'),100);
  }catch(err){newPasswordScreen('Kunne ikke gemme den nye adgangskode. Bed om et nyt reset-link og prøv igen.')}
}
async function syncAfterLogin(){
  loadRecipeFeedback();loadHouseholdState();
  let local=null;try{local=JSON.parse(localStorage.getItem('kostkompas-current-plan')||'null')}catch(e){}
  const localHasPlan=local && Array.isArray(local.items) && local.items.length;
  const remote=await fetchCloudPlan()||{};
  const remoteHasPlan=Array.isArray(remote.items) && remote.items.length;
  const remoteFeedback=remote.recipeFeedback&&typeof remote.recipeFeedback==='object'?remote.recipeFeedback:{};
  if(Object.keys(remoteFeedback).length){recipeFeedback=remoteFeedback;persistRecipeFeedbackLocal()}
  else if(Object.keys(recipeFeedback).length){remote.recipeFeedback=recipeFeedback;await saveCloudState(remote)}
  const remotePantry=remote.pantryState&&typeof remote.pantryState==='object'?remote.pantryState:null;
  const remoteChecks=remote.shoppingChecks&&typeof remote.shoppingChecks==='object'?remote.shoppingChecks:null;
  const remoteCustom=Array.isArray(remote.customRecipes)?remote.customRecipes:null;
  const remoteHistory=Array.isArray(remote.planHistory)?remote.planHistory:null;
  if(remotePantry){pantryState=remotePantry;if(!Array.isArray(pantryState.custom))pantryState.custom=[];pantryState.custom=pantryState.custom.map(item=>({...item,category:(!item.category||item.category==='Egne varer')?inferPantryCategory(item.name):item.category}));if(!pantryState.items)pantryState.items={}}
  else if(Object.keys(pantryState.items||{}).length||(pantryState.custom||[]).length)remote.pantryState=pantryState;
  if(remoteChecks)shoppingChecks=remoteChecks;else if(Object.keys(shoppingChecks).length)remote.shoppingChecks=shoppingChecks;
  if(remoteCustom){customRecipes=remoteCustom}else if(customRecipes.length)remote.customRecipes=customRecipes;
  if(remoteHistory){planHistory=remoteHistory}else if(planHistory.length)remote.planHistory=planHistory;
  rebuildRecipes();
  saveHouseholdStateLocal();
  if(remoteHasPlan){currentPlan=remote;currentPlan.recipeFeedback=recipeFeedback;currentPlan.pantryState=pantryState;currentPlan.shoppingChecks=shoppingChecks;currentPlan.customRecipes=customRecipes;currentPlan.planHistory=planHistory;localStorage.setItem('kostkompas-current-plan',JSON.stringify(currentPlan));}
  else if(localHasPlan){currentPlan=local;currentPlan.recipeFeedback=recipeFeedback;currentPlan.pantryState=pantryState;currentPlan.shoppingChecks=shoppingChecks;currentPlan.customRecipes=customRecipes;currentPlan.planHistory=planHistory;await saveCloudPlan(currentPlan);}
  else {currentPlan=null;if(!remotePantry||!remoteChecks){remote.pantryState=pantryState;remote.shoppingChecks=shoppingChecks;await saveCloudState(remote)}}
}
function cloudBadge(){return cloudSession?.user?.email?`<button class="sync-pill" onclick="cloudLogout()" title="Log ud">☁ Synkroniseret</button>`:''}
async function startApp(){
  loadRecipeFeedback();loadHouseholdState();
  loadCloudSession();
  const recovery=parseRecoveryHash();
  if(recovery){saveCloudSession(recovery);newPasswordScreen();return}
  if(await refreshCloudSession()){try{await syncAfterLogin();home()}catch(e){console.warn(e);restorePlan();home()}}else loginScreen();
}

const app=document.getElementById('app');
const emoji={"Morgenmad":"🥣","Frokost":"🥗","Aftensmad":"🍲","Mellemmåltider":"🍌","Børnefavoritter 2.0":"💛"};
const favs=()=>JSON.parse(localStorage.getItem('kostkompas-favs')||'[]');
const saveFavs=x=>localStorage.setItem('kostkompas-favs',JSON.stringify(x));
const nav=()=>`<nav class="bottomnav"><button onclick="home()">🏠<br>Hjem</button><button onclick="library()">📚<br>Opskrifter</button><button onclick="planner()">📅<br>Madplan</button><button onclick="pantry()">🏡<br>Basislager</button><button onclick="favorites()">♥<br>Favoritter</button><button onclick="knowledge()">🧭<br>Kompas</button></nav>`;
const siteHeader=()=>`<header class="site-header"><button class="site-brand" onclick="home()" aria-label="Gå til forsiden"><span class="logo-mark" aria-hidden="true"><svg viewBox="0 0 64 64" role="img"><circle cx="32" cy="32" r="29" fill="#fffaf2" stroke="#245045" stroke-width="2.5"/><path d="M32 49c-7-5-14-10-14-18 0-5 3-8 7-8 3 0 6 2 7 5 2-3 4-5 8-5 4 0 7 3 7 8 0 8-8 13-15 18z" fill="#de7d58"/><path d="M31 25c-7-1-12-6-13-13 7 1 12 6 13 13z" fill="#6e8f74"/><path d="M34 24c1-7 6-12 13-13-1 7-6 12-13 13z" fill="#3f6b58"/><path d="M32 26V14" stroke="#245045" stroke-width="2" stroke-linecap="round"/></svg></span><span class="site-brand-copy"><strong>Familiens Kostkompas</strong><small>Næringstæt · realistisk · børnevenlig familiemad</small></span></button>${cloudBadge()}</header>`;
function recipeMedia(r,cls='photo'){return r.image?`<img class="${cls}" src="${r.image}" alt="${escapeHtml(r.name)}">`:`<div class="${cls} custom-recipe-placeholder"><span>🍽️</span><small>${r.source?'Det Barnemad':'Familiens egen'}</small></div>`}
function card(r){return `<article class="card" onclick="showRecipe('${r.id}')">${recipeMedia(r)}<div class="card-body"><span class="badge">${r.category}</span>${r.source?'<span class="custom-badge">Det Barnemad</span>':''}${r.personalOwner?`<span class="custom-badge">${r.personalOwner==='alex'?'Alex-favorit':'Heidi-favorit'}</span>`:''}${r.comfortOption?'<span class="custom-badge">Kun Alex + Heidi</span>':''}${r.isCustom?'<span class="custom-badge">Egen ret</span>':''}<h3>${escapeHtml(r.source?r.name.replace(/ · Det Barnemad$/,''):r.name)}</h3><div class="meta">${r.active||''} aktiv · ${r.total||''}</div></div></article>`}
function home(){const hasPlan=!!currentPlan?.items?.length;app.innerHTML=`<div class="shell">${siteHeader()}<section class="hero"><div class="hero-copy"><h1>Hvad skal vi spise?</h1><p>80 familieopskrifter + Det Barnemad + personlige voksenfavoritter + jeres egne retter + Børnefavoritter 2.0. Find en ret nu, gem favoritter eller lad Kostkompasset lave en personlig madplan med rester og indkøbsliste.</p><div class="actions home-actions"><button class="btn home-action action-plan" onclick="${hasPlan?'renderCurrentPlan()':'planner()'}"><span>📅</span>Nuværende madplan</button><button class="btn home-action action-quick" onclick="quickNow()"><span>⚡</span>Jeg skal bruge noget hurtigt nu</button><button class="btn home-action action-shopping" onclick="${hasPlan?'shoppingList()':'planner()'}"><span>🛒</span>Indkøbsliste</button><button class="btn home-action action-today" onclick="planToday()"><span>✓</span>Planlæg i dag</button><button class="btn home-action action-recipes" onclick="library()"><span>📖</span>Se alle opskrifter</button><button class="btn home-action action-pantry" onclick="pantry()"><span>🏡</span>Basislager</button><button class="btn home-action action-recipes" onclick="library('Det Barnemad')"><span>🌿</span>Det Barnemad · ${recipes.filter(r=>r.source).length} opskrifter</button></div>${hasPlan?'':`<p class="home-plan-hint">Du har ingen nuværende madplan endnu. Tryk på <b>Nuværende madplan</b> for at lave den første.</p>`}</div><div class="hero-art"><img src="familien-forside.png" alt="Familien samlet omkring spisebordet"></div></section><div class="home-section-head"><span class="eyebrow">Gå på opdagelse</span><h2>Find efter måltid</h2></div><div class="grid meal-category-grid">${["Morgenmad","Frokost","Aftensmad","Mellemmåltider"].map(c=>`<div class="cat cat-${c.toLowerCase().replace('å','a').replace('ø','o')}" onclick="library('${c}')"><span>${emoji[c]}</span><h3>${c}</h3><div class="small">${recipes.filter(r=>r.category===c).length} opskrifter</div></div>`).join('')}</div><div class="section-title inspiration-title"><div><span class="eyebrow">Fra opskriftsbiblioteket</span><h2>Inspiration</h2></div><button class="btn secondary" onclick="library('Børnefavoritter 2.0')">Børnefavoritter 2.0</button></div><div class="cards">${pickInspiration().map(card).join('')}</div></div>${nav()}`}
function pickInspiration(){return ['aftensmad-1','morgenmad-4','frokost-15'].map(id=>recipes.find(r=>r.id===id)).filter(Boolean)}
function sourceLibraryMatches(r,cat){return !cat||cat==='Det Barnemad'?(!cat||!!r.source):cat.startsWith('Det Barnemad: ')?r.sourceCategory===cat.slice(14):r.category===cat}
function library(cat){currentCategory=cat||null;const sourceView=cat==='Det Barnemad'||String(cat||'').startsWith('Det Barnemad: ');const rs=recipes.filter(r=>sourceLibraryMatches(r,cat));const sourceGroups=['Bagværk','Kød og grønt','Søde snacks','Salte snacks','Grød og mos','Is og smoothies'];const sourceTabs=sourceView?`<p class="muted">113 opskrifter fra Det Barnemad af Ophelia Thomhav. Originale batchmængder med valgfrie sundhedstweaks.</p><div class="actions" style="flex-wrap:wrap;margin-bottom:12px"><button class="btn secondary" onclick="library('Det Barnemad')">Alle</button>${sourceGroups.map(g=>`<button class="btn secondary" onclick="library('Det Barnemad: ${g}')">${g} · ${recipes.filter(r=>r.sourceCategory===g).length}</button>`).join('')}</div>`:'';
app.innerHTML=`<div class="shell">${siteHeader()}<div class="section-title"><h2>${cat||'Alle opskrifter'}</h2><div class="actions"><button class="btn secondary" onclick="library('Det Barnemad')">🌿 Det Barnemad</button><button class="btn secondary" onclick="customRecipeEditor()">➕ Egen ret</button><button class="btn secondary" onclick="home()">← Tilbage</button></div></div>${sourceTabs}<input class="search" id="q" placeholder="Søg efter ret eller ingrediens…" oninput="filterList()"><div class="cards" id="cards">${rs.map(card).join('')}</div></div>${nav()}`}
function filterList(){const q=document.getElementById('q').value.toLowerCase();let rs=recipes.filter(r=>sourceLibraryMatches(r,currentCategory));rs=rs.filter(r=>r.name.toLowerCase().includes(q)||String(r.sourceCategory||'').toLowerCase().includes(q)||safeRecipeIngredients(r).join(' ').toLowerCase().includes(q));document.getElementById('cards').innerHTML=rs.map(card).join('')||'<div class="empty">Ingen resultater.</div>'}
function showRecipe(id){recipeViewContext=null;scale=1;renderRecipe(id)}
function recipeBackButton(r){if(recipeViewContext)return `<button class="btn secondary" onclick="returnFromRecipeContext()">← Madplan</button>`;if(r.source)return `<button class="btn secondary" onclick="library('Det Barnemad')">← Det Barnemad</button>`;return `<button class="btn secondary" onclick="library('${r.category}')">← ${r.category}</button>`}
function returnFromRecipeContext(){const source=recipeViewContext?.source||'current';recipeViewContext=null;scale=1;if(source==='draft')renderFlexibleDraft();else renderCurrentPlan()}
function combinePortionLines(groups){const map=new Map(),order=[];for(const lines of groups){for(const raw of (lines||[])){const q=parseIngredient(raw,1),key=q.name+'|'+q.unit;if(!map.has(key)){map.set(key,{...q,qty:q.qty||0,count:q.qty?0:1});order.push(key)}else{const v=map.get(key);if(q.qty)v.qty+=q.qty;else v.count+=1}}}return order.map(k=>{const v=map.get(k);if(v.qty)return fmtItem(v);if(v.count>1)return `${v.count} × ${v.raw}`;return v.raw})}
function recipeContextDetails(r){if(r.source&&recipeViewContext?.recipeId===r.id)return {label:r.portion,ingredients:r.ingredients,note:'Bogens oprindelige batch bruges for de valgte personer. Gem overskud som rester eller i fryseren. Mængden er ikke individuelt skaleret.'};if(!recipeViewContext||recipeViewContext.recipeId!==r.id)return {label:r.portion,ingredients:r.ingredients,note:''};if(r.adultOnly && window.PLAN_RECIPE_RULES?.[r.id]?.audience!=='family'){const ids=recipeViewContext.consumerIds||[];const allowed=ids.filter(id=>!r.audience||r.audience.includes(id));return {label:allowed.map(id=>flexPeople.find(p=>p.id===id)?.name).filter(Boolean).join(' + ')||r.portion,ingredients:r.ingredients,note:r.comfortOption?'Voksen-snack til den valgte profil.':'Personlig voksenopskrift til den valgte profil.'};}const ids=recipeViewContext.consumerIds||[],adults=ids.filter(x=>x==='alex'||x==='heidi').length,kids=ids.includes('kids');const data=portionData[r.id];const names=ids.map(id=>flexPeople.find(p=>p.id===id)?.name).filter(Boolean);let ingredients=r.ingredients,label=names.join(' + ')||r.portion,note='';if(data){if(adults===2&&kids)ingredients=data.family||r.ingredients;else if(adults===1&&!kids)ingredients=data.adult||r.ingredients;else if(adults===0&&kids)ingredients=data.kids2||r.ingredients;else if(adults===2&&!kids)ingredients=combinePortionLines([data.adult,data.adult]);else if(adults===1&&kids)ingredients=combinePortionLines([data.adult,data.kids2]);note='Mængderne er automatisk tilpasset de personer, der spiser denne ret i madplanen.'}else if(r.isCustom){note='Denne egen ret har ikke kuraterede portionsmængder endnu, så ingredienslisten vises som den er skrevet.'}return {label,ingredients,note}}
function showFlexRecipe(dayIndex,key,personId='shared',source='current'){const plan=flexPlanForSource(source);if(!plan)return;const st=flexMealState(plan.items[dayIndex],key);let recipeId='';if(st.mode==='shared')recipeId=st.sharedId;else recipeId=st.assignments[personId];if(!recipeId||recipeId===FLEX_OUT)return;let consumerIds=[];if(st.mode==='shared')consumerIds=flexPeople.map(p=>p.id);else consumerIds=flexPeople.filter(p=>st.assignments[p.id]===recipeId).map(p=>p.id);recipeViewContext={source,dayIndex,key,recipeId,consumerIds};scale=1;renderRecipe(recipeId)}
function adultNutritionHtml(r){
  if(r.source)return '<section class="adult-macro-card"><h3>Næringsindhold</h3><p>Original batch · ikke beregnet pr. voksen endnu.</p></section>';if(typeof window.recipeAdultNutrition!=='function')return '';
  let n;try{n=window.recipeAdultNutrition(r,shoppingV4)}catch(e){console.warn('Voksen-makro kunne ikke beregnes:',r.id,e);return '<section class="adult-macro-card"><h3>Næringsindhold · 1 voksen</h3><p>Estimatet kan ikke vises endnu.</p></section>'}
  if(n.status==='unavailable')return r.isCustom?'':'<section class="adult-macro-card"><h3>Næringsindhold · 1 voksen</h3><p>'+escapeHtml(n.note)+'</p></section>';
  if(n.status==='variable')return '<section class="adult-macro-card" aria-label="Variabelt næringsindhold for én voksen"><span class="adult-macro-eyebrow">VEJLEDENDE NÆRINGSINDHOLD</span><h3>1 voksen · afhænger af resterne</h3><p>'+escapeHtml(n.note)+' Derfor viser vi ikke et misvisende fast kcal-tal.</p></section>';
  const fmt=x=>Number(x).toLocaleString('da-DK',{maximumFractionDigits:1});
  return '<section class="adult-macro-card" aria-label="Estimeret næringsindhold for én voksen">'+
    '<span class="adult-macro-eyebrow">VEJLEDENDE NÆRINGSINDHOLD · 1 VOKSENPORTION</span>'+
    '<div class="adult-macro-summary"><div><strong class="adult-macro-kcal">≈ '+fmt(n.kcal)+' <small>kcal</small></strong><span class="adult-macro-sub">Samlet energi</span></div><span class="adult-macro-estimate">Beregnet estimat</span></div>'+
    '<div class="adult-macro-grid">'+
      '<div><strong>'+fmt(n.protein)+' g</strong><span>Protein · '+n.share.protein+' E%</span></div>'+
      '<div><strong>'+fmt(n.carbs)+' g</strong><span>Kulhydrat · '+n.share.carbs+' E%</span></div>'+
      '<div><strong>'+fmt(n.fat)+' g</strong><span>Fedt · '+n.share.fat+' E%</span></div>'+
    '</div>'+
    '<div class="adult-macro-track" role="img" aria-label="Energifordeling: protein '+n.share.protein+' procent, kulhydrat '+n.share.carbs+' procent, fedt '+n.share.fat+' procent"><span class="adult-macro-protein" style="width:'+n.share.protein+'%"></span><span class="adult-macro-carb" style="width:'+n.share.carbs+'%"></span><span class="adult-macro-fat" style="width:'+n.share.fat+'%"></span></div>'+
    '<p class="adult-macro-note">'+escapeHtml(n.basis)+'. '+escapeHtml(n.note)+' <b>Tallene gælder altid én voksen, også hvis du vælger dobbelt portion eller planlægger til børnene.</b></p>'+
  '</section>';
}
function renderRecipe(id){const r=recipes.find(x=>x.id===id);if(!r){library();return}const is=favs().includes(id),ctx=recipeContextDetails(r),ctxNote=ctx.note?`<div class="note portion-context-note"><b>Planlagt portion: ${escapeHtml(ctx.label)}</b><br>${ctx.note}</div>`:'';app.innerHTML=`<div class="shell">${siteHeader()}${recipeBackButton(r)}<article class="recipe"><button class="heart" onclick="toggleFav('${id}')">${is?'♥':'♡'}</button>${r.isCustom?`<div class="recipe-custom-actions"><button class="btn secondary small" onclick="customRecipeEditor('${id}')">Redigér egen ret</button><button class="text-link danger" onclick="deleteCustomRecipe('${id}')">Slet</button></div>`:''}${recipeMedia(r,'recipe-hero')}<span class="badge">${r.category}</span>${r.source?'<span class="custom-badge">Det Barnemad</span>':''}${r.personalOwner?`<span class="custom-badge">${r.personalOwner==='alex'?'Alex-favorit':'Heidi-favorit'}</span>`:''}${r.comfortOption?'<span class="custom-badge">Kun Alex + Heidi</span>':''}${r.isCustom?'<span class="custom-badge">Familiens egen</span>':''}<h1>${escapeHtml(r.source?r.name.replace(/ · Det Barnemad$/,''):r.name)}</h1>${r.source?`<p class="muted">Kilde: ${escapeHtml(r.source)} · ${escapeHtml(r.sourceCategory||'')} · side ${r.sourcePage}</p>`:''}<div class="info"><div><b>Portion</b><br>${escapeHtml(ctx.label)}</div><div><b>Aktiv tid</b><br>${r.active}</div><div><b>Samlet tid</b><br>${r.total}</div></div>${ctxNote}${adultNutritionHtml(r)}<div class="portionbar"><button class="${scale===1?'active':''}" onclick="setScale('${id}',1)">${recipeViewContext?'Planlagt portion':'Kun i dag'}</button><button class="${scale===2?'active':''}" onclick="setScale('${id}',2)">Dobbelt portion</button></div><h3>Ingredienser ${scale===2?'· dobbelt portion':''}</h3><ul>${ctx.ingredients.map(x=>`<li>${scaleIngredient(x,scale)}</li>`).join('')}</ul><h3>Sådan gør du</h3><ol>${r.steps.map(x=>`<li>${x}</li>`).join('')}</ol>${r.taste?`<div class="note"><b>${r.source?'🌿 Kostkompassets sundhedstweaks · valgfrie':'Sovs / dip / smag'}</b><br>${r.source?escapeHtml(r.taste.replace(/^Kostkompassets sundhedstweaks \(valgfrie\): /,'')):r.taste}</div>`:''}${r.child?`<div class="note pink" style="margin-top:10px"><b>${r.source?'Til Sophia og Carlo · alderssikker servering':'Til børn på ca. 15 måneder'}</b><br>${r.child}</div>`:''}${r.tip?`<div class="note" style="margin-top:10px"><b>Praktisk tip</b><br>${r.tip}</div>`:''}<h3>${r.adultOnly && window.PLAN_RECIPE_RULES?.[r.id]?.audience!=='family'?'Hvorfor passer den til denne voksen?':'Hvorfor passer retten ind i Kostkompasset?'}</h3><ul>${(r.why||[]).map(x=>`<li>${x}</li>`).join('')}</ul>${feedbackHtml(id)}</article></div>${nav()}`;initFeedbackSelection(id)}

const feedbackReactions=[
  {value:'loved',emoji:'😍',label:'Spiste godt'},
  {value:'tasted',emoji:'🙂',label:'Smagte / spiste lidt'},
  {value:'barely',emoji:'😐',label:'Næsten ikke'},
  {value:'refused',emoji:'🙅',label:'Ville ikke'}
];
function escapeHtml(v=''){return String(v).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]))}
function feedbackReaction(value){return feedbackReactions.find(x=>x.value===value)||null}
function feedbackEntries(recipeId){return Array.isArray(recipeFeedback[recipeId])?recipeFeedback[recipeId]:[]}
function feedbackDate(iso){try{return new Intl.DateTimeFormat('da-DK',{day:'numeric',month:'short',year:'numeric'}).format(new Date(iso))}catch(e){return ''}}
function feedbackHtml(recipeId){
  const entries=feedbackEntries(recipeId).slice().sort((a,b)=>new Date(b.createdAt)-new Date(a.createdAt));
  return `<section class="feedback-card"><div class="feedback-title"><div><span class="eyebrow">Børnenes reaktion</span><h3>Hvordan gik retten?</h3><p>Gem en lille observation. Det gør det lettere at se, hvad børnene accepterer over tid.</p></div><span class="feedback-count">${entries.length?`${entries.length} ${entries.length===1?'note':'noter'}`:'Ny'}</span></div>
    <input type="hidden" id="feedback-reaction-${recipeId}" value="">
    <div class="reaction-grid">${feedbackReactions.map(x=>`<button type="button" class="reaction-btn" data-reaction="${x.value}" onclick="selectFeedbackReaction('${recipeId}','${x.value}')"><span>${x.emoji}</span><small>${x.label}</small></button>`).join('')}</div>
    <label class="feedback-label" for="feedback-note-${recipeId}">Note <span>valgfri</span></label>
    <textarea class="feedback-textarea" id="feedback-note-${recipeId}" maxlength="500" placeholder="Fx: Begge spiste laks og kartofler. Broccoli blev smagt, men ikke spist."></textarea>
    <div class="feedback-actions"><button class="btn" type="button" onclick="saveRecipeFeedback('${recipeId}')">Gem reaktion</button><span class="small muted">Gemmes med dato og synkroniseres mellem jeres enheder.</span></div>
    ${entries.length?`<div class="feedback-history"><h4>Tidligere reaktioner</h4>${entries.map(e=>{const r=feedbackReaction(e.reaction);return `<article class="feedback-entry"><div class="feedback-entry-head"><div><span class="feedback-emoji">${r?.emoji||'📝'}</span><strong>${r?.label||'Note'}</strong><time>${feedbackDate(e.createdAt)}</time></div><button class="feedback-delete" type="button" onclick="deleteRecipeFeedback('${recipeId}','${e.id}')" aria-label="Slet note">Slet</button></div>${e.note?`<p>${escapeHtml(e.note)}</p>`:''}</article>`}).join('')}</div>`:''}
  </section>`;
}
function initFeedbackSelection(recipeId){selectFeedbackReaction(recipeId,'',false)}
function selectFeedbackReaction(recipeId,value,update=true){
  const hidden=document.getElementById(`feedback-reaction-${recipeId}`);if(hidden)hidden.value=value;
  document.querySelectorAll('.reaction-btn').forEach(btn=>btn.classList.toggle('selected',btn.dataset.reaction===value));
}
async function saveRecipeFeedback(recipeId){
  const reaction=document.getElementById(`feedback-reaction-${recipeId}`)?.value||'';
  const note=(document.getElementById(`feedback-note-${recipeId}`)?.value||'').trim();
  if(!reaction&&!note){alert('Vælg en reaktion eller skriv en kort note først.');return}
  const entry={id:`${Date.now()}-${Math.random().toString(36).slice(2,8)}`,reaction,note,createdAt:new Date().toISOString()};
  recipeFeedback[recipeId]=[...(feedbackEntries(recipeId)),entry];
  await saveRecipeFeedbackCloud();
  renderRecipe(recipeId);
}
async function deleteRecipeFeedback(recipeId,entryId){
  recipeFeedback[recipeId]=feedbackEntries(recipeId).filter(x=>x.id!==entryId);
  if(!recipeFeedback[recipeId].length)delete recipeFeedback[recipeId];
  await saveRecipeFeedbackCloud();
  renderRecipe(recipeId);
}

function scaleIngredient(s,m){if(m===1)return s;return s.replace(/^(\d+(?:[.,]\d+)?)(\s*)/,(_,n,sp)=>String(parseFloat(n.replace(',','.'))*m).replace('.',',')+sp).replace(/^(\d+)\/(\d+)/,(_,a,b)=>`${Number(a)*m}/${b}`)}
function setScale(id,s){scale=s;renderRecipe(id)}
function toggleFav(id){let f=favs();f=f.includes(id)?f.filter(x=>x!==id):[...f,id];saveFavs(f);renderRecipe(id)}
function favorites(){const rs=recipes.filter(r=>favs().includes(r.id));app.innerHTML=`<div class="shell">${siteHeader()}<div class="section-title"><h2>Favoritter</h2><button class="btn secondary" onclick="home()">← Tilbage</button></div><div class="cards">${rs.length?rs.map(card).join(''):'<div class="empty">Tryk ♡ på en opskrift for at gemme den her.</div>'}</div></div>${nav()}`}
function quickNow(){
  const cats=[['Morgenmad','☀️'],['Frokost','🥪'],['Aftensmad','🍲'],['Mellemmåltider','🍎']];
  app.innerHTML=`<div class="shell">${siteHeader()}<div class="section-title"><div><span class="eyebrow">Hurtig hjælp</span><h2>Jeg skal bruge noget hurtigt nu</h2></div><button class="btn secondary" onclick="home()">← Tilbage</button></div><p class="muted">Hvilket måltid står du og mangler? Kostkompasset finder en af de hurtigste retter i jeres eget opskriftsbibliotek.</p><div class="quick-category-grid">${cats.map(([c,e])=>`<button class="quick-category" onclick="quickMeal('${c}')"><span>${e}</span><strong>${c==='Mellemmåltider'?'Mellemmåltid':c}</strong><small>Find noget hurtigt</small></button>`).join('')}</div></div>${nav()}`;
}
function quickMeal(category){
  const limits={Morgenmad:10,Frokost:15,Aftensmad:20,Mellemmåltider:10};
  let list=recipes.filter(r=>r.category===category&&!r.adultOnly&&!r.source).filter(r=>minutes(r.active)<=limits[category]);
  if(!list.length)list=recipes.filter(r=>r.category===category&&!r.adultOnly&&!r.source).sort((a,b)=>minutes(a.active)-minutes(b.active)).slice(0,6);
  else list=list.sort((a,b)=>minutes(a.active)-minutes(b.active)).slice(0,8);
  const r=list[Math.floor(Math.random()*Math.min(list.length,5))];
  if(!r){library(category);return}
  app.innerHTML=`<div class="shell">${siteHeader()}<div class="section-title"><div><span class="eyebrow">Hurtigt ${category==='Mellemmåltider'?'mellemmåltid':category.toLowerCase()}</span><h2>Prøv denne</h2></div><button class="btn secondary" onclick="quickNow()">← Vælg måltid</button></div><section class="quick-result">${recipeMedia(r,'quick-result-media')}<div><span class="quick-time">⚡ ${r.active||'Kort aktiv tid'}</span><h2>${r.name}</h2><p>${r.why?.[0]||'En hurtig ret fra familiens eget opskriftsbibliotek.'}</p><div class="actions"><button class="btn" onclick="showRecipe('${r.id}')">Se opskrift</button><button class="btn secondary" onclick="quickMeal('${category}')">↻ Foreslå en anden</button></div></div></section>${quickShoppingHtml(r)}</div>${nav()}`;
}
function planToday(){
  const slots=[
    {key:'Morgenmad',label:'Morgenmad',cat:'Morgenmad',emoji:'☀️'},
    {key:'Formiddagssnack',label:'Formiddagsmellemmåltid',cat:'Mellemmåltider',emoji:'🍎'},
    {key:'Frokost',label:'Frokost',cat:'Frokost',emoji:'🥪'},
    {key:'Eftermiddagssnack',label:'Eftermiddagsmellemmåltid',cat:'Mellemmåltider',emoji:'🍌'},
    {key:'Aftensmad',label:'Aftensmad',cat:'Aftensmad',emoji:'🍲'}
  ];
  app.innerHTML=`<div class="shell">${siteHeader()}<div class="section-title"><h2>Planlæg i dag</h2><button class="btn secondary" onclick="home()">← Tilbage</button></div><p class="muted">Vælg dagens fem måltider inkl. både formiddags- og eftermiddagsmellemmåltid. Dine valg gemmes på denne enhed.</p><div class="plan-grid">${slots.map(x=>{const opts=recipes.filter(r=>recipeAllowedForPlanSlot(r,x.key,'shared'));return `<div class="plan-slot"><h3>${x.emoji} ${x.label}</h3><select style="width:100%;padding:12px;border-radius:12px;border:1px solid #d9ddd6" onchange="localStorage.setItem('plan-${x.key}',this.value)"><option value="">Vælg ret…</option>${opts.map(r=>`<option ${localStorage.getItem('plan-'+x.key)===r.id?'selected':''} value="${r.id}">${r.name}</option>`).join('')}</select></div>`}).join('')}</div></div>${nav()}`;
}
// ----- V2: Kostsystemets madplansmotor -----
const dinnerPools={fatFish:[1,16],leanFish:[2,3,19],beef:[4,5,6,11,12,14,18],chicken:[7,8,9,13,17,20],egg:[10],leftover:[15]};
const patterns={3:['fatFish','beef','chicken'],4:['fatFish','beef','chicken','leanFish'],5:['fatFish','beef','chicken','leanFish','egg'],7:['fatFish','beef','chicken','leanFish','egg','beef','leftover']};
const breakfastByBusy={high:[3,11,17,1,10,5,2],normal:[1,2,3,4,10,6,5],low:[4,7,8,13,14,16,19]};
const firstLunchByBusy={high:[1,3,5,20,4],normal:[3,5,19,4,9],low:[6,10,11,18,19]};
const lunchMap={1:15,16:15,2:13,3:2,19:13,4:12,5:17,6:12,11:12,12:10,14:12,18:17,7:20,8:20,9:14,13:7,17:8,20:16,10:18,15:1};
function rBy(cat,n){return recipes.find(r=>r.category===cat && Number(r.number)===Number(n))}
function minutes(s){const m=(s||'').match(/(\d+)/);return m?Number(m[1]):99}

function recentRecipeIds(){
  const ids=[];(planHistory||[]).slice(-5).forEach(p=>(p.recipeIds||[]).forEach(id=>ids.push(id)));return ids;
}
function feedbackScore(recipeId){
  const entries=feedbackEntries(recipeId).slice(-6);let score=0;
  entries.forEach(e=>{if(e.reaction==='loved')score+=3;else if(e.reaction==='tasted')score+=1;else if(e.reaction==='barely')score-=0.5;else if(e.reaction==='refused')score-=1;});
  return Math.max(-3,Math.min(6,score));
}
function recipeAffinityScore(r){
  if(!r)return -999;let score=feedbackScore(r.id);
  const recent=recentRecipeIds();const occurrences=recent.filter(id=>id===r.id).length;score-=occurrences*2.5;
  if(favs().includes(r.id))score+=1;
  return score;
}
function pickPersonalized(candidates,used=new Set(),seed=0){
  let list=(candidates||[]).filter(r=>r&&!r.manualOnly&&!r.source);if(!list.length)return null;
  const unused=list.filter(r=>!used.has(r.id));if(unused.length)list=unused;
  const ranked=list.map((r,i)=>({r,score:recipeAffinityScore(r)+(((seed+i*7)%11)/100)})).sort((a,b)=>b.score-a.score);
  return ranked[0]?.r||list[seed%list.length];
}
function customDinnersForPool(pool){return customRecipes.filter(r=>r.category==='Aftensmad'&&r.planGroup===pool)}
function chooseDinner(pool,used,busy,seed){let ids=dinnerPools[pool]||[];let candidates=[...ids.map(n=>rBy('Aftensmad',n)).filter(Boolean),...customDinnersForPool(pool)];if(busy==='high'){const quick=candidates.filter(r=>minutes(r.active)<=20&&!/timer|2,5|3 timer/i.test(r.total||''));if(quick.length)candidates=quick}return pickPersonalized(candidates,used,seed)}
function pickSnack(dayMeals,index){const text=dayMeals.map(r=>r?.ingredients?.join(' ')||'').join(' ').toLowerCase();let ids=[];if(text.includes('bær'))ids.push(3,5,16);if(text.includes('banan'))ids.push(4,7);if(text.includes('avocado'))ids.push(2,9);if(text.includes('laks')||text.includes('fisk'))ids.push(8,20);if(text.includes('æg'))ids.push(1,15);ids.push(3,4,7,2,1);const ingredientMatches=ids.map(n=>rBy('Mellemmåltider',n)).filter(Boolean);const customs=customRecipes.filter(r=>r.category==='Mellemmåltider');return pickPersonalized([...ingredientMatches,...customs],new Set(),index)||rBy('Mellemmåltider',3)}


function safeRecipeIngredients(r){return Array.isArray(r?.ingredients)?r.ingredients:[]}
function safeRecipeWhy(r){return Array.isArray(r?.why)?r.why:[]}
function hydrateRecipeRef(ref){
  if(!ref)return null;
  const id=typeof ref==='string'?ref:ref.id;
  if(id){const fresh=recipes.find(r=>r.id===id);if(fresh)return fresh}
  if(typeof ref==='object'&&ref.name){const fresh=recipes.find(r=>r.name===ref.name);if(fresh)return fresh;const legacyTitles={'Rugbrødsmorgenmad med æg, avocado og kiwi':'morgenmad-5','Morgenmadstortilla med æg og avocado':'morgenmad-18','Fiskefrokost med kartoffel og avocado-remoulade':'frokost-2','Æggefrokost med rugbrød og avocadocreme':'frokost-3'};const previousId=legacyTitles[ref.name];if(previousId){const current=recipes.find(r=>r.id===previousId);if(current)return current}return {...ref,ingredients:safeRecipeIngredients(ref),why:safeRecipeWhy(ref)}}
  return null;
}
const PLAN_MEAL_KEYS=['breakfast','snackMorning','lunch','snackAfternoon','dinner'];
function isoLocalDate(d){const x=new Date(d);x.setMinutes(x.getMinutes()-x.getTimezoneOffset());return x.toISOString().slice(0,10)}
function tomorrowISO(){const d=new Date();d.setDate(d.getDate()+1);return isoLocalDate(d)}
function normalizePlanStructure(plan){
  if(!plan||!Array.isArray(plan.items))return plan;
  if(!plan.startDate)plan.startDate=isoLocalDate(new Date());
  plan.days=Number(plan.days)||plan.items.length;
  if(!Array.isArray(plan.leftovers))plan.leftovers=[];
  plan.leftovers=plan.leftovers.filter(x=>x&&x.recipeId&&Number.isFinite(Number(x.sourceDayIndex))).map(x=>({...x,sourceDayIndex:Number(x.sourceDayIndex),used:!!x.used}));
  plan.items.forEach((d,i)=>{
    if(!d||typeof d!=='object'){plan.items[i]=d={day:i+1};}
    d.day=Number(d.day)||i+1;
    ['breakfast','lunch','dinner','snack','snackMorning','snackAfternoon'].forEach(k=>{if(d[k])d[k]=hydrateRecipeRef(d[k])});
    if(!d.snackMorning)d.snackMorning=d.snack||pickSnack([d.breakfast,d.lunch,d.dinner],i*2);
    if(!d.snackAfternoon)d.snackAfternoon=d.snack||pickSnack([d.breakfast,d.lunch,d.dinner],i*2+1);
    if(!d.flex&&plan.planType==='flex')d.flex=seedFlexForDay(d);
    if(d.flex&&typeof d.flex==='object'){
      if(!d.flex.snackMorning)d.flex.snackMorning=d.flex.snack||{mode:'shared',sharedId:d.snackMorning?.id||'',assignments:{alex:d.snackMorning?.id||'',heidi:d.snackMorning?.id||'',kids:d.snackMorning?.id||''}};
      if(!d.flex.snackAfternoon)d.flex.snackAfternoon=d.flex.snack||{mode:'shared',sharedId:d.snackAfternoon?.id||'',assignments:{alex:d.snackAfternoon?.id||'',heidi:d.snackAfternoon?.id||'',kids:d.snackAfternoon?.id||''}};
      PLAN_MEAL_KEYS.forEach(k=>{
        const st=d.flex[k];if(!st||typeof st!=='object')return;
        if(!st.assignments||typeof st.assignments!=='object')st.assignments={alex:st.sharedId||d[k]?.id||'',heidi:st.sharedId||d[k]?.id||'',kids:st.sharedId||d[k]?.id||''};
      });
    }
    if(!d.outMeals||typeof d.outMeals!=='object')d.outMeals={};
    if(!d.manual||typeof d.manual!=='object')d.manual={};
  });
  return plan;
}
function planner(){
  const activeLabel=currentPlan?.planType==='flex'?'Fleksibel madplan':'Fælles madplan';
  app.innerHTML=`<div class="shell">${siteHeader()}<div class="section-title"><div><span class="eyebrow">Madplan</span><h2>Hvordan skal I spise?</h2></div><button class="btn secondary" onclick="home()">← Tilbage</button></div>
    <p class="muted planner-intro">Vælg den enkle fælles plan eller den fleksible plan, når Alex, Heidi og Sophia + Carlo ikke skal spise det samme til alle måltider.</p>
    ${currentPlan?`<div class="engine-note"><b>Nuværende:</b> ${activeLabel}. <button class="text-link inline-link" onclick="renderCurrentPlan()">Åbn den nuværende madplan</button></div>`:''}
    <div class="planner-mode-grid">
      <button class="planner-mode-card shared" onclick="commonPlanner()"><span class="planner-mode-visual"><img src="planner-shared.png" alt=""></span><div><h3>Fælles madplan</h3><p>Den nuværende madplansmotor. Hele familien får som udgangspunkt samme grundret.</p><span class="planner-mode-cta">Lav fælles madplan →</span></div></button>
      <button class="planner-mode-card flexible" onclick="flexiblePlanner()"><span class="planner-mode-visual"><img src="planner-flex.png" alt=""></span><div><h3>Fleksibel madplan</h3><p>Alex, Heidi og Sophia + Carlo får hver sin kolonne. Fælles ret vises samlet på én linje.</p><span class="planner-mode-cta">Lav fleksibel madplan →</span></div></button>
    </div>
  </div>${nav()}`;
}
function commonPlanner(){
  const saved=JSON.parse(localStorage.getItem('kostkompas-plan-settings')||'{}');
  const startDate=saved.startDate||tomorrowISO();
  app.innerHTML=`<div class="shell">${siteHeader()}<div class="section-title"><div><span class="eyebrow">Fælles madplan</span><h2>Madplan</h2></div><button class="btn secondary" onclick="planner()">← Tilbage</button></div><p class="muted">Motoren følger Kostsystemets rækkefølge og bruger nu også børnenes tidligere reaktioner og de seneste madplaner. Favoritter får et lille løft, mens nyligt brugte retter nedprioriteres – uden at afviste retter forsvinder permanent.</p><div class="planner-controls"><div class="control"><label>Antal dage</label><select id="days"><option ${saved.days==3?'selected':''}>3</option><option ${!saved.days||saved.days==4?'selected':''}>4</option><option ${saved.days==5?'selected':''}>5</option><option ${saved.days==7?'selected':''}>7</option></select></div><div class="control"><label>Startdato</label><input id="plan-start-date" type="date" value="${startDate}"><small>Vælg fx i morgen, hvis varerne først leveres i morgen.</small></div><div class="control"><label>Familie</label><select disabled><option>2 voksne + 2 små børn</option></select></div></div><div class="plan-actions">${currentPlan?'<button class="btn" onclick="renderCurrentPlan()">📅 Nuværende madplan</button>':''}<button class="btn secondary" onclick="generatePlan()">✨ Lav forslag til ny madplan</button></div><div class="engine-note"><b>Personlig motor er aktiv.</b> Børnenes reaktioner påvirker forslagene nænsomt, og tidligere retter hjælper med variation.<br><br><b>To mellemmåltider hver dag.</b> Planen har både formiddags- og eftermiddagsmellemmåltid.<br><br><b>Rester er aktive.</b> Når næste dags frokost bygges af aftensmaden, markeres aftensmaden som “lav dobbelt”, og frokosten tælles ikke dobbelt i indkøbslisten.</div></div>${nav()}`;
}


const flexPeople=[
  {id:'alex',name:'Alex',role:'1 voksen',initial:'A'},
  {id:'heidi',name:'Heidi',role:'1 voksen',initial:'H'},
  {id:'kids',name:'Sophia + Carlo',role:'2 små børn',initial:'S+C'}
];
const profileImagesKey='kostkompas-profile-images-v1';
const defaultProfileImages={alex:'profile-alex.png',heidi:'profile-heidi.png',kids:'profile-kids.png'};
function profileImages(){try{return JSON.parse(localStorage.getItem(profileImagesKey)||'{}')||{}}catch(e){return {}}}
function profileAvatar(person,editable=false){const src=profileImages()[person.id]||defaultProfileImages[person.id];return `<div class="profile-avatar-wrap">${editable?`<button class="profile-avatar ${src?'has-photo':''}" onclick="document.getElementById('profile-upload-${person.id}').click()" title="Skift profilbillede">${src?`<img src="${src}" alt="${person.name}">`:`<span>${person.initial}</span>`}</button><input id="profile-upload-${person.id}" class="profile-upload" type="file" accept="image/*" onchange="saveProfileImage('${person.id}',this)">`:`<div class="profile-avatar ${src?'has-photo':''}">${src?`<img src="${src}" alt="${person.name}">`:`<span>${person.initial}</span>`}</div>`}</div>`}
function saveProfileImage(personId,input){const file=input?.files?.[0];if(!file)return;if(file.size>1500000){alert('Vælg gerne et billede under 1,5 MB. Det lille profilfoto behøver ikke høj opløsning.');return}const reader=new FileReader();reader.onload=()=>{const all=profileImages();all[personId]=reader.result;localStorage.setItem(profileImagesKey,JSON.stringify(all));renderCurrentPlan()};reader.readAsDataURL(file)}
function flexProfileHeader(editable=true){return `<div class="flex-profile-grid"><div class="flex-profile-spacer"></div>${flexPeople.map(p=>`<div class="flex-profile-card">${profileAvatar(p,editable)}<strong>${p.name}</strong><small>${p.role}</small></div>`).join('')}</div>`}
function createBasePlanItems(days){
  const pattern=patterns[days],used=new Set(),out=[];
  for(let i=0;i<days;i++){
    const dinner=chooseDinner(pattern[i],used,'normal',i);used.add(dinner.id);
    let lunch,leftover=false;
    if(i===0){const base=firstLunchByBusy.normal.map(n=>rBy('Frokost',n)).filter(Boolean);lunch=pickPersonalized([...base,...customRecipes.filter(r=>r.category==='Frokost')],new Set(),i)}
    else{const prev=out[i-1].dinner;if(prev.isCustom)lunch=prev;else lunch=rBy('Frokost',lunchMap[prev.number]||1);leftover=true;out[i-1].makeDouble=true}
    const breakfast=pickPersonalized([...breakfastByBusy.normal.map(n=>rBy('Morgenmad',n)).filter(Boolean),...customRecipes.filter(r=>r.category==='Morgenmad')],new Set(),i);
    const snackMorning=pickSnack([breakfast,lunch],i*2);
    let snackAfternoon=pickSnack([lunch,dinner],i*2+1);
    if(snackAfternoon?.id===snackMorning?.id){const alt=recipes.filter(r=>r.category==='Mellemmåltider'&&!r.adultOnly&&r.id!==snackMorning.id);snackAfternoon=pickPersonalized(alt,new Set(),i+3)||snackAfternoon}
    out.push({day:i+1,breakfast,snackMorning,lunch,snackAfternoon,dinner,leftoverLunch:leftover,makeDouble:false,outMeals:{},manual:{}});
  }
  return out;
}
function seedFlexForDay(d){const make=(r)=>({mode:'shared',sharedId:r?.id||'',assignments:{alex:r?.id||'',heidi:r?.id||'',kids:r?.id||''}});return {breakfast:make(d.breakfast),snackMorning:make(d.snackMorning||d.snack),lunch:make(d.lunch),snackAfternoon:make(d.snackAfternoon||d.snack),dinner:make(d.dinner)}}
function flexiblePlanner(){
  const saved=JSON.parse(localStorage.getItem('kostkompas-flex-settings')||'{}');
  const startDate=saved.startDate||tomorrowISO();
  app.innerHTML=`<div class="shell">${siteHeader()}<div class="section-title"><div><span class="eyebrow">Fleksibel madplan</span><h2>Planlæg til jeres virkelige hverdag</h2></div><button class="btn secondary" onclick="planner()">← Tilbage</button></div>
    <p class="muted">Alex og Heidi kan få hver sin ret. Sophia + Carlo står altid sammen som én fast børnegruppe. Det gælder også både formiddags- og eftermiddagsmellemmåltid. Når alle får det samme, vises retten som én rolig linje på tværs.</p>
    ${flexProfileHeader(true)}
    <div class="planner-controls"><div class="control"><label>Antal dage</label><select id="flex-days"><option ${saved.days==3?'selected':''}>3</option><option ${!saved.days||saved.days==4?'selected':''}>4</option><option ${saved.days==5?'selected':''}>5</option><option ${saved.days==7?'selected':''}>7</option></select></div><div class="control"><label>Startdato</label><input id="flex-start-date" type="date" value="${startDate}"><small>Vælg fx i morgen ved levering i morgen.</small></div><div class="control"><label>Familie</label><select disabled><option>Alex · Heidi · Sophia + Carlo</option></select></div></div>
    <div class="plan-actions">${currentPlan?'<button class="btn" onclick="renderCurrentPlan()">📅 Nuværende madplan</button>':''}<button class="btn secondary" onclick="generateFlexiblePlan()">✨ Lav fleksibelt forslag</button></div>
  </div>${nav()}`;
}
function generateFlexiblePlan(){
  try{
    const days=Number(document.getElementById('flex-days')?.value)||4;
    const startDate=document.getElementById('flex-start-date')?.value||tomorrowISO();
    localStorage.setItem('kostkompas-flex-settings',JSON.stringify({days,startDate}));
    const items=createBasePlanItems(days);
    items.forEach((d,i)=>{d.leftoverLunch=false;d.makeDouble=false;d.flex=seedFlexForDay(d);['breakfast','lunch'].forEach(key=>{const a=personalFlexDefault('alex',key,i),h=personalFlexDefault('heidi',key,i);if(a||h){const st=d.flex[key];st.mode='individual';if(a)st.assignments.alex=a.id;if(h)st.assignments.heidi=h.id;}})});
    draftPlan={planType:'flex',days,busy:'normal',startDate,items,created:Date.now()};
    normalizePlanStructure(draftPlan);renderFlexibleDraft();
  }catch(err){console.error('generateFlexiblePlan failed',err);alert('Madplansforslaget kunne ikke åbnes. Appen har nulstillet det midlertidige forslag – prøv knappen igen.');draftPlan=null;flexiblePlanner();}
}
const flexCollapsedDays={draft:new Set(),current:new Set()};
function flexCopyButton(dayIndex,key,source){return `<button class="mini-btn flex-copy-btn" onclick="openFlexCopyPicker(${dayIndex},'${key}','${source}')">⧉ Kopiér til andre dage</button>`}
function flexPlanBoard(plan,source,editableProfiles=false){normalizePlanStructure(plan);const collapsed=flexCollapsedDays[source]||new Set();return `<style>.flex-day-toggle{border:0;background:transparent;color:inherit;font:inherit;cursor:pointer;display:flex;align-items:center;gap:.5rem;padding:.2rem 0}.flex-day-toggle h3{margin:0}.flex-day-collapsed{padding-bottom:.65rem}.flex-day-body[hidden]{display:none!important}.flex-day-actions{display:flex;justify-content:flex-end;gap:.5rem;flex-wrap:wrap;margin-top:.8rem;padding-top:.7rem;border-top:1px solid rgba(24,70,57,.12)}.flex-copy-btn{margin-left:.45rem}.flex-meal-thumb{width:58px;height:58px;object-fit:cover;border-radius:12px;display:block;flex:0 0 58px;margin:0 0 .45rem 0;box-shadow:0 1px 5px rgba(24,70,57,.12)}.flex-shared-cell .flex-meal-thumb{float:left;margin:0 .7rem .35rem 0}.flex-person-meal .flex-meal-thumb{width:50px;height:50px;float:left;margin:0 .55rem .35rem 0}@media(max-width:700px){.flex-meal-thumb{width:48px;height:48px;flex-basis:48px}.flex-person-meal .flex-meal-thumb{width:44px;height:44px}}.copy-day-list{display:grid;gap:.55rem;margin:1rem 0}.copy-day-option{display:flex;align-items:center;gap:.65rem;padding:.65rem .75rem;border:1px solid rgba(24,70,57,.15);border-radius:12px}.copy-day-option input{width:18px;height:18px}</style><div class="flex-plan-board">${flexProfileHeader(editableProfiles)}<div class="week flex-week">${plan.items.map((d,i)=>`<section class="day-card flex-day ${collapsed.has(i)?'flex-day-collapsed':''}"><div class="day-head"><button class="flex-day-toggle" onclick="toggleFlexDay(${i},'${source}')" aria-expanded="${collapsed.has(i)?'false':'true'}"><h3>${dayName(d.day,plan.startDate)}</h3><span>${collapsed.has(i)?'⌄':'⌃'}</span></button></div><div class="flex-day-body" ${collapsed.has(i)?'hidden':''}>${flexMealRow(d,i,'breakfast',source)}${flexMealRow(d,i,'snackMorning',source)}${flexMealRow(d,i,'lunch',source)}${flexMealRow(d,i,'snackAfternoon',source)}${flexMealRow(d,i,'dinner',source)}<div class="flex-day-actions"><button class="mini-btn choose-btn" onclick="openFlexCopyPicker(${i},'__day__','${source}')">⧉ Kopiér hele dagen</button><button class="mini-btn" onclick="toggleFlexDay(${i},'${source}')">Luk dagen</button></div></div></section>`).join('')}</div></div>`}
function toggleFlexDay(dayIndex,source='current'){const set=flexCollapsedDays[source]||(flexCollapsedDays[source]=new Set());if(set.has(dayIndex))set.delete(dayIndex);else set.add(dayIndex);rerenderFlexSource(source)}
function cloneFlexMealState(st){return JSON.parse(JSON.stringify(st||{}))}
function openFlexCopyPicker(dayIndex,key,source='current'){closeManualPicker();const plan=flexPlanForSource(source);if(!plan)return;const label=key==='__day__'?'hele dagen':keyLabel(key).toLowerCase();const overlay=document.createElement('div');overlay.id='manual-picker';overlay.className='picker-overlay';overlay.innerHTML=`<div class="picker-panel"><div class="picker-head"><div><div class="eyebrow">${dayName(plan.items[dayIndex].day,plan.startDate)}</div><h2>Kopiér ${label}</h2><p>Vælg de dage, der skal have de samme valg. De kan bagefter ændres helt frit.</p></div><button class="picker-close" onclick="closeManualPicker()">×</button></div><div class="copy-day-list">${plan.items.map((d,i)=>i===dayIndex?'':`<label class="copy-day-option"><input type="checkbox" class="flex-copy-target" value="${i}" checked><span>${dayName(d.day,plan.startDate)}</span></label>`).join('')}</div><button class="btn" onclick="applyFlexCopy(${dayIndex},'${key}','${source}')">Kopiér til valgte dage</button></div>`;overlay.addEventListener('click',e=>{if(e.target===overlay)closeManualPicker()});document.body.appendChild(overlay);document.body.style.overflow='hidden'}
function applyFlexCopy(dayIndex,key,source='current'){const plan=flexPlanForSource(source);if(!plan)return;const targets=[...document.querySelectorAll('.flex-copy-target:checked')].map(x=>Number(x.value));const src=plan.items[dayIndex];targets.forEach(i=>{const dst=plan.items[i];if(!dst)return;if(key==='__day__'){PLAN_MEAL_KEYS.forEach(k=>{dst[k]=src[k];dst.flex=dst.flex||{};dst.flex[k]=cloneFlexMealState(flexMealState(src,k));delete dst.flex[k].leftoverUseId;delete dst.flex[k].leftoverUseIds});dst.leftoverLunch=src.leftoverLunch;dst.makeDouble=src.makeDouble}else{dst[key]=src[key];dst.flex=dst.flex||{};dst.flex[key]=cloneFlexMealState(flexMealState(src,key));delete dst.flex[key].leftoverUseId;delete dst.flex[key].leftoverUseIds}});if(source!=='draft')persistPlan();closeManualPicker();rerenderFlexSource(source)}
function renderFlexibleDraft(){if(!draftPlan||draftPlan.planType!=='flex'){flexiblePlanner();return}app.innerHTML=`<div class="shell">${siteHeader()}<div class="section-title"><div><span class="eyebrow">Forslag · fleksibel</span><h2>${draftPlan.days}-dages madplan</h2></div><button class="btn secondary" onclick="flexiblePlanner()">← Tilbage</button></div><div class="engine-note"><b>Din nuværende madplan er ikke ændret.</b> Du kan tilpasse hver række allerede nu. Tryk “Tilpas / spiser ude” for at vælge separat til Alex, Heidi og Sophia + Carlo eller markere, hvem der spiser ude. Først når du trykker “Brug denne madplan”, bliver forslaget aktivt.</div><div class="plan-actions"><button class="btn" onclick="activateDraftPlan()">✓ Brug denne madplan</button><button class="btn secondary" onclick="generateFlexiblePlan()">↻ Lav et andet forslag</button>${currentPlan?'<button class="btn secondary" onclick="renderCurrentPlan()">📅 Behold nuværende</button>':''}</div>${flexPlanBoard(draftPlan,'draft',false)}</div>${nav()}`}
function flexMealState(d,key){if(!d.flex)d.flex=seedFlexForDay(d);if(!d.flex[key])d.flex[key]={mode:'shared',sharedId:d[key]?.id||'',assignments:{alex:d[key]?.id||'',heidi:d[key]?.id||'',kids:d[key]?.id||''}};return d.flex[key]}
function flexRecipe(id){if(!id)return null;return hydrateRecipeRef(typeof id==='string'?{id}:id)}
function flexPlanForSource(source){return source==='draft'?draftPlan:currentPlan}
function rerenderFlexSource(source){if(source==='draft')renderFlexibleDraft();else renderCurrentPlan()}
function leftoverTargetLabel(target){return target==='shared'?'hele familien':target==='kids'?'Sophia + Carlo':target==='alex'?'Alex':'Heidi'}
function leftoverId(dayIndex,key,target){return `lo-${dayIndex}-${key}-${target}`}
function sourceRecipeForFlex(plan,dayIndex,key,target){const d=plan?.items?.[dayIndex];if(!d)return null;const st=flexMealState(d,key);const id=target==='shared'?(st.mode==='shared'?st.sharedId:null):(st.mode==='individual'?st.assignments?.[target]:st.sharedId);return id&&id!==FLEX_OUT?flexRecipe(id):null}
function findSourceLeftover(plan,dayIndex,key,target){return (plan?.leftovers||[]).find(x=>x.sourceDayIndex===dayIndex&&x.sourceKey===key&&x.sourceTarget===target&&!x.removed)||null}
function leftoverUseId(st,target){if(!st)return '';if(target==='shared')return st.leftoverUseId||'';return st.leftoverUseIds?.[target]||''}
function refreshLeftoverUsage(plan,id){const lo=(plan?.leftovers||[]).find(x=>x.id===id);if(!lo)return;const refs=[];(plan.items||[]).forEach((d,dayIndex)=>PLAN_MEAL_KEYS.forEach(key=>{const st=flexMealState(d,key);if(st.leftoverUseId===id)refs.push({dayIndex,key,target:'shared'});Object.entries(st.leftoverUseIds||{}).forEach(([target,v])=>{if(v===id)refs.push({dayIndex,key,target})})}));lo.used=refs.length>0;if(refs.length)lo.usedBy=refs[0];else delete lo.usedBy}
function clearLeftoverUseForTarget(plan,d,key,target){const st=flexMealState(d,key);const id=leftoverUseId(st,target);if(target==='shared')delete st.leftoverUseId;else if(st.leftoverUseIds)delete st.leftoverUseIds[target];if(id)refreshLeftoverUsage(plan,id)}
function clearAllLeftoverUsesForMeal(plan,d,key){const st=flexMealState(d,key),ids=[st.leftoverUseId,...Object.values(st.leftoverUseIds||{})].filter(Boolean);delete st.leftoverUseId;delete st.leftoverUseIds;[...new Set(ids)].forEach(id=>refreshLeftoverUsage(plan,id))}
function availableLeftovers(plan,dayIndex,target){return (plan?.leftovers||[]).filter(lo=>!lo.removed&&!lo.used&&lo.sourceDayIndex<dayIndex&&(lo.sourceTarget==='shared'||lo.sourceTarget===target)).sort((a,b)=>b.sourceDayIndex-a.sourceDayIndex)}
function flexLeftoverSourceButton(dayIndex,key,target,source='current'){
  const plan=flexPlanForSource(source),lo=findSourceLeftover(plan,dayIndex,key,target);
  return `<button class="mini-btn ${lo?'choose-btn':''}" onclick="openSaveLeftover(${dayIndex},'${key}','${target}','${source}')">${lo?'✓ Rester gemt':'🥡 Gem som rester'}</button>`;
}
function flexLeftoverUseButton(dayIndex,key,target,source='current'){
  const plan=flexPlanForSource(source),d=plan?.items?.[dayIndex],st=d?flexMealState(d,key):null,id=leftoverUseId(st,target);
  return `<button class="mini-btn ${id?'choose-btn':''}" onclick="openLeftoverPicker(${dayIndex},'${key}','${target}','${source}')">${id?'🥡 Rester valgt':'🥡 Rester'}</button>`;
}
function openSaveLeftover(dayIndex,key,target,source='current'){
  closeManualPicker();const plan=flexPlanForSource(source);if(!plan)return;normalizePlanStructure(plan);const r=sourceRecipeForFlex(plan,dayIndex,key,target);if(!r){alert('Vælg først en ret til måltidet.');return}const existing=findSourceLeftover(plan,dayIndex,key,target);const overlay=document.createElement('div');overlay.id='manual-picker';overlay.className='picker-overlay';overlay.innerHTML=`<div class="picker-panel"><div class="picker-head"><div><div class="eyebrow">${dayName(plan.items[dayIndex].day,plan.startDate)} · ${keyLabel(key)}</div><h2>Gem som rester</h2><p>${escapeHtml(r.name)} · ${leftoverTargetLabel(target)}</p></div><button class="picker-close" onclick="closeManualPicker()">×</button></div><div class="copy-day-list"><button class="btn secondary" onclick="saveFlexLeftover(${dayIndex},'${key}','${target}','${source}',false)">Der er rester efter måltidet<small style="display:block;margin-top:.25rem">Ingen ekstra varer på indkøbslisten</small></button><button class="btn" onclick="saveFlexLeftover(${dayIndex},'${key}','${target}','${source}',true)">Lav dobbelt portion<small style="display:block;margin-top:.25rem">Den ekstra portion tælles med i indkøbslisten</small></button>${existing?`<button class="text-link danger" onclick="removeFlexLeftover('${existing.id}','${source}')">Fjern gemte rester</button>`:''}</div></div>`;overlay.addEventListener('click',e=>{if(e.target===overlay)closeManualPicker()});document.body.appendChild(overlay);document.body.style.overflow='hidden'
}
function saveFlexLeftover(dayIndex,key,target,source='current',extraPurchase=false){const plan=flexPlanForSource(source);if(!plan)return;normalizePlanStructure(plan);const r=sourceRecipeForFlex(plan,dayIndex,key,target);if(!r)return;let lo=findSourceLeftover(plan,dayIndex,key,target);if(!lo){lo={id:leftoverId(dayIndex,key,target),sourceDayIndex:dayIndex,sourceKey:key,sourceTarget:target,recipeId:r.id,used:false};plan.leftovers.push(lo)}lo.recipeId=r.id;lo.extraPurchase=!!extraPurchase;lo.removed=false;if(source!=='draft')persistPlan();closeManualPicker();rerenderFlexSource(source)}
function removeFlexLeftover(id,source='current'){const plan=flexPlanForSource(source);if(!plan)return;(plan.items||[]).forEach(d=>PLAN_MEAL_KEYS.forEach(key=>{const st=flexMealState(d,key);if(st.leftoverUseId===id)delete st.leftoverUseId;if(st.leftoverUseIds)Object.keys(st.leftoverUseIds).forEach(t=>{if(st.leftoverUseIds[t]===id)delete st.leftoverUseIds[t]})}));const lo=(plan.leftovers||[]).find(x=>x.id===id);if(lo){lo.removed=true;lo.used=false;delete lo.usedBy}if(source!=='draft')persistPlan();closeManualPicker();rerenderFlexSource(source)}
function openLeftoverPicker(dayIndex,key,target,source='current'){closeManualPicker();const plan=flexPlanForSource(source);if(!plan)return;normalizePlanStructure(plan);const d=plan.items[dayIndex],st=flexMealState(d,key),selected=leftoverUseId(st,target),list=availableLeftovers(plan,dayIndex,target);const overlay=document.createElement('div');overlay.id='manual-picker';overlay.className='picker-overlay';overlay.innerHTML=`<div class="picker-panel"><div class="picker-head"><div><div class="eyebrow">${dayName(d.day,plan.startDate)} · ${keyLabel(key)}</div><h2>Vælg rester</h2><p>Kun gemte rester fra tidligere dage vises her.</p></div><button class="picker-close" onclick="closeManualPicker()">×</button></div>${selected?`<button class="btn secondary" onclick="clearFlexLeftoverUse(${dayIndex},'${key}','${target}','${source}')">↩ Brug ikke rester her</button>`:''}<div class="picker-grid">${list.length?list.map(lo=>{const r=flexRecipe(lo.recipeId);return `<article class="picker-card">${r?recipeMedia(r,'picker-media'):''}<div class="picker-card-body"><div class="eyebrow">Fra ${dayName(plan.items[lo.sourceDayIndex].day,plan.startDate)} · ${keyLabel(lo.sourceKey)}</div><h3>${escapeHtml(r?.name||'Rester')}</h3><div class="meta">Oprindeligt til ${leftoverTargetLabel(lo.sourceTarget)}${lo.extraPurchase?' · planlagt dobbelt portion':''}</div><button class="btn" onclick="chooseFlexLeftover(${dayIndex},'${key}','${target}','${lo.id}','${source}')">Brug disse rester</button></div></article>`}).join(''):`<div class="empty"><b>Ingen gemte rester endnu.</b><br>Tryk “Gem som rester” på et tidligere måltid først.</div>`}</div></div>`;overlay.addEventListener('click',e=>{if(e.target===overlay)closeManualPicker()});document.body.appendChild(overlay);document.body.style.overflow='hidden'}
function chooseFlexLeftover(dayIndex,key,target,leftoverIdValue,source='current'){const plan=flexPlanForSource(source);if(!plan)return;const lo=(plan.leftovers||[]).find(x=>x.id===leftoverIdValue&&!x.removed&&!x.used);if(!lo)return;const r=flexRecipe(lo.recipeId);if(!r)return;const d=plan.items[dayIndex],st=flexMealState(d,key);if(target==='shared')clearAllLeftoverUsesForMeal(plan,d,key);else clearLeftoverUseForTarget(plan,d,key,target);if(target==='shared'){st.mode='shared';st.sharedId=r.id;st.assignments={alex:r.id,heidi:r.id,kids:r.id};st.leftoverUseId=lo.id;d[key]=r}else{if(st.mode==='shared'){const base=st.sharedId||d[key]?.id||'';st.mode='individual';st.assignments={alex:base,heidi:base,kids:base}}st.assignments[target]=r.id;if(!st.leftoverUseIds)st.leftoverUseIds={};st.leftoverUseIds[target]=lo.id}lo.used=true;lo.usedBy={dayIndex,key,target};if(source!=='draft')persistPlan();closeManualPicker();rerenderFlexSource(source)}
function clearFlexLeftoverUse(dayIndex,key,target,source='current'){const plan=flexPlanForSource(source);if(!plan)return;const d=plan.items[dayIndex];clearLeftoverUseForTarget(plan,d,key,target);if(source!=='draft')persistPlan();closeManualPicker();rerenderFlexSource(source)}
function flexPlanMealThumb(r){return r?.image?`<img class="flex-meal-thumb" src="${r.image}" alt="" loading="lazy" onerror="this.style.display='none'">`:''}
function flexPersonMealCell(st,p,dayIndex,key,source){const id=st.assignments[p.id];if(id===FLEX_OUT)return `<div class="flex-person-meal is-out"><div class="flex-out-name">🍽️ Spiser ude</div><button class="mini-btn meal-out-btn active" onclick="toggleFlexPersonOut(${dayIndex},'${key}','${p.id}','${source}')">↩ Spis hjemme</button></div>`;const r=flexRecipe(id),isLeft=!!leftoverUseId(st,p.id);return `<div class="flex-person-meal">${flexPlanMealThumb(r)}<button class="flex-recipe-link" onclick="${r?`showFlexRecipe(${dayIndex},'${key}','${p.id}','${source}')`:`openFlexPicker(${dayIndex},'${key}','${p.id}','${source}')`}">${escapeHtml(r?.name||'Vælg ret')}</button>${isLeft?'<div class="meal-note">🥡 Rester · tælles ikke igen på indkøbslisten</div>':''}<div class="flex-person-tools"><button class="mini-btn" onclick="openFlexPicker(${dayIndex},'${key}','${p.id}','${source}')">Vælg</button>${flexLeftoverUseButton(dayIndex,key,p.id,source)}${r&&!isLeft?flexLeftoverSourceButton(dayIndex,key,p.id,source):''}<button class="mini-btn meal-out-btn" onclick="toggleFlexPersonOut(${dayIndex},'${key}','${p.id}','${source}')">🍽 Spiser ude</button></div></div>`}
function flexMealRow(d,dayIndex,key,source='current'){const st=flexMealState(d,key);if(st.mode==='shared'){const r=flexRecipe(st.sharedId)||d[key],isLeft=!!leftoverUseId(st,'shared');return `<div class="flex-meal-row shared"><div class="flex-meal-label">${keyLabel(key)}</div><div class="flex-shared-cell">${flexPlanMealThumb(r)}<button class="flex-recipe-link" onclick="showFlexRecipe(${dayIndex},'${key}','shared','${source}')">${escapeHtml(r?.name||'Ikke planlagt')}</button>${isLeft?'<div class="meal-note">🥡 Rester · tælles ikke igen på indkøbslisten</div>':''}<div class="flex-row-tools"><button class="mini-btn" onclick="openFlexPicker(${dayIndex},'${key}','shared','${source}')">Vælg ret</button>${flexLeftoverUseButton(dayIndex,key,'shared',source)}${r&&!isLeft?flexLeftoverSourceButton(dayIndex,key,'shared',source):''}<button class="mini-btn choose-btn" onclick="splitFlexMeal(${dayIndex},'${key}','${source}')">Tilpas / spiser ude</button>${flexCopyButton(dayIndex,key,source)}</div></div></div>`}
  return `<div class="flex-meal-row individual"><div class="flex-meal-label">${keyLabel(key)}</div>${flexPeople.map(p=>flexPersonMealCell(st,p,dayIndex,key,source)).join('')}<div class="flex-collapse-tools"><button class="mini-btn choose-btn" onclick="collapseFlexMeal(${dayIndex},'${key}','${source}')">Alle får det samme</button>${flexCopyButton(dayIndex,key,source)}</div></div>`}
function toggleFlexPersonOut(dayIndex,key,personId,source='current'){const plan=flexPlanForSource(source);if(!plan)return;const d=plan.items[dayIndex],st=flexMealState(d,key);if(st.mode==='shared'){const id=st.sharedId||d[key]?.id||'',loId=st.leftoverUseId||'';st.mode='individual';st.assignments={alex:id,heidi:id,kids:id};if(loId){st.leftoverUseIds={alex:loId,heidi:loId,kids:loId};delete st.leftoverUseId;refreshLeftoverUsage(plan,loId)}}if(!st.lastHome)st.lastHome={};if(st.assignments[personId]===FLEX_OUT){st.assignments[personId]=st.lastHome[personId]||st.sharedId||d[key]?.id||''}else{clearLeftoverUseForTarget(plan,d,key,personId);st.lastHome[personId]=st.assignments[personId]||st.sharedId||d[key]?.id||'';st.assignments[personId]=FLEX_OUT}if(source!=='draft')persistPlan();rerenderFlexSource(source)}
function splitFlexMeal(dayIndex,key,source='current'){const plan=flexPlanForSource(source);if(!plan)return;const d=plan.items[dayIndex],st=flexMealState(d,key),id=st.sharedId||d[key]?.id||'',loId=st.leftoverUseId||'';st.mode='individual';st.assignments={alex:id,heidi:id,kids:id};if(loId){st.leftoverUseIds={alex:loId,heidi:loId,kids:loId};delete st.leftoverUseId;refreshLeftoverUsage(plan,loId)}if(source!=='draft')persistPlan();rerenderFlexSource(source)}
function collapseFlexMeal(dayIndex,key,source='current'){const plan=flexPlanForSource(source);if(!plan)return;const d=plan.items[dayIndex],st=flexMealState(d,key);const ids=Object.values(st.assignments).filter(id=>id&&id!==FLEX_OUT);const shared=ids[0]||st.sharedId||d[key]?.id||'',useVals=['alex','heidi','kids'].map(t=>st.leftoverUseIds?.[t]||'');const commonUse=useVals[0]&&useVals.every(x=>x===useVals[0])?useVals[0]:'';if(commonUse){delete st.leftoverUseIds;st.leftoverUseId=commonUse;refreshLeftoverUsage(plan,commonUse)}else clearAllLeftoverUsesForMeal(plan,d,key);st.mode='shared';st.sharedId=shared;st.assignments={alex:shared,heidi:shared,kids:shared};d[key]=flexRecipe(shared)||d[key];if(source!=='draft')persistPlan();rerenderFlexSource(source)}
function recipeAllowedForTarget(r,target){
  if(!r)return false;
  const rule=window.PLAN_RECIPE_RULES?.[r.id];
  if(rule){
    if(rule.audience==='family')return true;
    if(target==='shared')return false;
    if(rule.audience==='adults')return target==='alex'||target==='heidi';
    if(rule.audience==='kids')return target==='kids';
    return rule.audience===target;
  }
  if(!Array.isArray(r.audience)||!r.audience.length)return true;
  if(target==='shared')return false;
  return r.audience.includes(target);
}
function planSlotForKey(key){return {breakfast:'breakfast',lunch:'lunch',dinner:'dinner',snackMorning:'snackMorning',snackAfternoon:'snackAfternoon',Morgenmad:'breakfast',Frokost:'lunch',Aftensmad:'dinner',Formiddagssnack:'snackMorning',Eftermiddagssnack:'snackAfternoon'}[key]||key}
function recipeAllowedForPlanSlot(r,key,target){
  if(!r||!recipeAllowedForTarget(r,target))return false;
  const rule=window.PLAN_RECIPE_RULES?.[r.id];
  if(rule)return rule.slots.includes(planSlotForKey(key));
  const category=categoryForPlanKey(planSlotForKey(key));
  return r.category===category;
}
function recipesForFlexTarget(key,target){return recipes.filter(r=>recipeAllowedForPlanSlot(r,key,target))}
function personalFlexDefault(personId,key,dayIndex){
  const cat=categoryForPlanKey(key);
  const favorites=recipes.filter(r=>r.category===cat&&r.personalOwner===personId&&r.weekdayFavorite);
  if(!favorites.length)return null;
  if(personId==='alex'&&key==='breakfast')return favorites[dayIndex%favorites.length];
  if(personId==='heidi'&&key==='breakfast')return favorites.find(r=>r.id==='heidi-skyr-yoghurt-protein-chia')||favorites[0];
  if(personId==='heidi'&&key==='lunch')return favorites.find(r=>r.id==='heidi-rugbroed-koldroeget-laks')||favorites[0];
  return null;
}
function openFlexPicker(dayIndex,key,target,source='current'){closeManualPicker();const plan=flexPlanForSource(source);if(!plan)return;const rs=recipesForFlexTarget(key,target);const overlay=document.createElement('div');overlay.id='manual-picker';overlay.className='picker-overlay';overlay.innerHTML=`<div class="picker-panel"><div class="picker-head"><div><div class="eyebrow">${dayName(plan.items[dayIndex].day,plan.startDate)}</div><h2>Vælg ${keyLabel(key).toLowerCase()}</h2><p>${target==='shared'?'Til hele familien':target==='kids'?'Til Sophia + Carlo':target==='alex'?'Til Alex':'Til Heidi'}</p></div><button class="picker-close" onclick="closeManualPicker()">×</button></div><input class="search" id="flex-picker-q" placeholder="Søg…" oninput="filterFlexPicker(${dayIndex},'${key}','${target}','${source}')"><div class="picker-grid" id="flex-picker-grid">${rs.map(r=>flexPickCard(r,dayIndex,key,target,source)).join('')}</div></div>`;overlay.addEventListener('click',e=>{if(e.target===overlay)closeManualPicker()});document.body.appendChild(overlay);document.body.style.overflow='hidden'}
function flexPickCard(r,dayIndex,key,target,source='current'){return `<article class="picker-card">${recipeMedia(r,'picker-media')}<div class="picker-card-body"><h3>${escapeHtml(r.name)}</h3><div class="meta">${r.active||''} aktiv · ${r.total||''}</div><button class="btn" onclick="chooseFlexMeal(${dayIndex},'${key}','${target}','${r.id}','${source}')">Vælg denne</button></div></article>`}
function filterFlexPicker(dayIndex,key,target,source='current'){const q=(document.getElementById('flex-picker-q')?.value||'').toLowerCase(),rs=recipesForFlexTarget(key,target).filter(r=>r.name.toLowerCase().includes(q)||safeRecipeIngredients(r).join(' ').toLowerCase().includes(q));const grid=document.getElementById('flex-picker-grid');if(grid)grid.innerHTML=rs.map(r=>flexPickCard(r,dayIndex,key,target,source)).join('')||'<div class="empty">Ingen retter matcher søgningen.</div>'}
function chooseFlexMeal(dayIndex,key,target,recipeId,source='current'){const plan=flexPlanForSource(source);if(!plan)return;const d=plan.items[dayIndex],st=flexMealState(d,key),r=flexRecipe(recipeId);if(!r)return;if(target==='shared')clearAllLeftoverUsesForMeal(plan,d,key);else clearLeftoverUseForTarget(plan,d,key,target);if(target==='shared'){st.mode='shared';st.sharedId=recipeId;st.assignments={alex:recipeId,heidi:recipeId,kids:recipeId};st.lastHome={alex:recipeId,heidi:recipeId,kids:recipeId};d[key]=r}else{st.mode='individual';st.assignments[target]=recipeId;if(!st.lastHome)st.lastHome={};st.lastHome[target]=recipeId}if(source!=='draft')persistPlan();closeManualPicker();rerenderFlexSource(source)}
function renderFlexibleCurrentPlan(){normalizePlanStructure(currentPlan);currentPlan.items.forEach(d=>PLAN_MEAL_KEYS.forEach(k=>flexMealState(d,k)));const f=nutritionCheckFlexible(currentPlan),passed=f.filter(x=>x.ok).length;app.innerHTML=`<div class="shell">${siteHeader()}<div class="section-title"><div><span class="eyebrow">Nuværende madplan · fleksibel</span><h2>${currentPlan.days}-dages madplan</h2></div><button class="btn secondary" onclick="planner()">← Madplan</button></div><div class="plan-actions"><button class="btn" onclick="shoppingList()">🛒 Indkøbsliste</button><button class="btn secondary" onclick="flexiblePlanner()">＋ Lav ny fleksibel madplan</button></div><section class="nutrition-summary"><div><span class="eyebrow">Ernæringsfilter · Sophia + Carlo</span><h3>${passed} af ${f.length} pejlemærker ser gode ud</h3><p>Børnegruppen vurderes samlet, fordi Sophia + Carlo altid planlægges som 2 små børn.</p></div><div class="nutrition-chips">${f.slice(0,5).map(x=>`<span class="nutrition-chip ${x.ok?'ok':'attention'}">${x.ok?'✓':'•'} ${x.label}</span>`).join('')}</div></section><div class="engine-note"><b>Sådan læses planen:</b> Fælles ret står én gang på én linje. Brug <b>Gem som rester</b>, når der er mad tilbage eller I laver dobbelt, og vælg senere <b>Rester</b> på det måltid, hvor maden skal spises.</div>${flexPlanBoard(currentPlan,'current',true)}<div class="section-title"><h2>Ernæringsfilter · Sophia + Carlo</h2></div><div class="filter-check">${f.map(x=>`<div class="check-card ${x.ok?'':'warn'}"><strong>${x.ok?'✓':'•'} ${x.label}</strong>${x.text}</div>`).join('')}</div></div>${nav()}`}
function flexRecipesForPerson(plan,personId){normalizePlanStructure(plan);return plan.items.flatMap(d=>PLAN_MEAL_KEYS.map(k=>{const st=flexMealState(d,k);return flexRecipe(st.mode==='shared'?st.sharedId:st.assignments[personId])}).filter(Boolean))}
function nutritionCheckFlexible(plan){const all=flexRecipesForPerson(plan,'kids'),text=all.map(r=>(r.name+' '+safeRecipeIngredients(r).join(' ')+' '+(r.why||[]).join(' ')).toLowerCase()).join(' '),dinners=plan.items.map(d=>{const st=flexMealState(d,'dinner');return flexRecipe(st.mode==='shared'?st.sharedId:st.assignments.kids)}).filter(Boolean),fish=dinners.filter(r=>/laks|fisk|torsk|sej/i.test(r.name)).length,fatFish=dinners.filter(r=>/laks/i.test(r.name)).length,roles=new Set(dinners.map(dinnerRole));const ironDays=plan.items.filter(d=>PLAN_MEAL_KEYS.some(k=>{const st=flexMealState(d,k),r=flexRecipe(st.mode==='shared'?st.sharedId:st.assignments.kids);return r&&/oksekød|kød|æg|laks|fisk|havre|linser|bønner|rugbrød/i.test(r.name+' '+safeRecipeIngredients(r).join(' '))})).length;return [{label:'Jern hver dag',ok:ironDays===plan.days,text:`Sophia + Carlo har tydelige jernkilder på ${ironDays} af ${plan.days} dage.`},{label:'C-vitamin ved plantejern',ok:/bær|kiwi|tomat|passata|peberfrugt|broccoli/.test(text),text:'Børnenes plan indeholder C-vitaminrige råvarer sammen med ugens relevante plantejernskilder.'},{label:'Fisk og omega-3',ok:fatFish>=1&&fish>=(plan.days<5?1:2),text:`Børnegruppen har ${fish} fiskeaftener, heraf ${fatFish} med laks/fed fisk.`},{label:'Energi nok',ok:/kartoffel|pasta|ris|havre|rugbrød|banan|tortilla|brød/.test(text),text:'Børnenes måltider indeholder tydelige energikilder.'},{label:'Fedtvariation',ok:/olivenolie|evoo|avocado|peanutbutter|tahin|laks|smør|æg|yoghurt/.test(text),text:'Planen rummer flere af Kostkompassets fedtkilder.'},{label:'Mejeri i balance',ok:true,text:'Mejeri indgår som del af en varieret plan og ikke som eneste næringskilde.'},{label:'Variation over ugen',ok:roles.size>=Math.min(3,Math.max(1,dinners.length)),text:`Børnenes aftensmad varierer mellem ${roles.size} måltidsroller/proteintyper.`},{label:'Salt og forarbejdning',ok:true,text:'Brug fortsat opskrifternes børnetilpasning og hold ekstra salt lavt.'},{label:'Alderssikkerhed',ok:true,text:'Sophia + Carlo serveres efter opskrifternes småbørnstilpasninger.'},{label:'D-vitaminrutine',ok:true,text:'Håndteres separat efter familiens faste rutine.'}]}

function archiveCurrentPlan(){if(!currentPlan?.items?.length)return;normalizePlanStructure(currentPlan);const recipeIds=[];currentPlan.items.forEach(d=>PLAN_MEAL_KEYS.forEach(k=>{if(d[k]?.id&&!recipeIds.includes(d[k].id))recipeIds.push(d[k].id)}));planHistory=[...(planHistory||[]),{created:currentPlan.created||Date.now(),recipeIds}].slice(-8);saveHouseholdStateLocal()}
function generatePlan(){
  const days=Number(document.getElementById('days').value),busy='normal';
  const startDate=document.getElementById('plan-start-date')?.value||tomorrowISO();
  localStorage.setItem('kostkompas-plan-settings',JSON.stringify({days,startDate}));
  const pattern=patterns[days];const used=new Set();const out=[];
  for(let i=0;i<days;i++){
    const dinner=chooseDinner(pattern[i],used,busy,i);used.add(dinner.id);
    let lunch,leftover=false;
    if(i===0){const ids=firstLunchByBusy[busy];const base=ids.map(n=>rBy('Frokost',n)).filter(Boolean);lunch=pickPersonalized([...base,...customRecipes.filter(r=>r.category==='Frokost')],new Set(),i)}
    else{const prev=out[i-1].dinner;if(prev.isCustom){lunch=prev}else{const ln=lunchMap[prev.number]||1;lunch=rBy('Frokost',ln)}leftover=true;out[i-1].makeDouble=true}
    const bIds=breakfastByBusy[busy];const breakfast=pickPersonalized([...bIds.map(n=>rBy('Morgenmad',n)).filter(Boolean),...customRecipes.filter(r=>r.category==='Morgenmad')],new Set(),i);
    const snackMorning=pickSnack([breakfast,lunch],i*2);
    let snackAfternoon=pickSnack([lunch,dinner],i*2+1);
    if(snackAfternoon?.id===snackMorning?.id){const alt=recipes.filter(r=>r.category==='Mellemmåltider'&&!r.adultOnly&&r.id!==snackMorning.id);snackAfternoon=pickPersonalized(alt,new Set(),i+5)||snackAfternoon}
    out.push({day:i+1,breakfast,snackMorning,lunch,snackAfternoon,dinner,leftoverLunch:leftover,makeDouble:false,outMeals:{},manual:{}})
  }
  draftPlan={planType:'shared',days,busy:'normal',startDate,items:out,created:Date.now()};
  normalizePlanStructure(draftPlan);renderDraftPlan();
}
function renderDraftPlan(){
  if(draftPlan?.planType==='flex'){renderFlexibleDraft();return}
  if(!draftPlan){planner();return}
  app.innerHTML=`<div class="shell">${siteHeader()}<div class="section-title"><div><span class="eyebrow">Forslag</span><h2>${draftPlan.days}-dages ny madplan</h2></div><button class="btn secondary" onclick="planner()">← Tilbage</button></div><div class="engine-note"><b>Din nuværende madplan er ikke ændret.</b> Dette er kun et forslag. Den bliver først familiens Nuværende madplan, når du vælger “Brug denne madplan”.</div><div class="plan-actions"><button class="btn" onclick="activateDraftPlan()">✓ Brug denne madplan</button><button class="btn secondary" onclick="planner()">↻ Lav et andet forslag</button>${currentPlan?'<button class="btn secondary" onclick="renderCurrentPlan()">📅 Behold nuværende madplan</button>':''}</div><div class="week">${draftPlan.items.map(d=>`<section class="day-card"><div class="day-head"><h3>${dayName(d.day,draftPlan.startDate)}</h3></div><div class="draft-meal"><b>Morgenmad</b><span>${escapeHtml(d.breakfast?.name||'')}</span></div><div class="draft-meal"><b>Formiddagsmellemmåltid</b><span>${escapeHtml(d.snackMorning?.name||'')}</span></div><div class="draft-meal"><b>Frokost</b><span>${escapeHtml(d.lunch?.name||'')}</span></div><div class="draft-meal"><b>Eftermiddagsmellemmåltid</b><span>${escapeHtml(d.snackAfternoon?.name||'')}</span></div><div class="draft-meal"><b>Aftensmad</b><span>${escapeHtml(d.dinner?.name||'')}</span></div></section>`).join('')}</div></div>${nav()}`;
}
function activateDraftPlan(){
  if(!draftPlan)return;
  if(currentPlan?.items?.length)archiveCurrentPlan();
  currentPlan=draftPlan;draftPlan=null;shoppingChecks={};persistPlan();saveHouseholdStateLocal();renderCurrentPlan();
}
function quickShoppingHtml(recipe){
  loadHouseholdState();
  const groups={};(recipe.ingredients||[]).forEach(raw=>{const p=parseIngredient(raw,1);const c=categoryFor(p.name);(groups[c]??=[]).push(p)});
  const split=splitShoppingByPantry(groups),order=['Frugt & grønt','Fisk & kød','Mejeri & æg','Kolonial','Andet'];
  const need=order.flatMap(c=>(split.need[c]||[]).map(v=>({c,v}))),home=order.flatMap(c=>(split.home[c]||[]).map(v=>({c,v})));
  return `<section class="quick-shopping"><div class="section-title compact"><div><span class="eyebrow">Til netop denne ret</span><h2>🛒 Indkøbsliste</h2></div><button class="btn secondary" onclick="pantry()">🏡 Basislager</button></div><p class="muted">Listen er til den hurtige ret og ændrer ikke indkøbslisten til Nuværende madplan.</p><div class="quick-shopping-grid"><div class="shop-card"><h3>Det skal du købe</h3>${need.length?need.map(({c,v})=>{const key=`quick:${recipe.id}:${c}:${v.name}:${v.unit}`;return `<label class="shop-item"><input type="checkbox" ${shoppingChecks[key]?'checked':''} onchange="saveShoppingCheck('${encodeURIComponent(key)}',this.checked)"><span>${fmtItem(v)}</span></label>`}).join(''):'<p class="muted">Alt er markeret som basislager.</p>'}</div><aside class="shop-card"><h3>✓ Har hjemme / tjek basislager</h3>${home.length?home.map(({v})=>`<div class="home-item"><span>✓</span><span>${fmtItem(v)}</span></div>`).join(''):'<p class="muted small">Ingen af ingredienserne er markeret som basislager.</p>'}</aside></div></section>`;
}
function restorePlan(){try{currentPlan=JSON.parse(localStorage.getItem('kostkompas-current-plan')||'null')}catch(e){currentPlan=null}}
function dayName(i,startDate=null){
  const base=startDate||currentPlan?.startDate||isoLocalDate(new Date());
  const parts=String(base).split('-').map(Number);
  const d=parts.length===3?new Date(parts[0],parts[1]-1,parts[2],12,0,0):new Date();
  d.setDate(d.getDate()+Number(i||1)-1);
  const weekday=d.toLocaleDateString('da-DK',{weekday:'long'});
  const date=d.toLocaleDateString('da-DK',{day:'numeric',month:'short'});
  return `${weekday.charAt(0).toUpperCase()+weekday.slice(1)} · ${date}`;
}
function mealRow(label,r,note='',dayIndex=null,key=null,extraTools=''){
  if(!r)return `<div class="meal-row"><div class="meal-label">${label}</div><div><div class="meal-name">Ikke planlagt</div>${note?`<div class="meal-note">${note}</div>`:''}</div></div>`;
  const manual=dayIndex!==null&&key&&currentPlan?.items?.[dayIndex]?.manual?.[key];
  return `<div class="meal-row">
    <div class="meal-label">${label}</div>
    <div>
      <div class="meal-name" onclick="showRecipe('${r.id}')">${r.name}</div>
      ${manual?`<span class="manual-badge">Valgt af dig</span>`:''}
      ${note?`<div class="meal-note">${note}</div>`:''}
    </div>
    <div class="meal-tools">
      <button class="mini-btn" onclick="showRecipe('${r.id}')">Opskrift</button>
      ${dayIndex!==null&&key?`<button class="mini-btn" onclick="swapMeal(${dayIndex},'${key}')">↻ Byt ret</button><button class="mini-btn choose-btn" onclick="openManualPicker(${dayIndex},'${key}')">☰ Vælg selv ret</button>`:''}
      ${extraTools||''}
    </div>
  </div>`;
}
function mealIsOut(d,key){return !!d?.outMeals?.[key]}
function mealOutButton(dayIndex,key){const d=currentPlan?.items?.[dayIndex];const out=mealIsOut(d,key);return `<button class="mini-btn meal-out-btn ${out?'active':''}" onclick="toggleMealOut(${dayIndex},'${key}')">${out?'↩ Spis hjemme':'🍽 Spiser ude'}</button>`}
function freshLunchForDay(dayIndex){const ids=firstLunchByBusy.normal;return rBy('Frokost',ids[dayIndex%ids.length])||rBy('Frokost',3)}
function unlinkNextLunch(dayIndex){
  const d=currentPlan.items[dayIndex];d.makeDouble=false;
  if(dayIndex<currentPlan.items.length-1){const next=currentPlan.items[dayIndex+1];if(!next.manual)next.manual={};if(!next.manual.lunch&&next.leftoverLunch){next.lunch=freshLunchForDay(dayIndex+1);next.leftoverLunch=false}}
}
function linkNextLunch(dayIndex){
  const d=currentPlan.items[dayIndex];if(dayIndex>=currentPlan.items.length-1||mealIsOut(d,'dinner'))return;
  const next=currentPlan.items[dayIndex+1];if(!next.manual)next.manual={};
  if(!next.manual.lunch&&!mealIsOut(next,'lunch')){if(d.dinner?.isCustom)next.lunch=d.dinner;else{const ln=lunchMap[d.dinner.number]||1;next.lunch=rBy('Frokost',ln)||rBy('Frokost',1)}next.leftoverLunch=true;d.makeDouble=true}
}
function toggleMealOut(dayIndex,key){
  if(!currentPlan)return;ensureManualFlags();const d=currentPlan.items[dayIndex];if(!d.outMeals)d.outMeals={};const next=!d.outMeals[key];d.outMeals[key]=next;
  if(key==='dinner'){
    if(next)unlinkNextLunch(dayIndex);else linkNextLunch(dayIndex);
  }
  if(key==='lunch'&&dayIndex>0&&d.leftoverLunch){
    const prev=currentPlan.items[dayIndex-1];
    if(next)prev.makeDouble=false;else if(!mealIsOut(prev,'dinner'))prev.makeDouble=true;
  }
  persistPlan();renderCurrentPlan();
}
function plannedMealRow(label,d,i,key,note=''){
  if(mealIsOut(d,key))return `<div class="meal-row special-meal meal-out"><div class="meal-label">${label}</div><div><div class="meal-name">🍽️ I spiser ude</div><div class="meal-note">Dette måltid tælles ikke med i indkøbslisten.</div></div><div class="meal-tools">${mealOutButton(i,key)}</div></div>`;
  const r=d[key];
  const extra=mealOutButton(i,key);
  return mealRow(label,r,note,i,key,extra);
}
function dinnerPlanRow(d,i){
  if(mealIsOut(d,'dinner'))return plannedMealRow('Aftensmad',d,i,'dinner');
  const notes=[];if(d.makeDouble)notes.push('Lav dobbelt: aftensmad i dag → frokost i morgen');
  return mealRow('Aftensmad',d.dinner,notes.join(' · '),i,'dinner',mealOutButton(i,'dinner'));
}
function categoryForPlanKey(key){return {breakfast:'Morgenmad',snackMorning:'Mellemmåltider',lunch:'Frokost',snackAfternoon:'Mellemmåltider',dinner:'Aftensmad'}[key]}
function keyLabel(key){return {breakfast:'morgenmad',snackMorning:'formiddagsmellemmåltid',lunch:'frokost',snackAfternoon:'eftermiddagsmellemmåltid',dinner:'aftensmad'}[key]}
function openManualPicker(dayIndex,key){
  const category=categoryForPlanKey(key);
  const rs=recipes.filter(r=>recipeAllowedForPlanSlot(r,key,'shared'));
  closeManualPicker();
  const overlay=document.createElement('div');overlay.id='manual-picker';overlay.className='picker-overlay';
  overlay.innerHTML=`<div class="picker-panel">
    <div class="picker-head"><div><div class="eyebrow">${dayName(currentPlan?.items?.[dayIndex]?.day||dayIndex+1,currentPlan?.startDate)}</div><h2>Vælg selv ${keyLabel(key)}</h2><p>Vælg frit fra de ${rs.length} retter i kategorien.</p></div><button class="picker-close" onclick="closeManualPicker()">×</button></div>
    <input class="search" id="manual-q" placeholder="Søg…" oninput="filterManualPicker(${dayIndex},'${key}')">
    <div class="picker-grid" id="manual-picker-grid">${rs.map(r=>manualPickCard(r,dayIndex,key)).join('')}</div>
  </div>`;
  overlay.addEventListener('click',e=>{if(e.target===overlay)closeManualPicker()});
  document.body.appendChild(overlay);document.body.style.overflow='hidden';
}
function manualPickCard(r,dayIndex,key){
  const selected=currentPlan?.items?.[dayIndex]?.[key]?.id===r.id;
  return `<article class="picker-card ${selected?'selected':''}">${recipeMedia(r,'picker-media')}<div class="picker-card-body"><h3>${r.name}</h3><div class="meta">${r.active||''} aktiv · ${r.total||''}</div><button class="btn ${selected?'secondary':''}" onclick="chooseManualMeal(${dayIndex},'${key}','${r.id}')">${selected?'Valgt nu':'Vælg denne'}</button></div></article>`
}
function filterManualPicker(dayIndex,key){
  const q=(document.getElementById('manual-q')?.value||'').toLowerCase();const category=categoryForPlanKey(key);
  const rs=recipes.filter(r=>recipeAllowedForPlanSlot(r,key,'shared')&&(r.name.toLowerCase().includes(q)||safeRecipeIngredients(r).join(' ').toLowerCase().includes(q)));
  const grid=document.getElementById('manual-picker-grid');if(grid)grid.innerHTML=rs.map(r=>manualPickCard(r,dayIndex,key)).join('')||'<div class="empty">Ingen retter matcher søgningen.</div>';
}
function closeManualPicker(){const el=document.getElementById('manual-picker');if(el)el.remove();document.body.style.overflow=''}
function ensureManualFlags(){if(!currentPlan)return;currentPlan.items.forEach(d=>{if(!d.manual)d.manual={}})}
function chooseManualMeal(dayIndex,key,recipeId){
  if(!currentPlan)return;ensureManualFlags();
  const r=recipes.find(x=>x.id===recipeId);if(!r)return;
  const d=currentPlan.items[dayIndex];d[key]=r;d.manual[key]=true;
  if(key==='lunch'){d.leftoverLunch=false}
  if(key==='dinner'){
    if(dayIndex<currentPlan.items.length-1){
      const nextDay=currentPlan.items[dayIndex+1];if(!nextDay.manual)nextDay.manual={};
      if(!nextDay.manual.lunch){
        if(r.isCustom)nextDay.lunch=r;else{const ln=lunchMap[r.number]||1;nextDay.lunch=rBy('Frokost',ln)||rBy('Frokost',1)}nextDay.leftoverLunch=true;d.makeDouble=true;
      }else{
        d.makeDouble=false;
      }
    }else d.makeDouble=false;
  }
  // Manuelt valgte mellemmåltider bevares. Ellers følger de dagens øvrige råvarer.
  if(key==='breakfast'||key==='lunch'||key==='dinner'){
    if(!d.manual.snackMorning)d.snackMorning=pickSnack([d.breakfast,d.lunch],dayIndex*2);
    if(!d.manual.snackAfternoon)d.snackAfternoon=pickSnack([d.lunch,d.dinner],dayIndex*2+1);
  }
  persistPlan();closeManualPicker();renderCurrentPlan();
}

function randomOther(list,currentId){
  const choices=list.filter(r=>r && r.id!==currentId);
  if(!choices.length)return list.find(Boolean);
  return choices[Math.floor(Math.random()*choices.length)];
}
function candidatesForMeal(dayIndex,key){
  const d=currentPlan.items[dayIndex];
  if(key==='breakfast')return recipes.filter(r=>r.category==='Morgenmad'&&recipeAllowedForTarget(r,'shared'));
  if(key==='snackMorning'||key==='snackAfternoon')return recipes.filter(r=>r.category==='Mellemmåltider'&&recipeAllowedForTarget(r,'shared'));
  if(key==='lunch')return recipes.filter(r=>r.category==='Frokost'&&recipeAllowedForTarget(r,'shared'));
  if(key==='dinner'){
    const role=dinnerRole(d.dinner);
    let ids=dinnerPools[role]||[];
    let pool=ids.map(n=>rBy('Aftensmad',n)).filter(Boolean);
    if(pool.length<2)pool=recipes.filter(r=>r.category==='Aftensmad'&&recipeAllowedForTarget(r,'shared'));
    return pool;
  }
  return [];
}
function swapMeal(dayIndex,key){
  if(!currentPlan)return;ensureManualFlags();
  const d=currentPlan.items[dayIndex];const current=d[key];const next=randomOther(candidatesForMeal(dayIndex,key),current?.id);if(!next)return;
  d[key]=next;delete d.manual[key];
  if(key==='lunch')d.leftoverLunch=false;
  if(key==='dinner'){
    if(dayIndex<currentPlan.items.length-1){
      const nextDay=currentPlan.items[dayIndex+1];if(!nextDay.manual)nextDay.manual={};
      if(!nextDay.manual.lunch){
        d.makeDouble=true;const ln=lunchMap[next.number]||1;nextDay.lunch=rBy('Frokost',ln)||rBy('Frokost',1);nextDay.leftoverLunch=true;
      }else d.makeDouble=false;
    }else d.makeDouble=false;
  }
  if(key==='breakfast'||key==='lunch'||key==='dinner'){if(!d.manual.snackMorning)d.snackMorning=pickSnack([d.breakfast,d.lunch],dayIndex*2+Math.floor(Math.random()*3));if(!d.manual.snackAfternoon)d.snackAfternoon=pickSnack([d.lunch,d.dinner],dayIndex*2+1+Math.floor(Math.random()*3));}
  persistPlan();renderCurrentPlan();
}
function renderCurrentPlanCore(){
  closeManualPicker();
  if(!currentPlan){planner();return}
  normalizePlanStructure(currentPlan);
  if(currentPlan.planType==='flex'){renderFlexibleCurrentPlan();return}
  currentPlan.items.forEach(d=>{if(!d.outMeals||typeof d.outMeals!=='object')d.outMeals={};});
  const f=nutritionCheck(currentPlan),passed=f.filter(x=>x.ok).length;
  const keyFilter=f.filter(x=>['Jern hver dag','C-vitamin ved plantejern','Fisk og omega-3','Fedtvariation','Variation over ugen'].includes(x.label));
  app.innerHTML=`<div class="shell">${siteHeader()}
    <div class="section-title">
      <div><span class="eyebrow">Nuværende madplan</span><h2>${currentPlan.days}-dages madplan</h2></div>
      <button class="btn secondary" onclick="planner()">← Indstillinger</button>
    </div>
    <div class="plan-actions">
      <button class="btn" onclick="shoppingList()">🛒 Indkøbsliste</button>
      <button class="btn secondary" onclick="planner()">＋ Lav ny madplan</button>
    </div>
    <section class="nutrition-summary"><div><span class="eyebrow">Ugens Ernæringsfilter</span><h3>${passed} af ${f.length} pejlemærker ser gode ud</h3><p>Et hurtigt overblik efter Kostkompasset – ikke kalorietælling eller en rigid sundhedsscore.</p></div><div class="nutrition-chips">${keyFilter.map(x=>`<span class="nutrition-chip ${x.ok?'ok':'attention'}">${x.ok?'✓':'•'} ${x.label}</span>`).join('')}</div></section>
    <div class="engine-note"><b>Planen er fleksibel.</b> Markér “Spiser ude” på det enkelte måltid, hvis I ikke spiser hjemme. Rester og indkøbsliste justeres automatisk.</div>
    <div class="week">
      ${currentPlan.items.map((d,i)=>`<section class="day-card ${Object.values(d.outMeals||{}).some(Boolean)?'day-adjusted':''}">
        <div class="day-head"><h3>${dayName(d.day,currentPlan.startDate)}</h3>${Object.values(d.outMeals||{}).some(Boolean)?'<span class="day-tag">Tilpasset</span>':''}</div>
        ${plannedMealRow('Morgenmad',d,i,'breakfast')}
        ${plannedMealRow('Formiddagsmellemmåltid',d,i,'snackMorning')}
        ${plannedMealRow('Frokost',d,i,'lunch',d.leftoverLunch?'Planlagt fra gårsdagens aftensmad · indkøb tælles via dobbelt aftensmad':'')}
        ${plannedMealRow('Eftermiddagsmellemmåltid',d,i,'snackAfternoon')}
        ${dinnerPlanRow(d,i)}
      </section>`).join('')}
    </div>
    <div class="section-title"><h2>Ernæringsfilter · detaljer</h2></div>
    <div class="filter-check">${f.map(x=>`<div class="check-card ${x.ok?'':'warn'}"><strong>${x.ok?'✓':'•'} ${x.label}</strong>${x.text}</div>`).join('')}</div>
  </div>${nav()}`;
}
function renderCurrentPlan(){
  try{
    if(!currentPlan||!Array.isArray(currentPlan.items)||!currentPlan.items.length){planner();return}
    normalizePlanStructure(currentPlan);
    renderCurrentPlanCore();
  }catch(err){
    console.error('renderCurrentPlan failed',err);
    // Forsøg én sikker migrering fra den gemte plan og åbn igen.
    try{normalizePlanStructure(currentPlan);renderCurrentPlanCore();return}catch(e){console.error('renderCurrentPlan retry failed',e)}
    alert('Den gemte madplan er fra en ældre version og kunne ikke vises korrekt. Du kan lave en ny plan uden at miste opskrifter eller basislager.');
    planner();
  }
}
function generatePlanFromStored(){const s=JSON.parse(localStorage.getItem('kostkompas-plan-settings')||'{"days":4}');planner();setTimeout(()=>{document.getElementById('days').value=s.days||4;const date=document.getElementById('plan-start-date');if(date)date.value=s.startDate||tomorrowISO();generatePlan()},0)}
function nutritionCheck(plan){
  const activeDinners=plan.items.filter(d=>!mealIsOut(d,'dinner')).map(x=>x.dinner).filter(Boolean);
  const all=plan.items.flatMap(d=>[['breakfast',d.breakfast],['snackMorning',d.snackMorning],['lunch',d.lunch],['snackAfternoon',d.snackAfternoon],['dinner',d.dinner]].filter(([k])=>!mealIsOut(d,k)).map(([,r])=>r)).filter(Boolean);
  const text=all.map(r=>(r.name+' '+safeRecipeIngredients(r).join(' ')+' '+(r.why||[]).join(' ')).toLowerCase()).join(' ');
  const fish=activeDinners.filter(r=>/laks|fisk|torsk|sej/.test(r.name.toLowerCase())).length;
  const fatFish=activeDinners.filter(r=>/laks/.test(r.name.toLowerCase())).length;
  const ironDays=plan.items.filter(d=>[['breakfast',d.breakfast],['snackMorning',d.snackMorning],['lunch',d.lunch],['snackAfternoon',d.snackAfternoon],['dinner',d.dinner]].filter(([k])=>!mealIsOut(d,k)).map(([,r])=>r).filter(Boolean).some(r=>/oksekød|kød|æg|laks|fisk|havre|linser|bønner|rugbrød/i.test((r.name+' '+safeRecipeIngredients(r).join(' '))))).length;
  const roles=new Set(activeDinners.map(r=>dinnerRole(r)));
  const fishTarget=plan.days<5?1:2;
  return [
  {label:'Jern hver dag',ok:ironDays===plan.days,text:`Jernkilder optræder på ${ironDays} af ${plan.days} dage.`},
  {label:'C-vitamin ved plantejern',ok:/bær|kiwi|tomat|passata|peberfrugt|broccoli|clementin|appelsin/.test(text),text:'Planen indeholder frugt, bær eller grønt med C-vitamin sammen med ugens plantejernskilder.'},
  {label:'Fisk og omega-3',ok:fatFish>=1&&fish>=fishTarget,text:`${fish} planlagte fiskeaftener hjemme, heraf ${fatFish} med laks/fed fisk.${plan.items.some(d=>mealIsOut(d,'dinner'))?' Aftensmåltider ude vurderes ikke som fiskemåltid.':''}`},
  {label:'Energi nok',ok:/kartoffel|pasta|ris|havre|rugbrød|banan|tortilla|brød/.test(text),text:'Måltiderne indeholder gennemgående tydelige energikilder til både voksne og små børn.'},
  {label:'Fedtvariation',ok:/evoo|olivenolie/.test(text)&&/avocado|peanutbutter|tahin|laks|smør|æg|yoghurt/.test(text),text:'Olivenolie kombineres med andre fedtkilder som avocado, nøddesmør, fisk, æg, smør eller mejeri.'},
  {label:'Mejeri i balance',ok:true,text:'Mejeri indgår som del af måltiderne og er ikke planens eneste protein-/fedtkilde.'},
  {label:'Variation over ugen',ok:roles.size>=Math.min(3,Math.max(1,activeDinners.length)),text:`De ${activeDinners.length} planlagte hjemmeaftener varierer mellem ${roles.size} måltidsroller/proteintyper.`},
  {label:'Salt og forarbejdning',ok:true,text:'Planen er bygget af Kostkompas-opskrifter; børneportioner tilpasses fortsat for salt og færdigprodukter vælges efter Kostsystemet.'},
  {label:'Alderssikkerhed',ok:true,text:'Brug opskrifternes konkrete småbørnstilpasninger ved servering.'},
  {label:'D-vitaminrutine',ok:true,text:'Håndteres separat efter familiens faste rutine, ikke via madplanen.'}
  ]
}
function dinnerRole(r){const n=Number(r.number);for(const [k,a] of Object.entries(dinnerPools))if(a.includes(n))return k;return 'other'}

function parseFraction(s){if(/^\d+\/\d+$/.test(s)){const[a,b]=s.split('/').map(Number);return a/b}return Number(s.replace(',','.'))}
function normName(s){
  return s.toLowerCase()
    .replace(/arla cultura/gi,'')
    .replace(/øko naturel/gi,'')
    .replace(/chosen foods classic avocado oil mayo|chosen foods avocado-mayo|chosen foods classic|chosen foods/gi,'avocado-mayo')
    .replace(/heinz organic tomato ketchup/gi,'ketchup')
    .replace(/rømer tahin uden salt ø|rømer tahin/gi,'tahin')
    .replace(/ekstra jomfruolivenolie|\bevoo\b/gi,'olivenolie')
    .replace(/a38\s*3,5\s*%|a38\s*3\.5\s*%|a38/gi,'a38')
    .replace(/naturel yoghurt/gi,'yoghurt naturel')
    .replace(/100\s*%\s*smooth\s*peanutbutter|100\s*%\s*peanutbutter/gi,'peanutbutter')
    .replace(/100\s*%\s*mandelsmør/gi,'mandelsmør')
    .replace(/\bkogte kartofler\b|\bkartoflerne\b/gi,'kartofler')
    .replace(/\btilberedt laks\b/gi,'laks')
    .replace(/\btilberedt kylling\b/gi,'kylling')
    .replace(/\bmodne bananer\b|\bmoden banan\b/gi,'banan')
    .replace(/\bkiwier\b/gi,'kiwi')
    .replace(/\bcitronsaft\b|\bcitronjuice\b/gi,'citron')
    .replace(/\blimesaft\b|\blimejuice\b/gi,'lime')
    .replace(/\bmeget mørt grønt\b/gi,'broccoli')
    .replace(/\s+/g,' ')
    .trim();
}
function parseIngredient(s,m=1){
  let x=s.trim();
  // Brøker først, understøt intervaller (fx 200-225 g), og kræv ordgrænse efter enheder.
  // Det forhindrer fx "2 gulerødder" i at blive læst som "2 g ulerødder".
  let match=x.match(/^(\d+\/\d+|\d+(?:[.,]\d+)?)(?:\s*[-–]\s*(\d+\/\d+|\d+(?:[.,]\d+)?))?\s*(?:(kg|ml|dl|g|l|spsk|tsk|stk\.?|dåser|dåse|pk\.?|fed|bundt|små skiver|skiver|skive)\b)?\s*(.*)$/i);
  if(!match)return {name:normName(x),display:x,qty:null,unit:'',raw:x};

  const low=parseFraction(match[1]);
  const high=match[2]?parseFraction(match[2]):low;
  let qty=high*m; // brug øvre ende på indkøbslisten, så der er nok
  let unit=(match[3]||'stk').toLowerCase().replace('.','');
  let rest=(match[4]||'').trim();

  rest=rest.replace(/^(stor|store|lille|små|moden|modne|fintrevet|revet|kogt|kogte|tilberedt|meget mør|blødt|bløde|hjemmelavet|hjemmelavede)\s+/i,'');

  if(unit==='kg'){qty*=1000;unit='g'}
  if(unit==='l'){qty*=1000;unit='ml'}
  if(unit==='dl'){qty*=100;unit='ml'}
  if(unit==='dåse'||unit==='dåser')unit='dåse';

  return {name:normName(rest||x),qty,unit,raw:x};
}
function categoryFor(name){const n=name.toLowerCase();if(/laks|torsk|sej|fisk|kylling|oksekød|kalv|flæsk|kød/.test(n))return 'Fisk & kød';if(/æg|a38|yoghurt|ost|mascarpone|fløde|mælk|smør/.test(n))return 'Mejeri & æg';if(/kartof|broccoli|guler|avocado|kiwi|banan|bær|æble|pære|peber|tomat|citron|lime|løg|agurk|ærter|kål|dild|persille|purløg/.test(n))return 'Frugt & grønt';if(/havre|pasta|ris|rugbrød|brød|tortilla|pita|linser|bønner|kikærter|passata|tomater|kokosmælk|tahin|peanut|mandel|mel/.test(n))return 'Kolonial';return 'Andet'}
const preparedComponentRecipes={
  'mellemmaltid-5':{
    adult:['1 banan','2 æg','50 g havregryn','1 spsk 100 % peanutbutter','5 g smør'],
    kids2:['1 banan','2 æg','50 g havregryn','1 spsk 100 % peanutbutter','5 g smør'],
    family:['1 banan','2 æg','50 g havregryn','1 spsk 100 % peanutbutter','5 g smør']
  },
  'mellemmaltid-12':{adult:['2 æg','1 banan','70 g havregryn','50 ml mælk/vand','5 g smør'],kids2:['2 æg','1 banan','70 g havregryn','50 ml mælk/vand','5 g smør'],family:['4 æg','2 bananer','140 g havregryn','100 ml mælk/vand','10 g smør']},
  'mellemmaltid-18':{adult:['100 g sød kartoffel','1 æg','40 g havregryn','1/2 banan','5 g smør'],kids2:['100 g sød kartoffel','1 æg','40 g havregryn','1/2 banan','5 g smør'],family:['300 g sød kartoffel','3 æg','120 g havregryn','1 banan','10 g smør']},
  'mellemmaltid-20':{adult:['100 g laks','150 g kartofler','1 æg','15 g havregryn','5 g smør'],kids2:['65 g laks','125 g kartofler','1 æg','10 g havregryn','5 g smør'],family:['300 g laks','450 g kartofler','1 æg','40 g havregryn','10 g smør']}
};
function preparedComponentLines(r,kind){return preparedComponentRecipes[r?.id]?.[kind]||null}
function isPreparedComponentLine(raw){return /mini-havrepandekag|ægge-havrevaffel|sød kartoffel-havrepandekag|lakse-kartoffeldelle/i.test(raw)}
function normalizeShoppingIngredient(p){
  const q={...p};
  // Saml citron/lime på tværs af stk, tsk, spsk og ml. Indkøbslisten viser hele frugter.
  if((q.name==='citron'||q.name==='lime')&&q.qty){
    const juiceMl=q.name==='citron'?45:30;
    if(q.unit==='tsk'){q.qty=(q.qty*5)/juiceMl;q.unit='stk'}
    else if(q.unit==='spsk'){q.qty=(q.qty*15)/juiceMl;q.unit='stk'}
    else if(q.unit==='ml'){q.qty=q.qty/juiceMl;q.unit='stk'}
  }
  return q;
}
function buildShopping(plan){
  // V4: Indkøbslisten bygges fra strukturerede råvare-id'er, ikke fra visningsteksten i opskrifterne.
  const map=new Map(),sourceBatches=new Map();
  const addStructured=(r,kind,m=1)=>{
    if(!r)return;
    if(r.source&&plan.planType==='flex'){const previous=sourceBatches.get(r.id)||0;if(previous>=m)return;sourceBatches.set(r.id,m);m-=previous;}
    const rows=shoppingV4?.[r.id]?.[kind];
    if(Array.isArray(rows)){
      rows.forEach(x=>{
        if(!x?.id||!x.amount)return;
        const key=x.id+'|'+x.unit;
        if(!map.has(key))map.set(key,{id:x.id,name:ingredientRegistryV4[x.id]?.name||x.id,qty:0,unit:x.unit,raw:x.raw||''});
        map.get(key).qty+=Number(x.amount||0)*m;
      });
      return;
    }
    // Egne retter og eventuelle opskrifter uden V4-data bruger den gamle parser som forsigtig fallback.
    (r.ingredients||[]).forEach(raw=>{
      const p=normalizeShoppingIngredient(parseIngredient(raw,m));
      if(!p?.name)return;
      if(r.source){p.name=p.name.replace(/\s*\(valgfri(?:t|e)?(?: topping)?\)\s*/gi,' ').replace(/,\s*(?:rå|kogt|dybfrost|frost|frossen|friske|finvalsede|moden|revet|stødt|tørret)(?=,|\s*\(|$)/gi,'').trim();if(/^(?:vand|kogevand|kogende vand)$/.test(p.name))return;}
      const key='legacy:'+p.name+'|'+p.unit;
      if(!map.has(key))map.set(key,{...p,id:null,qty:p.qty||0,count:p.qty?0:1});
      else{const o=map.get(key);if(p.qty)o.qty+=p.qty;else o.count=(o.count||0)+1}
    });
  };
  if(plan.planType==='flex'){
    normalizePlanStructure(plan);plan.items.forEach((d,dayIndex)=>PLAN_MEAL_KEYS.forEach(key=>{
      sourceBatches.clear();const st=flexMealState(d,key);
      if(st.mode==='shared'){
        if(st.leftoverUseId)return;
        const extra=(plan.leftovers||[]).some(lo=>!lo.removed&&lo.sourceDayIndex===dayIndex&&lo.sourceKey===key&&lo.sourceTarget==='shared'&&lo.extraPurchase)?2:1;
        addStructured(flexRecipe(st.sharedId)||d[key],'family',extra);return
      }
      const ids=st.assignments||{},uses=st.leftoverUseIds||{};
      const hasIndividualExtra=(plan.leftovers||[]).some(lo=>!lo.removed&&lo.sourceDayIndex===dayIndex&&lo.sourceKey===key&&lo.extraPurchase&&['alex','heidi','kids'].includes(lo.sourceTarget));if(ids.alex&&ids.alex!==FLEX_OUT&&ids.alex===ids.heidi&&ids.alex===ids.kids&&!uses.alex&&!uses.heidi&&!uses.kids&&!hasIndividualExtra){addStructured(flexRecipe(ids.alex),'family');return}
      if(ids.alex&&ids.alex!==FLEX_OUT&&!uses.alex){const m=(plan.leftovers||[]).some(lo=>!lo.removed&&lo.sourceDayIndex===dayIndex&&lo.sourceKey===key&&lo.sourceTarget==='alex'&&lo.extraPurchase)?2:1;addStructured(flexRecipe(ids.alex),'adult',m)}
      if(ids.heidi&&ids.heidi!==FLEX_OUT&&!uses.heidi){const m=(plan.leftovers||[]).some(lo=>!lo.removed&&lo.sourceDayIndex===dayIndex&&lo.sourceKey===key&&lo.sourceTarget==='heidi'&&lo.extraPurchase)?2:1;addStructured(flexRecipe(ids.heidi),'adult',m)}
      if(ids.kids&&ids.kids!==FLEX_OUT&&!uses.kids){const m=(plan.leftovers||[]).some(lo=>!lo.removed&&lo.sourceDayIndex===dayIndex&&lo.sourceKey===key&&lo.sourceTarget==='kids'&&lo.extraPurchase)?2:1;addStructured(flexRecipe(ids.kids),'kids2',m)}
    }));
  }else{
    plan.items.forEach((d,i)=>{
      if(!mealIsOut(d,'breakfast'))addStructured(d.breakfast,'family');
      if(!mealIsOut(d,'lunch')&&(i===0||!d.leftoverLunch))addStructured(d.lunch,'family');
      if(!mealIsOut(d,'dinner'))addStructured(d.dinner,'family',d.makeDouble?2:1);
      if(!mealIsOut(d,'snackMorning'))addStructured(d.snackMorning,'family');
      if(!mealIsOut(d,'snackAfternoon'))addStructured(d.snackAfternoon,'family');
    });
  }
  const groups={};
  for(const v of map.values()){
    const reg=v.id?ingredientRegistryV4[v.id]:null;
    const c=reg?.cat||categoryFor(v.name);
    (groups[c]??=[]).push(v);
  }
  return groups;
}
function fmtPurchaseAmount(q,unit){
  if(unit==='g'&&q>=1000)return `${String(Math.round(q/100)/10).replace('.',',')} kg`;
  if(unit==='ml'&&q>=1000)return `${String(Math.round(q/100)/10).replace('.',',')} l`;
  return `${String(Math.round(q*10)/10).replace('.',',')} ${unit}`;
}
function fmtItem(v){
  if(!v?.id){
    if(v.qty){let q=v.qty,unit=v.unit;if(unit==='stk')q=Math.ceil(q-1e-9);return `${String(Math.round(q*10)/10).replace('.',',')} ${unit} ${v.name.charAt(0).toUpperCase()+v.name.slice(1)}`}
    return v.raw||v.name;
  }
  const reg=ingredientRegistryV4[v.id]||{};
  const name=reg.name||v.name;
  let q=Number(v.qty||0),unit=v.unit;
  if(reg.presence)return `${reg.packLabel||'1 pakke'} ${name}`;
  if(reg.pack){
    const packs=Math.max(1,Math.ceil(q/reg.pack-1e-9));
    if(packs===1){
      if(reg.pack===1000&&reg.unit==='g')return `1 kg ${name}`;
      if(reg.pack===1000&&reg.unit==='ml')return `1 l ${name}`;
      return `1 × ${reg.packLabel||fmtPurchaseAmount(reg.pack,reg.unit)} ${name}`;
    }
    return `${packs} × ${reg.packLabel||fmtPurchaseAmount(reg.pack,reg.unit)} ${name}`;
  }
  if(unit==='piece')return `${Math.max(1,Math.ceil(q-1e-9))} stk ${name}`;
  if(unit==='can')return `${Math.max(1,Math.ceil(q-1e-9))} ${Math.ceil(q-1e-9)===1?'dåse':'dåser'} ${name}`;
  if(unit==='bunch')return `${Math.max(1,Math.ceil(q-1e-9))} ${Math.ceil(q-1e-9)===1?'bundt':'bundter'} ${name}`;
  if(reg.round)q=Math.ceil(q/reg.round-1e-9)*reg.round;
  return `${fmtPurchaseAmount(q,unit)} ${name}`;
}

function shoppingPlanMeal(label,r,note=''){
  if(!r)return `<div class="shop-plan-meal no-photo"><div></div><div><span>${label}</span><strong>Ikke planlagt</strong>${note?`<small>${note}</small>`:''}</div></div>`;
  return `<div class="shop-plan-meal">${r.image?`<img src="${r.image}" alt="">`:`<div class="shop-plan-placeholder">🍽️</div>`}<div><span>${label}</span><strong>${r.name}</strong>${note?`<small>${note}</small>`:''}</div></div>`
}
function shoppingPlanOverview(){
  if(currentPlan?.planType==='flex')return `<section class="shopping-plan-section"><div class="shopping-plan-head"><div><span class="eyebrow">Overblik · fleksibel</span><h2>Madplanen du handler til</h2><p>Mængderne følger MASTER v3: 1 voksen til Alex, 1 voksen til Heidi og 2 små børn til Sophia + Carlo. Når alle får samme ret, bruges familieportionen direkte.</p></div><button class="btn secondary" onclick="renderCurrentPlan()">Redigér madplan</button></div><div class="shopping-days">${currentPlan.items.map(d=>`<article class="shopping-day flex-shopping-day"><h3>${dayName(d.day,currentPlan.startDate)}</h3>${PLAN_MEAL_KEYS.map(k=>{const st=flexMealState(d,k);if(st.mode==='shared'){const r=flexRecipe(st.sharedId);return shoppingPlanMeal(keyLabel(k),r,st.leftoverUseId?'🥡 Rester · intet nyt indkøb':'Alle får det samme')}return `<div class="shop-flex-group"><span>${keyLabel(k)}</span>${flexPeople.map(p=>`<small><b>${p.name}:</b> ${st.assignments[p.id]===FLEX_OUT?'🍽️ Spiser ude':escapeHtml(flexRecipe(st.assignments[p.id])?.name||'Ikke planlagt')}</small>`).join('')}</div>`}).join('')}</article>`).join('')}</div></section>`;
  return `<section class="shopping-plan-section"><div class="shopping-plan-head"><div><span class="eyebrow">Overblik</span><h2>Madplanen du handler til</h2><p>Her kan du hurtigt se, hvilke måltider indkøbslisten dækker – inkl. jeres tilpassede dage.</p></div><button class="btn secondary" onclick="renderCurrentPlan()">Redigér madplan</button></div>
    <div class="shopping-days">${currentPlan.items.map((d,i)=>`<article class="shopping-day"><h3>${dayName(d.day,currentPlan.startDate)}</h3>${mealIsOut(d,'breakfast')?shoppingPlanMeal('Morgenmad',null,'Spiser ude · intet indkøb'):shoppingPlanMeal('Morgenmad',d.breakfast)}${mealIsOut(d,'snackMorning')?shoppingPlanMeal('Formiddagsmellemmåltid',null,'Spiser ude · intet indkøb'):shoppingPlanMeal('Formiddagsmellemmåltid',d.snackMorning)}${mealIsOut(d,'lunch')?shoppingPlanMeal('Frokost',null,'Spiser ude · intet indkøb'):shoppingPlanMeal('Frokost',d.lunch,d.leftoverLunch?'Rester fra dagen før':'')}${mealIsOut(d,'snackAfternoon')?shoppingPlanMeal('Eftermiddagsmellemmåltid',null,'Spiser ude · intet indkøb'):shoppingPlanMeal('Eftermiddagsmellemmåltid',d.snackAfternoon)}${mealIsOut(d,'dinner')?shoppingPlanMeal('Aftensmad',null,'Spiser ude · intet indkøb'):shoppingPlanMeal('Aftensmad',d.dinner,d.makeDouble?'Lav dobbelt → frokost i morgen':'')}</article>`).join('')}</div>
  </section>`
}


function customRecipeEditor(id=''){
  const existing=id?customRecipes.find(r=>r.id===id):null;
  const category=existing?.category||'Aftensmad';
  const groups=[['fatFish','Fed fisk'],['leanFish','Mager fisk'],['beef','Oksekød / rødt kød'],['chicken','Kylling / fjerkræ'],['egg','Æg / bælgfrugter / vegetarisk']];
  app.innerHTML=`<div class="shell">${siteHeader()}<div class="section-title"><div><span class="eyebrow">Familiens egne retter</span><h2>${existing?'Redigér egen ret':'Tilføj jeres egen ret'}</h2></div><button class="btn secondary" onclick="library()">← Opskrifter</button></div>
  <p class="muted">Egne retter synkroniseres mellem jeres enheder og kan vælges i madplanen. Aftensmadsretter kan også bruges af den personlige madplansmotor, når du angiver rettens hovedtype.</p>
  <form class="custom-recipe-form" onsubmit="saveCustomRecipe(event,'${existing?.id||''}')">
    <div class="custom-form-grid"><label><span>Navn</span><input id="cr-name" required value="${escapeHtml(existing?.name||'')}" placeholder="Fx Mormors frikadeller"></label>
    <label><span>Kategori</span><select id="cr-category" onchange="toggleCustomPlanGroup()">${['Morgenmad','Frokost','Aftensmad','Mellemmåltider'].map(c=>`<option ${c===category?'selected':''}>${c}</option>`).join('')}</select></label>
    <label><span>Aktiv tid</span><input id="cr-active" value="${escapeHtml(existing?.active||'20 min')}" placeholder="Fx 20 min"></label>
    <label><span>Samlet tid</span><input id="cr-total" value="${escapeHtml(existing?.total||'30 min')}" placeholder="Fx 30 min"></label></div>
    <label id="cr-plan-group-wrap" class="custom-wide"><span>Hovedtype til madplansmotoren</span><select id="cr-plan-group">${groups.map(([v,l])=>`<option value="${v}" ${existing?.planGroup===v?'selected':''}>${l}</option>`).join('')}</select><small>Bruges kun, hvis retten er aftensmad.</small></label>
    <label class="custom-wide"><span>Ingredienser · én pr. linje</span><textarea id="cr-ingredients" required rows="8" placeholder="500 g hakket oksekød\n1 løg\n700 g kartofler">${escapeHtml((existing?.ingredients||[]).join('\n'))}</textarea></label>
    <label class="custom-wide"><span>Fremgangsmåde · ét trin pr. linje</span><textarea id="cr-steps" required rows="8" placeholder="Hak løget fint.\nSteg kødet.\nServer med ...">${escapeHtml((existing?.steps||[]).join('\n'))}</textarea></label>
    <label class="custom-wide"><span>Sovs / dip / smag <small>valgfrit</small></span><textarea id="cr-taste" rows="3">${escapeHtml(existing?.taste||'')}</textarea></label>
    <label class="custom-wide"><span>Småbørnstilpasning <small>valgfrit</small></span><textarea id="cr-child" rows="3">${escapeHtml(existing?.child||'')}</textarea></label>
    <label class="custom-wide"><span>Hvorfor passer retten i Kostkompasset? <small>én pointe pr. linje</small></span><textarea id="cr-why" rows="4">${escapeHtml((existing?.why||[]).join('\n'))}</textarea></label>
    <div class="custom-recipe-actions"><button class="btn" type="submit">${existing?'Gem ændringer':'Tilføj retten'}</button>${existing?`<button class="btn secondary" type="button" onclick="showRecipe('${existing.id}')">Annullér</button>`:''}</div>
  </form></div>${nav()}`;
  toggleCustomPlanGroup();
}
function toggleCustomPlanGroup(){const wrap=document.getElementById('cr-plan-group-wrap');if(wrap)wrap.style.display=document.getElementById('cr-category')?.value==='Aftensmad'?'grid':'none'}
function linesFrom(id){return (document.getElementById(id)?.value||'').split(/\n+/).map(x=>x.trim()).filter(Boolean)}
async function saveCustomRecipe(e,id=''){
  e.preventDefault();const category=document.getElementById('cr-category').value;const existing=id?customRecipes.find(r=>r.id===id):null;
  const recipe={id:existing?.id||`egen-${Date.now()}`,name:document.getElementById('cr-name').value.trim(),category,number:null,portion:'2 voksne + 2 børn',active:document.getElementById('cr-active').value.trim()||'20 min',total:document.getElementById('cr-total').value.trim()||document.getElementById('cr-active').value.trim()||'20 min',ingredients:linesFrom('cr-ingredients'),steps:linesFrom('cr-steps'),taste:document.getElementById('cr-taste').value.trim(),child:document.getElementById('cr-child').value.trim(),tip:'',why:linesFrom('cr-why'),image:'',isCustom:true,planGroup:category==='Aftensmad'?document.getElementById('cr-plan-group').value:''};
  if(existing)customRecipes=customRecipes.map(r=>r.id===id?recipe:r);else customRecipes.push(recipe);
  if(currentPlan?.items?.length)currentPlan.items.forEach(d=>PLAN_MEAL_KEYS.forEach(k=>{if(d[k]?.id===recipe.id)d[k]=recipe}));
  rebuildRecipes();saveHouseholdStateLocal();await saveHouseholdStateCloud();if(currentPlan)persistPlan();showRecipe(recipe.id);
}
async function deleteCustomRecipe(id){
  const r=customRecipes.find(x=>x.id===id);if(!r)return;const inPlan=currentPlan?.items?.some(d=>PLAN_MEAL_KEYS.some(k=>d[k]?.id===id));if(inPlan){alert('Retten er med i den aktive madplan. Byt den først ud i madplanen, og slet den derefter.');return}if(!confirm(`Slet “${r.name}”?`))return;
  customRecipes=customRecipes.filter(x=>x.id!==id);delete recipeFeedback[id];let f=favs().filter(x=>x!==id);saveFavs(f);rebuildRecipes();saveHouseholdStateLocal();await saveHouseholdStateCloud();library();
}
function pantry(){
  loadHouseholdState();
  const items=allPantryItems();
  const cats=PANTRY_CATEGORIES.filter(cat=>items.some(x=>(x.category||'Andet')===cat));
  app.innerHTML=`<div class="shell">${siteHeader()}<div class="section-title"><div><span class="eyebrow">Det har vi hjemme</span><h2>Basislager</h2></div><button class="btn secondary" onclick="home()">← Tilbage</button></div>
  <p class="muted">Markér de varer, I normalt har hjemme lige nu. Når de er markeret, holder Kostkompasset dem ude af hovedindkøbslisten og viser dem i stedet som “har hjemme”. Status synkroniseres mellem computer og telefon.</p>
  <div class="pantry-summary"><div><strong>${items.filter(x=>pantryHas(x.id)).length}</strong><span>varer markeret hjemme</span></div><button class="btn secondary" onclick="setAllPantry(false)">Ryd markeringer</button></div>
  <div class="pantry-groups">${cats.map(cat=>`<section class="shop-card pantry-card"><h3>${cat}</h3><div class="basis-list">${items.filter(x=>(x.category||'Andet')===cat).map(x=>`<label class="pantry-item"><input type="checkbox" ${pantryHas(x.id)?'checked':''} onchange="togglePantry('${x.id}',this.checked)"><span>${escapeHtml(x.name)}</span>${String(x.id).startsWith('custom-')?`<button type="button" class="feedback-delete" onclick="event.preventDefault();event.stopPropagation();removeCustomPantry('${x.id}')">Slet</button>`:''}</label>`).join('')}</div></section>`).join('')}</div>
  <section class="shop-card add-pantry"><h3>Tilføj jeres egen basisvare</h3><div class="add-pantry-row"><input id="pantry-new" class="search" placeholder="Fx chiafrø eller kokosmælk"><select id="pantry-category" class="search pantry-category-select" aria-label="Vælg kategori">${PANTRY_CATEGORIES.map(c=>`<option value="${escapeHtml(c)}">${escapeHtml(c)}</option>`).join('')}</select><button class="btn" onclick="addCustomPantry()">Tilføj</button></div><p class="small muted">Vælg hvor varen hører hjemme. Den bliver vist sammen med de øvrige varer i kategorien og bruges også til at sortere indkøbslisten, når navnet matcher en ingrediens.</p></section></div>${nav()}`;
}
function togglePantry(id,value){pantryState.items[id]=value;saveHouseholdStateCloud().catch(console.warn)}
function setAllPantry(value){allPantryItems().forEach(x=>pantryState.items[x.id]=value);saveHouseholdStateCloud().then(pantry).catch(()=>pantry())}
function addCustomPantry(){
  const input=document.getElementById('pantry-new');const name=(input?.value||'').trim();if(!name)return;
  const category=document.getElementById('pantry-category')?.value||inferPantryCategory(name);
  const id='custom-'+Date.now();pantryState.custom.push({id,name,category,keywords:[name.toLowerCase()]});pantryState.items[id]=true;
  saveHouseholdStateCloud().then(pantry).catch(()=>pantry());
}
function removeCustomPantry(id){pantryState.custom=(pantryState.custom||[]).filter(x=>x.id!==id);delete pantryState.items[id];saveHouseholdStateCloud().then(pantry).catch(()=>pantry())}
function splitShoppingByPantry(groups){
  const need={},home={};
  Object.entries(groups).forEach(([cat,vals])=>vals.forEach(v=>{const target=pantryMatches(v.name)?home:need;(target[cat]??=[]).push(v)}));
  return {need,home};
}
function shoppingList(){
  if(!currentPlan){planner();return}
  loadHouseholdState();
  const rawGroups=buildShopping(currentPlan);const split=splitShoppingByPantry(rawGroups);const groups=split.need,atHome=split.home;
  const order=['Frugt & grønt','Fisk & kød','Mejeri & æg','Kolonial','Andet'];
  const neededCount=Object.values(groups).reduce((n,a)=>n+a.length,0);const checkedCount=Object.keys(shoppingChecks).filter(k=>shoppingChecks[k]&&k.startsWith('shop:')).length;
  app.innerHTML=`<div class="shell">${siteHeader()}
    <div class="section-title"><h2>Indkøbsliste</h2><button class="btn secondary" onclick="renderCurrentPlan()">← Madplan</button></div>
    ${shoppingPlanOverview()}
    <div class="shopping-list-toolbar"><div><span class="eyebrow">Klar til butikken</span><h2>Det skal du handle</h2><p class="muted">${neededCount} varelinjer · ${Math.min(checkedCount,neededCount)} afkrydset</p></div><div class="actions"><button class="btn secondary" onclick="pantry()">🏡 Basislager</button><button class="btn secondary" onclick="clearShoppingChecks()">Nulstil flueben</button></div></div>
    <p class="muted">${currentPlan.planType==='flex'?'Samme ingrediens samles på tværs af de tre profiler. Personer markeret som “Spiser ude” tælles ikke med. Indkøbslisten bruger nu et fast råvareregister: samme råvare samles på tværs af opskrifter og vises som en realistisk købsmængde. De 80 Kostkompas-opskrifter skaleres med de kuraterede portionsmængder; egne retter beholder de mængder, I selv har skrevet.':'Samme ingrediens samles så vidt muligt på tværs af retterne. Planlagte restefrokoster tælles ikke dobbelt. Måltider markeret som “Spiser ude” fjernes automatisk.'} Flueben og basislager synkroniseres mellem jeres enheder.</p>
    <div class="shopping-wrap">
      <div class="shop-card">
        ${order.filter(c=>groups[c]?.length).map(c=>`<div class="shop-cat"><h4>${c}</h4>${groups[c].sort((a,b)=>a.name.localeCompare(b.name)).map(v=>{const key=`shop:${c}:${v.name}:${v.unit}`;return `<label class="shop-item"><input type="checkbox" ${shoppingChecks[key]?'checked':''} onchange="saveShoppingCheck('${encodeURIComponent(key)}',this.checked)"><span>${fmtItem(v)}</span></label>`}).join('')}</div>`).join('')||'<div class="empty">Alt på listen er enten afkrydset eller markeret som basislager.</div>'}
      </div>
      <aside class="shop-card"><div class="section-title compact"><h3>Har hjemme</h3><button class="text-link" onclick="pantry()">Redigér</button></div><div class="basis-list">${order.filter(c=>atHome[c]?.length).map(c=>atHome[c].sort((a,b)=>a.name.localeCompare(b.name)).map(v=>`<label class="home-item"><span>✓</span><span>${fmtItem(v)}</span></label>`).join('')).join('')||'<p class="muted small">Ingen ingredienser fra planen er markeret som basislager endnu.</p>'}</div><div class="engine-note" style="margin-top:18px"><b>Tjek før du handler:</b><br>Hvis en basisvare er ved at være tom, fjern markeringen i Basislager – så kommer den tilbage på hovedlisten.</div></aside>
    </div>
  </div>${nav()}`;
}
function saveShoppingCheck(encoded,checkedValue){
  const key=decodeURIComponent(encoded);shoppingChecks[key]=checkedValue;saveHouseholdStateLocal();saveHouseholdStateCloud().catch(console.warn);
}
function clearShoppingChecks(){shoppingChecks={};saveHouseholdStateLocal();saveHouseholdStateCloud().then(shoppingList).catch(()=>shoppingList())}
function knowledge(){app.innerHTML=`<div class="shell">${siteHeader()}<div class="section-title"><h2>Kostkompasset</h2><button class="btn secondary" onclick="home()">← Tilbage</button></div><p class="muted">Den korte hverdagsretning fra familiens Kostsystem.</p><div class="knowledge"><div class="note"><b>🌿 Rigtig mad først</b><br><br>Genkendelige, minimalt forarbejdede råvarer er fundamentet.</div><div class="note"><b>🍽️ Fire byggesten</b><br><br>Jern/protein + energi/stivelse + grønt/frugt + fedt.</div><div class="note"><b>🔄 Variation</b><br><br>Vurder dagen og især ugen frem for hvert enkelt måltid.</div><div class="note"><b>👨‍👩‍👧‍👦 Én grundmad</b><br><br>Børnene spiser familiens mad tilpasset salt, styrke, konsistens og størrelse.</div><div class="note"><b>🐟 Fisk fast i ugen</b><br><br>Variér fed og mager fisk; fed fisk regelmæssigt.</div><div class="note"><b>🥑 Fedtvariation</b><br><br>Fed fisk, olivenolie, avocado, nøddesmør, æg, smør og mejeri.</div><div class="note"><b>🩸 Jern hver dag</b><br><br>Tænk C-vitamin sammen med relevante plantejernskilder.</div><div class="note"><b>👶 Alderssikkerhed</b><br><br>Tilpas hårde/runde fødevarer, hele nødder og andre kvælningsrisici.</div></div></div>${nav()}`}
Promise.all([fetch('recipes.json').then(r=>r.json()),fetch('portions-v3.json').then(r=>r.ok?r.json():{}).catch(()=>({})),fetch('shopping-v4.json').then(r=>r.ok?r.json():{}).catch(()=>({})),fetch('ingredient-registry-v4.json').then(r=>r.ok?r.json():{}).catch(()=>({}))]).then(([d,p,s4,reg4])=>{baseRecipes=d;portionData=p||{};shoppingV4=s4||{};ingredientRegistryV4=reg4||{};loadHouseholdState();rebuildRecipes();startApp()}).catch(()=>loginScreen('Opskrifterne kunne ikke indlæses. Prøv at genindlæse siden.'));
