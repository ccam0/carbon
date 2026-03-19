import type { GenerateProfilesOptions, ProfileInput } from '@shared/types';

// --- US Data ---
const US_FIRST_NAMES = [
  'James','John','Robert','Michael','David','William','Richard','Joseph','Thomas','Charles',
  'Christopher','Daniel','Matthew','Anthony','Mark','Donald','Steven','Paul','Andrew','Joshua',
  'Kenneth','Kevin','Brian','George','Timothy','Ronald','Edward','Jason','Jeffrey','Ryan',
  'Jacob','Gary','Nicholas','Eric','Jonathan','Stephen','Larry','Justin','Scott','Brandon',
  'Benjamin','Samuel','Raymond','Gregory','Frank','Alexander','Patrick','Jack','Dennis','Jerry',
  'Mary','Patricia','Jennifer','Linda','Barbara','Elizabeth','Susan','Jessica','Sarah','Karen',
  'Lisa','Nancy','Betty','Margaret','Sandra','Ashley','Dorothy','Kimberly','Emily','Donna',
  'Michelle','Carol','Amanda','Melissa','Deborah','Stephanie','Rebecca','Sharon','Laura','Cynthia',
  'Kathleen','Amy','Angela','Shirley','Anna','Brenda','Pamela','Emma','Nicole','Helen',
  'Samantha','Katherine','Christine','Debra','Rachel','Carolyn','Janet','Catherine','Maria','Heather',
  'Diane','Ruth','Julie','Olivia','Joyce','Virginia','Victoria','Kelly','Lauren','Christina',
  'Joan','Evelyn','Judith','Megan','Andrea','Cheryl','Hannah','Jacqueline','Martha','Gloria',
  'Teresa','Ann','Sara','Madison','Frances','Kathryn','Janice','Jean','Abigail','Alice',
  'Judy','Sophia','Grace','Denise','Amber','Doris','Marilyn','Danielle','Beverly','Isabella',
  'Theresa','Diana','Natalie','Brittany','Charlotte','Marie','Kayla','Alexis','Lori','Alyssa',
  'Nathan','Henry','Peter','Adam','Zachary','Tyler','Aaron','Dylan','Sean','Ethan',
  'Noah','Logan','Christian','Austin','Gabriel','Connor','Cameron','Adrian','Caleb','Luke',
  'Evan','Owen','Isaac','Mason','Liam','Hunter','Cole','Ian','Diego','Marcus',
  'Maxwell','Eli','Jordan','Landon','Blake','Carter','Jayden','Tristan','Parker','Gavin',
  'Chase','Cooper','Dominic','Grant','Nolan','Xavier','Bryce','Colton','Carson','Jaxon',
];

const US_LAST_NAMES = [
  'Smith','Johnson','Williams','Brown','Jones','Garcia','Miller','Davis','Rodriguez','Martinez',
  'Hernandez','Lopez','Gonzalez','Wilson','Anderson','Thomas','Taylor','Moore','Jackson','Martin',
  'Lee','Perez','Thompson','White','Harris','Sanchez','Clark','Ramirez','Lewis','Robinson',
  'Walker','Young','Allen','King','Wright','Scott','Torres','Nguyen','Hill','Flores',
  'Green','Adams','Nelson','Baker','Hall','Rivera','Campbell','Mitchell','Carter','Roberts',
  'Gomez','Phillips','Evans','Turner','Diaz','Parker','Cruz','Edwards','Collins','Reyes',
  'Stewart','Morris','Morales','Murphy','Cook','Rogers','Gutierrez','Ortiz','Morgan','Cooper',
  'Peterson','Bailey','Reed','Kelly','Howard','Ramos','Kim','Cox','Ward','Richardson',
  'Watson','Brooks','Chavez','Wood','James','Bennett','Gray','Mendoza','Ruiz','Hughes',
  'Price','Alvarez','Castillo','Sanders','Patel','Myers','Long','Ross','Foster','Jimenez',
  'Powell','Jenkins','Perry','Russell','Sullivan','Bell','Coleman','Butler','Henderson','Barnes',
  'Gonzales','Fisher','Vasquez','Simmons','Griffin','McDaniel','Arnold','Fox','Chapman','Hunt',
  'Franklin','Shaw','Duncan','Lawrence','Bishop','Garrett','Stone','Webb','Ford','Hamilton',
  'Burns','Wallace','Hart','Gordon','West','Cole','Hayes','Burke','Gibson','Ellis',
  'Freeman','Spencer','Stephens','Carpenter','Porter','Berry','Hudson','Knight','Riley','Dunn',
  'Crawford','Boyd','Mason','Kennedy','Warren','Dixon','Rowe','Hunter','Palmer','Wagner',
  'Gregory','Owens','Ray','Lane','Andrews','Hawkins','Black','Grant','Harrison','Hicks',
  'Snyder','Curtis','Lynch','Kelley','Graham','Jordan','Soto','Walsh','Vargas','Weaver',
];

const US_CITIES: Array<{ city: string; state: string; zip: string }> = [
  { city: 'New York', state: 'NY', zip: '10001' },
  { city: 'Los Angeles', state: 'CA', zip: '90001' },
  { city: 'Chicago', state: 'IL', zip: '60601' },
  { city: 'Houston', state: 'TX', zip: '77001' },
  { city: 'Phoenix', state: 'AZ', zip: '85001' },
  { city: 'Philadelphia', state: 'PA', zip: '19101' },
  { city: 'San Antonio', state: 'TX', zip: '78201' },
  { city: 'San Diego', state: 'CA', zip: '92101' },
  { city: 'Dallas', state: 'TX', zip: '75201' },
  { city: 'San Jose', state: 'CA', zip: '95101' },
  { city: 'Austin', state: 'TX', zip: '73301' },
  { city: 'Jacksonville', state: 'FL', zip: '32099' },
  { city: 'Fort Worth', state: 'TX', zip: '76101' },
  { city: 'Columbus', state: 'OH', zip: '43085' },
  { city: 'Charlotte', state: 'NC', zip: '28201' },
  { city: 'Indianapolis', state: 'IN', zip: '46201' },
  { city: 'San Francisco', state: 'CA', zip: '94102' },
  { city: 'Seattle', state: 'WA', zip: '98101' },
  { city: 'Denver', state: 'CO', zip: '80201' },
  { city: 'Nashville', state: 'TN', zip: '37201' },
  { city: 'Oklahoma City', state: 'OK', zip: '73101' },
  { city: 'El Paso', state: 'TX', zip: '79901' },
  { city: 'Washington', state: 'DC', zip: '20001' },
  { city: 'Boston', state: 'MA', zip: '02101' },
  { city: 'Las Vegas', state: 'NV', zip: '89101' },
  { city: 'Portland', state: 'OR', zip: '97201' },
  { city: 'Memphis', state: 'TN', zip: '38101' },
  { city: 'Louisville', state: 'KY', zip: '40201' },
  { city: 'Baltimore', state: 'MD', zip: '21201' },
  { city: 'Milwaukee', state: 'WI', zip: '53201' },
  { city: 'Albuquerque', state: 'NM', zip: '87101' },
  { city: 'Tucson', state: 'AZ', zip: '85701' },
  { city: 'Fresno', state: 'CA', zip: '93650' },
  { city: 'Sacramento', state: 'CA', zip: '94203' },
  { city: 'Mesa', state: 'AZ', zip: '85201' },
  { city: 'Kansas City', state: 'MO', zip: '64101' },
  { city: 'Atlanta', state: 'GA', zip: '30301' },
  { city: 'Omaha', state: 'NE', zip: '68101' },
  { city: 'Colorado Springs', state: 'CO', zip: '80901' },
  { city: 'Raleigh', state: 'NC', zip: '27601' },
  { city: 'Long Beach', state: 'CA', zip: '90801' },
  { city: 'Virginia Beach', state: 'VA', zip: '23450' },
  { city: 'Miami', state: 'FL', zip: '33101' },
  { city: 'Oakland', state: 'CA', zip: '94601' },
  { city: 'Minneapolis', state: 'MN', zip: '55401' },
  { city: 'Tampa', state: 'FL', zip: '33601' },
  { city: 'Tulsa', state: 'OK', zip: '74101' },
  { city: 'Arlington', state: 'TX', zip: '76001' },
  { city: 'New Orleans', state: 'LA', zip: '70112' },
  { city: 'Cleveland', state: 'OH', zip: '44101' },
  { city: 'Honolulu', state: 'HI', zip: '96801' },
  { city: 'Anaheim', state: 'CA', zip: '92801' },
  { city: 'Lexington', state: 'KY', zip: '40502' },
  { city: 'Stockton', state: 'CA', zip: '95201' },
  { city: 'Corpus Christi', state: 'TX', zip: '78401' },
  { city: 'Henderson', state: 'NV', zip: '89009' },
  { city: 'Riverside', state: 'CA', zip: '92501' },
  { city: 'Newark', state: 'NJ', zip: '07101' },
  { city: 'Saint Paul', state: 'MN', zip: '55101' },
  { city: 'Santa Ana', state: 'CA', zip: '92701' },
  { city: 'Cincinnati', state: 'OH', zip: '45201' },
  { city: 'Irvine', state: 'CA', zip: '92602' },
  { city: 'Orlando', state: 'FL', zip: '32801' },
  { city: 'Pittsburgh', state: 'PA', zip: '15201' },
  { city: 'St. Louis', state: 'MO', zip: '63101' },
  { city: 'Greensboro', state: 'NC', zip: '27401' },
  { city: 'Jersey City', state: 'NJ', zip: '07301' },
  { city: 'Anchorage', state: 'AK', zip: '99501' },
  { city: 'Lincoln', state: 'NE', zip: '68501' },
  { city: 'Plano', state: 'TX', zip: '75023' },
  { city: 'Durham', state: 'NC', zip: '27701' },
  { city: 'Buffalo', state: 'NY', zip: '14201' },
  { city: 'Chandler', state: 'AZ', zip: '85224' },
  { city: 'Chula Vista', state: 'CA', zip: '91910' },
  { city: 'Toledo', state: 'OH', zip: '43601' },
  { city: 'Madison', state: 'WI', zip: '53701' },
  { city: 'Gilbert', state: 'AZ', zip: '85233' },
  { city: 'Reno', state: 'NV', zip: '89501' },
  { city: 'Fort Wayne', state: 'IN', zip: '46801' },
  { city: 'North Las Vegas', state: 'NV', zip: '89030' },
  { city: 'St. Petersburg', state: 'FL', zip: '33701' },
  { city: 'Laredo', state: 'TX', zip: '78040' },
  { city: 'Irving', state: 'TX', zip: '75014' },
  { city: 'Chesapeake', state: 'VA', zip: '23320' },
  { city: 'Lubbock', state: 'TX', zip: '79401' },
  { city: 'Scottsdale', state: 'AZ', zip: '85250' },
  { city: 'Glendale', state: 'AZ', zip: '85301' },
  { city: 'Norfolk', state: 'VA', zip: '23501' },
  { city: 'Winston-Salem', state: 'NC', zip: '27101' },
  { city: 'Garland', state: 'TX', zip: '75040' },
  { city: 'Boise', state: 'ID', zip: '83701' },
  { city: 'Richmond', state: 'VA', zip: '23219' },
  { city: 'Spokane', state: 'WA', zip: '99201' },
  { city: 'Des Moines', state: 'IA', zip: '50301' },
  { city: 'Montgomery', state: 'AL', zip: '36101' },
  { city: 'Modesto', state: 'CA', zip: '95350' },
  { city: 'Fayetteville', state: 'NC', zip: '28301' },
  { city: 'Tacoma', state: 'WA', zip: '98401' },
  { city: 'Shreveport', state: 'LA', zip: '71101' },
  { city: 'Fontana', state: 'CA', zip: '92335' },
];

const US_AREA_CODES = [
  '201','202','203','205','206','207','208','209','210','212','213','214','215',
  '216','217','218','219','224','225','228','229','231','234','239','240','248',
  '251','252','253','254','256','260','262','267','269','270','276','281','301',
  '302','303','304','305','307','308','309','310','312','313','314','315','316',
  '317','318','319','320','321','323','325','330','331','334','336','337','339',
  '347','351','352','360','361','386','401','402','404','405','406','407','408',
  '409','410','412','413','414','415','417','419','423','424','425','430','432',
  '434','435','440','442','443','469','470','475','478','479','480','484','501',
  '502','503','504','505','507','508','509','510','512','513','515','516','517',
];

const STREET_NAMES = [
  'Main','Oak','Maple','Cedar','Pine','Elm','Washington','Park','Lake','Hill',
  'Walnut','Sunset','Ridge','Meadow','Forest','River','Spring','Valley','Church','Highland',
  'Madison','Franklin','Jackson','Lincoln','Jefferson','Adams','Monroe','Harrison','Grant','Sherman',
  'Willow','Birch','Cherry','Ash','Poplar','Hickory','Sycamore','Magnolia','Dogwood','Cypress',
  'Broadway','Center','Market','Front','Water','Mill','Bridge','School','Court','Liberty',
];

const STREET_SUFFIXES = ['St', 'Ave', 'Blvd', 'Dr', 'Ln', 'Ct', 'Way', 'Pl', 'Rd', 'Cir', 'Ter'];

// --- UK Data ---
const UK_FIRST_NAMES = [
  'Oliver','George','Harry','Jack','Jacob','Noah','Charlie','Muhammad','Thomas','Oscar',
  'William','James','Leo','Alfie','Henry','Archie','Joshua','Freddie','Ethan','Isaac',
  'Amelia','Olivia','Emily','Isla','Ava','Jessica','Ella','Isabella','Mia','Poppy',
  'Sophie','Sophia','Lily','Grace','Evie','Charlotte','Daisy','Freya','Alice','Florence',
  'Alexander','Edward','Samuel','Joseph','Daniel','Max','Lucas','Arthur','Mohammed','Teddy',
  'Eleanor','Ruby','Rosie','Sienna','Eva','Phoebe','Scarlett','Chloe','Isabelle','Ellie',
];

const UK_LAST_NAMES = [
  'Smith','Jones','Williams','Taylor','Brown','Davies','Evans','Wilson','Thomas','Roberts',
  'Johnson','Lewis','Walker','Robinson','Wood','Thompson','White','Watson','Jackson','Wright',
  'Green','Harris','Cooper','King','Lee','Martin','Clarke','James','Morgan','Hughes',
  'Edwards','Hill','Moore','Clark','Harrison','Scott','Young','Morris','Hall','Ward',
  'Turner','Carter','Phillips','Mitchell','Patel','Adams','Campbell','Anderson','Allen','Cook',
];

const UK_CITIES: Array<{ city: string; county: string; postcode: string }> = [
  { city: 'London', county: 'Greater London', postcode: 'SW1A 1AA' },
  { city: 'Birmingham', county: 'West Midlands', postcode: 'B1 1BB' },
  { city: 'Manchester', county: 'Greater Manchester', postcode: 'M1 1AE' },
  { city: 'Leeds', county: 'West Yorkshire', postcode: 'LS1 1BA' },
  { city: 'Liverpool', county: 'Merseyside', postcode: 'L1 1JD' },
  { city: 'Bristol', county: 'Bristol', postcode: 'BS1 1AA' },
  { city: 'Sheffield', county: 'South Yorkshire', postcode: 'S1 1AA' },
  { city: 'Newcastle', county: 'Tyne and Wear', postcode: 'NE1 1AA' },
  { city: 'Nottingham', county: 'Nottinghamshire', postcode: 'NG1 1AA' },
  { city: 'Leicester', county: 'Leicestershire', postcode: 'LE1 1AA' },
  { city: 'Coventry', county: 'West Midlands', postcode: 'CV1 1AA' },
  { city: 'Bradford', county: 'West Yorkshire', postcode: 'BD1 1AA' },
  { city: 'Cardiff', county: 'South Glamorgan', postcode: 'CF10 1AA' },
  { city: 'Edinburgh', county: 'City of Edinburgh', postcode: 'EH1 1AA' },
  { city: 'Glasgow', county: 'Glasgow', postcode: 'G1 1AA' },
  { city: 'Southampton', county: 'Hampshire', postcode: 'SO14 0AA' },
  { city: 'Portsmouth', county: 'Hampshire', postcode: 'PO1 1AA' },
  { city: 'Plymouth', county: 'Devon', postcode: 'PL1 1AA' },
  { city: 'Reading', county: 'Berkshire', postcode: 'RG1 1AA' },
  { city: 'Derby', county: 'Derbyshire', postcode: 'DE1 1AA' },
  { city: 'Wolverhampton', county: 'West Midlands', postcode: 'WV1 1AA' },
  { city: 'Swansea', county: 'West Glamorgan', postcode: 'SA1 1AA' },
  { city: 'Milton Keynes', county: 'Buckinghamshire', postcode: 'MK9 1AA' },
  { city: 'Aberdeen', county: 'Aberdeenshire', postcode: 'AB10 1AA' },
  { city: 'Norwich', county: 'Norfolk', postcode: 'NR1 1AA' },
  { city: 'Oxford', county: 'Oxfordshire', postcode: 'OX1 1AA' },
  { city: 'Cambridge', county: 'Cambridgeshire', postcode: 'CB1 1AA' },
  { city: 'York', county: 'North Yorkshire', postcode: 'YO1 1AA' },
  { city: 'Bath', county: 'Somerset', postcode: 'BA1 1AA' },
  { city: 'Brighton', county: 'East Sussex', postcode: 'BN1 1AA' },
];

// --- CA Data ---
const CA_CITIES: Array<{ city: string; province: string; postal: string }> = [
  { city: 'Toronto', province: 'ON', postal: 'M5V 3L9' },
  { city: 'Montreal', province: 'QC', postal: 'H2X 1Y4' },
  { city: 'Vancouver', province: 'BC', postal: 'V6B 3K9' },
  { city: 'Calgary', province: 'AB', postal: 'T2P 1J9' },
  { city: 'Edmonton', province: 'AB', postal: 'T5J 0N3' },
  { city: 'Ottawa', province: 'ON', postal: 'K1P 5M9' },
  { city: 'Winnipeg', province: 'MB', postal: 'R3C 4A5' },
  { city: 'Quebec City', province: 'QC', postal: 'G1R 4P5' },
  { city: 'Hamilton', province: 'ON', postal: 'L8P 4Y5' },
  { city: 'Kitchener', province: 'ON', postal: 'N2G 4W1' },
  { city: 'London', province: 'ON', postal: 'N6A 5B9' },
  { city: 'Victoria', province: 'BC', postal: 'V8W 1P6' },
  { city: 'Halifax', province: 'NS', postal: 'B3J 3N5' },
  { city: 'Saskatoon', province: 'SK', postal: 'S7K 5Z2' },
  { city: 'Regina', province: 'SK', postal: 'S4P 3Y2' },
  { city: 'Kelowna', province: 'BC', postal: 'V1Y 6H2' },
  { city: 'Barrie', province: 'ON', postal: 'L4M 3B1' },
  { city: 'Sherbrooke', province: 'QC', postal: 'J1H 1R4' },
  { city: 'Guelph', province: 'ON', postal: 'N1H 6J6' },
  { city: 'Kingston', province: 'ON', postal: 'K7L 2V7' },
];

// --- AU Data ---
const AU_CITIES: Array<{ city: string; state: string; postcode: string }> = [
  { city: 'Sydney', state: 'NSW', postcode: '2000' },
  { city: 'Melbourne', state: 'VIC', postcode: '3000' },
  { city: 'Brisbane', state: 'QLD', postcode: '4000' },
  { city: 'Perth', state: 'WA', postcode: '6000' },
  { city: 'Adelaide', state: 'SA', postcode: '5000' },
  { city: 'Gold Coast', state: 'QLD', postcode: '4217' },
  { city: 'Canberra', state: 'ACT', postcode: '2600' },
  { city: 'Newcastle', state: 'NSW', postcode: '2300' },
  { city: 'Wollongong', state: 'NSW', postcode: '2500' },
  { city: 'Hobart', state: 'TAS', postcode: '7000' },
  { city: 'Geelong', state: 'VIC', postcode: '3220' },
  { city: 'Townsville', state: 'QLD', postcode: '4810' },
  { city: 'Cairns', state: 'QLD', postcode: '4870' },
  { city: 'Darwin', state: 'NT', postcode: '0800' },
  { city: 'Toowoomba', state: 'QLD', postcode: '4350' },
  { city: 'Ballarat', state: 'VIC', postcode: '3350' },
  { city: 'Bendigo', state: 'VIC', postcode: '3550' },
  { city: 'Launceston', state: 'TAS', postcode: '7250' },
  { city: 'Mackay', state: 'QLD', postcode: '4740' },
  { city: 'Rockhampton', state: 'QLD', postcode: '4700' },
];

// --- Helpers ---

function pick<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

function randomDigits(len: number): string {
  let result = '';
  for (let i = 0; i < len; i++) {
    result += Math.floor(Math.random() * 10).toString();
  }
  return result;
}

function generateEmail(
  firstName: string,
  lastName: string,
  pattern: GenerateProfilesOptions['emailPattern'],
  domain: string
): string {
  const f = firstName.toLowerCase();
  const l = lastName.toLowerCase();
  const suffix = randomDigits(3);

  switch (pattern) {
    case 'first.last':
      return `${f}.${l}${suffix}@${domain}`;
    case 'firstlast':
      return `${f}${l}${suffix}@${domain}`;
    case 'flast':
      return `${f[0]}${l}${suffix}@${domain}`;
    case 'firstl':
      return `${f}${l[0]}${suffix}@${domain}`;
    case 'random':
      return `${f[0]}${l[0]}${randomDigits(8)}@${domain}`;
    default:
      return `${f}.${l}${suffix}@${domain}`;
  }
}

function generateUSPhone(): string {
  const area = pick(US_AREA_CODES);
  return `+1${area}${randomDigits(7)}`;
}

function generateUKPhone(): string {
  return `+447${randomDigits(9)}`;
}

function generateCAPhone(): string {
  const area = pick(['416', '647', '437', '905', '289', '365', '604', '778', '236', '250', '403', '587', '825', '780']);
  return `+1${area}${randomDigits(7)}`;
}

function generateAUPhone(): string {
  return `+614${randomDigits(8)}`;
}

function generateStreetAddress(): string {
  const num = Math.floor(Math.random() * 9999) + 1;
  return `${num} ${pick(STREET_NAMES)} ${pick(STREET_SUFFIXES)}`;
}

// --- Main Generator ---

export function generateProfiles(options: GenerateProfilesOptions): ProfileInput[] {
  const profiles: ProfileInput[] = [];

  const firstNames = options.region === 'UK' ? UK_FIRST_NAMES : US_FIRST_NAMES;
  const lastNames = options.region === 'UK' ? UK_LAST_NAMES : US_LAST_NAMES;

  for (let i = 0; i < options.count; i++) {
    const firstName = options.generateFields.firstName ? pick(firstNames) : 'John';
    const lastName = options.generateFields.lastName ? pick(lastNames) : 'Doe';

    let city: string, state: string, zip: string, country: string;
    let phone: string | null = null;

    switch (options.region) {
      case 'UK': {
        const loc = pick(UK_CITIES);
        city = loc.city;
        state = loc.county;
        zip = loc.postcode;
        country = 'GB';
        if (options.generateFields.phone) phone = generateUKPhone();
        break;
      }
      case 'CA': {
        const loc = pick(CA_CITIES);
        city = loc.city;
        state = loc.province;
        zip = loc.postal;
        country = 'CA';
        if (options.generateFields.phone) phone = generateCAPhone();
        break;
      }
      case 'AU': {
        const loc = pick(AU_CITIES);
        city = loc.city;
        state = loc.state;
        zip = loc.postcode;
        country = 'AU';
        if (options.generateFields.phone) phone = generateAUPhone();
        break;
      }
      default: {
        const loc = pick(US_CITIES);
        city = loc.city;
        state = loc.state;
        zip = loc.zip;
        country = 'US';
        if (options.generateFields.phone) phone = generateUSPhone();
        break;
      }
    }

    const profile: ProfileInput = {
      groupId: options.groupId ?? null,
      billingFirstName: firstName,
      billingLastName: lastName,
      billingEmail: options.generateFields.email
        ? generateEmail(firstName, lastName, options.emailPattern, options.emailDomain)
        : `${firstName.toLowerCase()}.${lastName.toLowerCase()}@example.com`,
      billingPhone: phone,
      billingAddress1: options.generateFields.address ? generateStreetAddress() : '123 Main St',
      billingAddress2: null,
      billingCity: options.generateFields.address ? city : 'New York',
      billingState: options.generateFields.address ? state : 'NY',
      billingZip: options.generateFields.address ? zip : '10001',
      billingCountry: country,
      shippingSameAsBilling: true,
      // Placeholder card data — user must fill in real card info
      cardNumber: '4111111111111111',
      cardExpMonth: '12',
      cardExpYear: String(new Date().getFullYear() + 2),
      cardCvv: '123',
      cardholderName: `${firstName} ${lastName}`,
    };

    profiles.push(profile);
  }

  return profiles;
}
