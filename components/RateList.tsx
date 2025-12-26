
import React from 'react';
import { Info, Calculator, MapPin, Clock, ShieldCheck, Fuel } from 'lucide-react';

const RateList: React.FC = () => {
  const rateData = [
    {
      title: "1. Airport and Night stop Route",
      headers: ["Description of Trips", "K.M", "Car", "Van", "HiAce/Jeep", "Coaster", "Bus"],
      rows: [
        ["Arrival/Departure (Only 2 hours)", "", "2000", "2500", "3000", "4000", "5000"],
        ["Mountain Flight/Culture Programme/Dinner (Only 4 hours)", "", "2400", "3600", "4200", "6000", "6600"],
        ["Night Stay / Per Night", "", "3000", "4500", "5250", "7500", "8250"],
        ["Disposal Charge Per hours (Minimun 4 hours)", "", "660", "990", "1155", "1650", "1815"]
      ]
    },
    {
      title: "2. Kathmandu Half Day Sightseeing (Only 4 hours, 40 KM)",
      headers: ["Description of Trips", "K.M", "Car", "Van", "HiAce/Jeep", "Coaster", "Bus"],
      rows: [
        ["Half Day Pashupati/Patan only", "", "2400", "3600", "4200", "6000", "6600"],
        ["Half Day Pashupati/Bouddha only", "", "2400", "3600", "4200", "6000", "6600"],
        ["Half Day Pashupati/Bouddha/Swayambhu only", "", "2400", "3600", "4200", "6000", "6600"],
        ["Half Day Kathmandu City/Swayambhu only", "", "2400", "3600", "4200", "6000", "6600"],
        ["Half Day Patan/Kathmandu City only", "", "2400", "3600", "4200", "6000", "6600"]
      ]
    },
    {
      title: "3. Kathmandu Full Day Sight Seeing ( Only 8 hours)",
      headers: ["Description of Trips", "K.M", "Car", "Van", "HiAce/Jeep", "Coaster", "Bus"],
      rows: [
        ["Full Day Pashupati/Bouddha/Patan/Kathmandu City", "", "4800", "7200", "8400", "12000", "13200"],
        ["Full Day Pashupati/Bouddha/Bhaktapur", "", "4800", "7200", "8400", "12000", "13200"],
        ["Full Day Pashupati/Bouddha/Kathmandu City/Swayambhu", "", "4800", "7200", "8400", "12000", "13200"]
      ]
    },
    {
      title: "4. Dakshinkali, Kirtipur Route (Only 4 hours, 40 KM)",
      headers: ["Description of Trips", "K.M", "Car", "Van", "HiAce/Jeep", "Coaster", "Bus"],
      rows: [
        ["Half Day Kirtipur/Chovar only", "", "2820", "4230", "4935", "7050", "7755"],
        ["Full Day Dakshinkali/Kirtipur/Chovar 8 Hours only", "", "5400", "8100", "9450", "13500", "14850"],
        ["Half Day Dakshinkali only", "", "3600", "5400", "6300", "9000", "9900"],
        ["Half Day Hattiban only", "", "4000", "4230", "4935", "7050", "7755"]
      ]
    },
    {
      title: "5. Godawari Route",
      headers: ["Description of Trips", "K.M", "Car", "Van", "HiAce/Jeep", "Coaster", "Bus"],
      rows: [
        ["Half-Day Godawari (Only 4 hours)", "", "3000", "4230", "4935", "7050", "7755"],
        ["Lakuri Bhanjyang", "", "4800", "7200", "8400", "12000", "13200"],
        ["Phulchowki only", "", "6600", "9900", "11550", "16500", "18150"]
      ]
    },
    {
      title: "6. Gokarna/Sankhu/Sundarijal Route",
      headers: ["Description of Trips", "K.M", "Car", "Van", "HiAce/Jeep", "Coaster", "Bus"],
      rows: [
        ["Half Day Gokarna (Only 4 hours)", "", "2400", "3600", "4200", "6000", "6600"],
        ["Half-Day Sankhu (Only 4 hours)", "", "3000", "4230", "4935", "7050", "7755"],
        ["Half-Day Sundarijal (Only 4 hours)", "", "3000", "4230", "4935", "7050", "7755"],
        ["Half-Day Kapan (Only 4 hours)", "", "2400", "3600", "4200", "6000", "6600"]
      ]
    },
    {
      title: "7. Budhanilkantha Route",
      headers: ["Description of Trips", "K.M", "Car", "Van", "HiAce/Jeep", "Coaster", "Bus"],
      rows: [
        ["Half Day Budhanilkantha (Only 4 hours)", "", "2400", "3600", "4200", "6000", "6600"],
        ["Half Day Budhanilkantha/Shivapuri Gate (Only 8 hours)", "", "4800", "7200", "8400", "12000", "13200"]
      ]
    },
    {
      title: "8. Bajra Barahi/Chapagaun/Bungamati Route",
      headers: ["Description of Trips", "K.M", "Car", "Van", "HiAce/Jeep", "Coaster", "Bus"],
      rows: [
        ["Half Day Bajra Barahi/Chapagaun (Only 5 hours)", "", "3000", "4230", "4935", "7050", "7755"],
        ["Half Day Bungamati/Khokana (Only 4 hours)", "", "3000", "4230", "4935", "7050", "7755"]
      ]
    },
    {
      title: "9. Bhaktapur/Changunarayan/Nagarkot Route",
      headers: ["Description of Trips", "K.M", "Car", "Van", "HiAce/Jeep", "Coaster", "Bus"],
      rows: [
        ["Half Day Bhaktapur", "", "2500", "3600", "4200", "6000", "6600"],
        ["Half Day Changunarayan", "", "3000", "4230", "4935", "7050", "7755"],
        ["Nagarkot", "", "4800", "7200", "8400", "12000", "13200"],
        ["Bhaktapur/Changunarayan", "", "4800", "7200", "8400", "12000", "13200"],
        ["Bhaktapur/Nagarkot", "", "5400", "8100", "9450", "13500", "14850"],
        ["Bhaktapur/Changunarayan/Nagarkot", "", "6000", "9000", "10500", "15000", "16500"]
      ]
    },
    {
      title: "10. Sanga/Dhulikhel/Panauti Route",
      headers: ["Description of Trips", "K.M", "Car", "Van", "HiAce/Jeep", "Coaster", "Bus"],
      rows: [
        ["Half Day Sanga", "", "3000", "4230", "4935", "7050", "7755"],
        ["Half Day Dhulikhel", "", "3600", "5400", "6300", "9000", "9900"],
        ["Dhulikhel/Khawa (6 hours)", "", "3900", "5850", "6825", "9750", "10725"],
        ["Dhulikhel/Bhaktapur (6 hours)", "", "4200", "6300", "7350", "10500", "11550"],
        ["Panauti (8 hours)", "", "4800", "7200", "8400", "12000", "13200"],
        ["Dhulikhel/Panauti (8 hours)", "", "4800", "7200", "8400", "12000", "13200"]
      ]
    },
    {
      title: "11. Balaju,Nagarjuna/Kakani/Trishuli/Dhunche/Syabrubesi Route",
      headers: ["Description of Trips", "K.M", "Car", "Van", "HiAce/Jeep", "Coaster", "Bus"],
      rows: [
        ["Nagarjuna", "", "4800", "7200", "8400", "12000", "13200"],
        ["Kathmandu to Kakani", "", "4800", "7200", "8400", "12000", "13200"],
        ["Kathmandu to Trishuli", "150", "6300", "9450", "11025", "15750", "17325"],
        ["Kathmandu to Dhunchhe", "250", "10500", "15750", "18375", "26250", "28875"],
        ["Kathmandu to Syabrubesi", "280", "11760", "17640", "20580", "29400", "32340"]
      ]
    },
    {
      title: "12. Kathmandu to Namobuddha/Barhabishe/Tatopani/Chautara Route",
      headers: ["Description of Trips", "K.M", "Car", "Van", "HiAce/Jeep", "Coaster", "Bus"],
      rows: [
        ["Kathmandu to Namobuddha", "114", "5985", "8978", "10474", "14963", "16459"],
        ["Kathmandu to Palanchowk Bhagwati", "130", "6825", "10238", "11944", "17063", "18769"],
        ["Kathmandu to Dolalghat", "125", "6563", "9844", "11484", "16406", "18047"],
        ["Kathmandu to Melamchi", "160", "8400", "12600", "14700", "21000", "23100"],
        ["Kathmandu to Barhabishe", "185", "9713", "14569", "16997", "24281", "26709"],
        ["Kathmandu to Tatopani Border", "200", "8400", "12600", "14700", "21000", "23100"],
        ["Kathmandu to Chautara", "190", "7980", "11970", "13965", "19950", "21945"]
      ]
    },
    {
      title: "13. Kathmandu to Kodari/Jiri Route",
      headers: ["Description of Trips", "K.M", "Car", "Van", "HiAce/Jeep", "Coaster", "Bus"],
      rows: [
        ["Kathmandu to Kodari Drop", "228", "11970", "17955", "20948", "29925", "32918"],
        ["Kathmandu to Charikot/Bhimeshwar Drop", "278", "14595", "21893", "25541", "36488", "40136"],
        ["Kathmandu to Jiri Drop", "378", "19845", "29768", "34729", "49613", "54574"]
      ]
    },
    {
      title: "14. Kathmandu to Daman/Simbhanjyang/Hetauda Route",
      headers: ["Description of Trips", "K.M", "Car", "Van", "HiAce/Jeep", "Coaster", "Bus"],
      rows: [
        ["Kathmandu to Daman/Simbhanjyang Drop", "180", "9450", "14175", "16538", "23625", "25988"],
        ["Kathmandu to Hetauda Drop", "468", "19656", "29484", "34398", "49140", "54054"],
        ["Chitwan to Daman", "", "4800", "7200", "8400", "12000", "13200"]
      ]
    },
    {
      title: "15. Kathmandu to Charaudi/Mugling/Machan Route",
      headers: ["Description of Trips", "K.M", "Car", "Van", "HiAce/Jeep", "Coaster", "Bus"],
      rows: [
        ["Kathmandu to Charaudi Drop", "182", "7644", "11466", "13377", "19110", "21021"],
        ["Kathmandu to Fishling Drop", "200", "8400", "12600", "14700", "21000", "23100"],
        ["Kathmandu to Dhading Drop", "195", "8190", "12285", "14333", "20475", "22523"],
        ["Kathmandu to Kuringhat Drop", "210", "8820", "13230", "15435", "22050", "24255"],
        ["Kathmandu to Manakamana Drop", "215", "9030", "13545", "15803", "22575", "24833"],
        ["Kathmandu to Mugling Drop", "230", "9660", "14490", "16905", "24150", "26565"],
        ["Kathmandu to Chitwan Gaighat Drop", "280", "11760", "17640", "20580", "29400", "32340"],
        ["Kathmandu to Chitwan Jugedi Drop", "290", "12180", "18270", "21315", "30450", "33495"],
        ["Kathmandu to Narayanghat Drop", "312", "13104", "19656", "22932", "32760", "36036"],
        ["Kathmandu to Sauraha Drop", "350", "14700", "22050", "25725", "36750", "40425"],
        ["Kathmandu to Jungle Lodge/Narayanisafari/Machan Paradise Drop", "370", "15540", "23310", "27195", "38850", "42735"],
        ["Kathmandu to Machan Drop", "390", "16380", "24570", "28665", "40950", "45045"]
      ]
    },
    {
      title: "16. Kathmandu to Hetauda/Birgunj/Janakpur Route",
      headers: ["Description of Trips", "K.M", "Car", "Van", "HiAce/Jeep", "Coaster", "Bus"],
      rows: [
        ["Kathmandu to Hetauda Drop", "468", "19656", "29484", "34398", "49140", "54054"],
        ["Kathmandu to Birgunj Drop", "556", "23352", "35028", "40866", "58380", "64218"],
        ["Kathmandu to Janakpur", "750", "31500", "47250", "55125", "78750", "86625"],
        ["Kathmandu to Gaur", "660", "27720", "41580", "48510", "69300", "76230"],
        ["Kathmandu to Malangwa", "682", "28644", "42966", "50127", "71610", "78771"],
        ["Kathmandu to Udayapur/Gaighat", "894", "37548", "56322", "65709", "93870", "103257"]
      ]
    },
    {
      title: "17. Kathmandu to Biratnagar/Dharan/Kakarvitta Route",
      headers: ["Description of Trips", "K.M", "Car", "Van", "HiAce/Jeep", "Coaster", "Bus"],
      rows: [
        ["Kathmandu to Biratnagar", "1082", "45444", "68166", "79527", "113610", "124971"],
        ["Kathmandu to Sindhuli Bardibas", "722", "30324", "45486", "53067", "75810", "83391"],
        ["Kathmandu to Lahan", "870", "36540", "54810", "63945", "91350", "100485"],
        ["Kathmandu to Kakarvitta", "1220", "51240", "76860", "89670", "128100", "140910"],
        ["Kathmandu to Dharan", "1087", "45654", "68481", "79895", "114135", "125549"],
        ["Kathmandu to Dhankuta", "1182", "49644", "74466", "86877", "124110", "136521"],
        ["Dhankuta to Hile (Local trip )", "40", "1680", "2520", "2940", "4200", "4620"],
        ["Kathmandu to Ilam", "1360", "57120", "85680", "99960", "142800", "157080"],
        ["Kathmandu to Pashupati Nagar", "1310", "55020", "82530", "96285", "137550", "151305"]
      ]
    },
    {
      title: "18. Round Trips",
      headers: ["Description of Trips", "K.M", "Car", "Van", "HiAce/Jeep", "Coaster", "Bus"],
      rows: [
        ["Kathmandu to Pokhara Muglin via Chitwan , Lumbini 4 Night / 5 Days", "858", "48036", "72054", "84063", "120090", "132099"],
        ["Kathmandu to Pokhara / Tansen / Palpa / Lumbini / Chitwan 4 Night / 5 Days", "750", "43500", "65250", "76125", "108750", "119625"]
      ]
    },
    {
      title: "19. Kathmandu to Meghauli/Island/Tharu Village/Temple Tiger Route",
      headers: ["Description of Trips", "K.M", "Car", "Van", "HiAce/Jeep", "Coaster", "Bus"],
      rows: [
        ["Kathmandu to Meghauli Drop", "370", "", "23310", "27195", "38850", "42735"],
        ["Kathmandu to Island Drop", "390", "", "24570", "28665", "40950", "45045"],
        ["Kathmandu to Tharu Village / Temple Tiger Drop", "410", "", "25830", "30135", "43050", "47355"]
      ]
    },
    {
      title: "20. Kathmandu to Butwal/Bhairahawa/Lumbini Route",
      headers: ["Description of Trips", "K.M", "Car", "Van", "HiAce/Jeep", "Coaster", "Bus"],
      rows: [
        ["Kathmandu to Butwal Drop", "542", "22764", "34146", "39837", "56910", "62601"],
        ["Kathmandu to Bhairahawa Sunauli Drop", "600", "25200", "37800", "44100", "63000", "69300"],
        ["Kathmandu to Lumbini", "630", "26460", "39690", "46305", "66150", "72765"],
        ["Lumbini to Tilaurakot", "50", "2100", "3150", "3675", "5250", "5775"],
        ["Kathmandu to Tansen/Palpa", "630", "26460", "39690", "46305", "66150", "72765"]
      ]
    },
    {
      title: "21. Kathmandu to Krishna Nagar/Nepalgunj/Bardiya/Dhangadi Route",
      headers: ["Description of Trips", "K.M", "Car", "Van", "HiAce/Jeep", "Coaster", "Bus"],
      rows: [
        ["Kathmandu to Krishna Nagar", "730", "30660", "45990", "53655", "76650", "84315"],
        ["Kathmandu to Nepalgunj", "1050", "44100", "66150", "77175", "110250", "121275"],
        ["Kathmandu to Dang", "890", "37380", "56070", "65415", "93450", "102795"],
        ["Kathmandu to Bardiya National Park", "1160", "48720", "73080", "85260", "121800", "133980"],
        ["Kathmandu to Mahendra Nagar", "1420", "59640", "89460", "104370", "149100", "164010"],
        ["Kathmandu to Dhangadi", "1330", "55860", "83790", "97755", "139650", "153615"]
      ]
    },
    {
      title: "22. Kathmandu to Mugling/Gorkha/Dumre/Pokhara Route",
      headers: ["Description of Trips", "K.M", "Car", "Van", "HiAce/Jeep", "Coaster", "Bus"],
      rows: [
        ["Kathmandu to Aabukhaireni Drop", "244", "10248", "15372", "17934", "25620", "28182"],
        ["Aabukhaireni to Gorkha Drop ( Local trip )", "52", "2184", "3276", "3822", "5460", "6006"],
        ["Kathmandu to Gorkha Drop", "296", "12432", "18648", "21756", "31080", "34188"],
        ["Kathmandu to Dumre Drop", "290", "12180", "18270", "21315", "30450", "33495"],
        ["Kathmandu to Beshisahar drop", "380", "15960", "23940", "27930", "39900", "43890"],
        ["Kathmandu to Bandipur Drop", "300", "12600", "18900", "22050", "31500", "34650"],
        ["Kathmandu to Pokhara Drop", "410", "17220", "25830", "30135", "43050", "47355"],
        ["Kathmandu to Nayapul Drop", "495", "20790", "31185", "36383", "51975", "57173"],
        ["Kathmandu to Baglung Drop", "558", "23436", "35154", "41013", "58590", "64449"],
        ["Kathmandu to Beni Drop", "574", "24108", "36162", "42189", "60270", "66297"],
        ["Kathmandu to Syangja/Waling Drop", "544", "22848", "34272", "39984", "57120", "62832"],
        ["Mugling to Pokhara Drop", "190", "7980", "11970", "13965", "19950", "21945"]
      ]
    },
    {
      title: "23. Others",
      headers: ["Description of Trips", "K.M", "Car", "Van", "HiAce/Jeep", "Coaster", "Bus"],
      rows: [
        ["Every Place Over Night Stay Per Night", "", "3000", "4500", "5250", "7500", "8250"],
        ["Full-Day Disposal 8 Hours After 8 Hours Per Hours", "", "990", "1485", "1733", "2475", "2723"],
        ["Disposal Charge Per Hour", "", "660", "990", "1155", "1650", "1815"],
        ["Per KM running Charge", "", "42", "63", "74", "105", "116"],
        ["Within Ring Road Tour Officer/Guide Pick Up/Drop", "", "600", "900", "1050", "1500", "1650"]
      ]
    }
  ];

  return (
    <div className="pt-24 sm:pt-32 pb-24 bg-stone-50">
      {/* Breadcrumb & Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12 sm:mb-16 animate-fade-in-up">
        <nav className="flex mb-4 sm:mb-6 text-[10px] sm:text-sm font-black uppercase tracking-widest text-stone-600">
            <span className="hover:text-amber-700 cursor-pointer transition-colors">Home</span>
            <span className="mx-2">—</span>
            <span className="text-stone-900">Vehicle Rental Rate List Nepal</span>
        </nav>
        <h1 className="text-3xl sm:text-5xl md:text-7xl font-serif text-stone-900 mb-6 sm:mb-8 leading-tight max-w-5xl">
          Competitive <br/> <span className="italic text-amber-700">Vehicle Rental Rates in Nepal</span>
        </h1>
        <div className="w-16 sm:w-24 h-1 sm:h-1.5 bg-amber-700 mb-8 sm:mb-12"></div>
        
        <div className="space-y-6 sm:space-y-8 text-base sm:text-xl text-stone-800 font-normal leading-relaxed max-w-5xl">
            <p>
                Navigating <strong className="font-bold text-stone-950">vehicle rental in Nepal</strong> costs is a primary concern for savvy travelers. At AnyTimeVehicleService (ATVS), we offer transparent, competitive pricing through our comprehensive <strong className="font-bold text-stone-950">tourist vehicle rate list</strong>. Whether you're planning a corporate event or a mountain expedition, we provide premium value with the possibility of bespoke discounts for extended rentals.
            </p>
            <p>
                Experience effortless <strong className="font-bold text-stone-950">car hire in Kathmandu</strong> with ATVS. Our professional, certified chauffeurs bring decades of local expertise, navigating Nepal's unique terrain with precision. We strictly adhere to all national driving regulations, ensuring your <strong className="font-bold text-stone-950">tours and travels in Nepal</strong> are safe, smooth, and entirely hassle-free.
            </p>
        </div>
      </div>

      {/* Main Rates Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 animate-fade-in-up animation-delay-200">
        <div className="text-center mb-10 sm:mb-16">
            <h2 className="text-xl sm:text-3xl font-serif text-stone-900 uppercase tracking-widest border-y border-stone-300 py-4 sm:py-6 inline-block">Official Route Tabulation</h2>
        </div>

        <div className="space-y-12 sm:space-y-16">
          {rateData.map((table, tIdx) => (
            <div key={tIdx} className="bg-white border border-stone-200 shadow-md overflow-hidden animate-fade-in-up" style={{ animationDelay: `${200 + tIdx * 100}ms` }}>
              <div className="bg-stone-900 px-4 sm:px-8 py-4 sm:py-6 flex items-center justify-between">
                <h2 className="text-xs sm:text-lg font-bold uppercase tracking-widest text-white">{table.title}</h2>
                <MapPin className="h-4 w-4 sm:h-5 sm:w-5 text-amber-500 flex-shrink-0 ml-2" />
              </div>
              <div className="overflow-x-auto scrollbar-hide">
                <table className="min-w-full divide-y divide-stone-200 border-collapse">
                  <thead className="bg-stone-100">
                    <tr>
                      {table.headers.map((header, hIdx) => (
                        <th 
                          key={hIdx} 
                          className={`px-4 sm:px-8 py-3 sm:py-5 text-left text-[10px] sm:text-sm font-black text-stone-900 uppercase tracking-widest whitespace-nowrap 
                            ${hIdx === 0 ? 'sticky left-0 bg-stone-100 z-10 min-w-[160px] sm:min-w-[400px] shadow-[4px_0_10px_-4px_rgba(0,0,0,0.1)]' : ''}`}
                        >
                          {header}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-stone-100">
                    {table.rows.map((row, rIdx) => (
                      <tr key={rIdx} className="hover:bg-amber-50 transition-colors group">
                        {row.map((cell, cIdx) => (
                          <td 
                            key={cIdx} 
                            className={`px-4 sm:px-8 py-4 sm:py-6 text-sm sm:text-base whitespace-nowrap lg:whitespace-normal
                              ${cIdx === 0 ? 'sticky left-0 bg-white group-hover:bg-amber-50 z-10 font-black text-stone-950 shadow-[4px_0_10px_-4px_rgba(0,0,0,0.1)] min-w-[160px] sm:min-w-[400px]' : 'text-stone-900 font-medium'}`}
                          >
                            {cIdx > 1 && cell !== "" ? (
                                <span className="flex items-center">
                                    <span className="text-[10px] sm:text-xs mr-1 sm:mr-1.5 opacity-80 font-black text-stone-600">NPR</span>
                                    <span className="group-hover:text-amber-900 font-black transition-colors">{cell}</span>
                                </span>
                            ) : cell}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          ))}
        </div>

        {/* Things to Consider */}
        <div className="mt-20 sm:mt-32 pt-16 sm:pt-20 border-t border-stone-200 animate-fade-in-up">
            <div className="flex items-center space-x-3 sm:space-x-4 mb-10 sm:mb-16">
                <Info className="h-8 w-8 sm:h-10 sm:w-10 text-amber-700 flex-shrink-0" />
                <h2 className="text-3xl sm:text-5xl font-serif text-stone-900">Rental Terms & conditions</h2>
            </div>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 sm:gap-16 mb-16 sm:mb-20">
                <div className="space-y-6 sm:space-y-8">
                    <p className="text-base sm:text-xl text-stone-800 font-normal leading-relaxed">
                        To ensure the highest quality of <strong className="font-bold text-stone-950">tours and travels in Nepal</strong>, please review our standard rental conditions before finalizing your reservation.
                    </p>
                    <ul className="space-y-4 sm:space-y-6">
                        <li className="flex items-start">
                            <Clock className="h-5 w-5 sm:h-6 sm:w-6 text-amber-700 mr-3 sm:mr-4 flex-shrink-0 mt-0.5" />
                            <span className="text-sm sm:text-lg text-stone-900 font-bold">Minimum half-day disposal (4 hours) applies to all vehicle types.</span>
                        </li>
                        <li className="flex items-start">
                            <MapPin className="h-5 w-5 sm:h-6 sm:w-6 text-amber-700 mr-3 sm:mr-4 flex-shrink-0 mt-0.5" />
                            <span className="text-sm sm:text-lg text-stone-900 font-bold">Late-night operations: Transfers after 8 PM incur a 1.5x multiplier; midnight services are doubled.</span>
                        </li>
                    </ul>
                </div>
                
                <div className="overflow-x-auto border border-stone-300 shadow-lg animate-scale-in scrollbar-hide">
                    <table className="min-w-full divide-y divide-stone-200 border-collapse">
                        <thead className="bg-stone-900">
                            <tr>
                                <th className="sticky left-0 bg-stone-900 z-10 px-6 sm:px-8 py-4 sm:py-6 text-left text-xs sm:text-base font-black text-white uppercase tracking-widest whitespace-nowrap shadow-[4px_0_10px_-4px_rgba(0,0,0,0.5)]">Fleet Category</th>
                                <th className="px-6 sm:px-8 py-4 sm:py-6 text-left text-xs sm:text-base font-black text-white uppercase tracking-widest whitespace-nowrap">Pricing Model</th>
                                <th className="px-6 sm:px-8 py-4 sm:py-6 text-left text-xs sm:text-base font-black text-white uppercase tracking-widest whitespace-nowrap">Pax Capacity</th>
                            </tr>
                        </thead>
                        <tbody className="bg-white divide-y divide-stone-100">
                            {[
                                ["Car", "Base Rate", "1 – 3 Pax"],
                                ["Van", "1.5x Base", "4 – 6 Pax"],
                                ["Jeep", "1.75x Base", "4 – 6 Pax"],
                                ["HiAce", "1.75x Base", "7 – 14 Pax"],
                                ["Mini Bus", "2.5x Base", "15 – 25 Pax"]
                            ].map((item, idx) => (
                                <tr key={idx} className="hover:bg-stone-50 transition-colors">
                                    <td className="sticky left-0 bg-white hover:bg-stone-50 z-10 px-6 sm:px-8 py-4 sm:py-5 text-sm sm:text-base font-black text-stone-950 whitespace-nowrap shadow-[4px_0_10px_-4px_rgba(0,0,0,0.1)]">{item[0]}</td>
                                    <td className="px-6 sm:px-8 py-4 sm:py-5 text-sm sm:text-base text-stone-800 font-bold whitespace-nowrap">{item[1]}</td>
                                    <td className="px-6 sm:px-8 py-4 sm:py-5 text-sm sm:text-base text-amber-900 font-black whitespace-nowrap">{item[2]}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
      </section>
    </div>
  );
};

export default RateList;
