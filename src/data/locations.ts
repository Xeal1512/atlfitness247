export interface LocationData {
  slug: string;
  name: string;
  desc: string;
  address: string;
  num: string;
  mapUrl: string;
}

const generateMapUrl = (address: string) => {
  return `https://maps.google.com/maps?q=${encodeURIComponent(address)}&t=&z=15&ie=UTF8&iwloc=&output=embed`;
};

export const locations: LocationData[] = [
  { slug: "alpharetta", name: "Alpharetta", desc: "24hr Gym / Group / PT", address: "970 North Point Dr, Alpharetta, GA 30022", num: "01", mapUrl: generateMapUrl("970 North Point Dr, Alpharetta, GA 30022") },
  { slug: "buford", name: "Buford", desc: "24hr Gym / Group / PT", address: "4450 Nelson Brogdon Blvd, Buford, GA 30518", num: "02", mapUrl: generateMapUrl("4450 Nelson Brogdon Blvd, Buford, GA 30518") },
  { slug: "cornelia", name: "Cornelia", desc: "24hr Gym / Sauna / Group / PT", address: "474 N Main St Ste C, Cornelia, GA 30531", num: "03", mapUrl: generateMapUrl("474 N Main St Ste C, Cornelia, GA 30531") },
  { slug: "douglasville", name: "Douglasville", desc: "24hr Gym / Group / PT", address: "9559 GA-5 #401, Douglasville, GA 30135", num: "04", mapUrl: generateMapUrl("9559 GA-5 #401, Douglasville, GA 30135") },
  { slug: "east-cobb", name: "East Cobb", desc: "24hr Gym / Sauna / Group / PT", address: "2745 Sandy Plains Rd, Marietta, GA", num: "05", mapUrl: generateMapUrl("2745 Sandy Plains Rd, Marietta, GA") },
  { slug: "holly-springs", name: "Holly Springs", desc: "24hr Gym / Sauna / Group / PT", address: "6232 Old Hwy 5, Woodstock, GA 30188", num: "06", mapUrl: generateMapUrl("6232 Old Hwy 5, Woodstock, GA 30188") },
  { slug: "kennesaw", name: "Kennesaw", desc: "24hr Gym / Sauna / Group / PT", address: "3895 Cherokee St NW #100, Kennesaw, GA 30144", num: "07", mapUrl: generateMapUrl("3895 Cherokee St NW #100, Kennesaw, GA 30144") },
  { slug: "lawrenceville", name: "Lawrenceville", desc: "24hr Gym / Group / PT", address: "3370 Sugarloaf Pkwy, Lawrenceville, GA 30044", num: "08", mapUrl: generateMapUrl("3370 Sugarloaf Pkwy, Lawrenceville, GA 30044") },
  { slug: "lilburn-beaver-ruin", name: "Lilburn (Beaver Ruin)", desc: "24hr Gym / Sauna / Group / PT", address: "4230 Lawrenceville Hwy, Lilburn, GA 30047", num: "09", mapUrl: generateMapUrl("4230 Lawrenceville Hwy, Lilburn, GA 30047") },
  { slug: "lilburn-five-forks", name: "Lilburn (Five Forks)", desc: "24hr Gym / Group / PT", address: "4045 Five Forks Trickum Rd SW, Lilburn, GA 30047", num: "10", mapUrl: generateMapUrl("4045 Five Forks Trickum Rd SW, Lilburn, GA 30047") },
  { slug: "norcross", name: "Norcross", desc: "24hr Gym / Group / PT", address: "5770 Peachtree Industrial Blvd, Norcross, GA 30071", num: "11", mapUrl: generateMapUrl("5770 Peachtree Industrial Blvd, Norcross, GA 30071") },
  { slug: "oakwood", name: "Oakwood", desc: "24hr Gym / Sauna / Group / PT", address: "4332 Mundy Mill Rd, Oakwood, GA 30566", num: "12", mapUrl: generateMapUrl("4332 Mundy Mill Rd, Oakwood, GA 30566") },
  { slug: "singleton", name: "Singleton", desc: "24hr Gym / Sauna / Group / PT", address: "6000 Singleton Rd, Norcross, GA 30093", num: "13", mapUrl: generateMapUrl("6000 Singleton Rd, Norcross, GA 30093") },
  { slug: "woodstock", name: "Woodstock", desc: "24hr Gym / Group / PT", address: "9820 Highway 92, Woodstock, GA 30188", num: "14", mapUrl: generateMapUrl("9820 Highway 92, Woodstock, GA 30188") },
];