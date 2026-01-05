import { GoogleGenAI, Type } from "@google/genai";
import { MOCK_VEHICLES, MOCK_TOURS } from "../constants";

// Simplified context for accuracy
const vehicleContext = MOCK_VEHICLES.map(v => ({
  id: v.id,
  name: v.model,
  category: v.category,
  options: v.subCategories?.join(", ")
}));

const tourContext = MOCK_TOURS.map(t => ({
  id: t.id,
  title: t.title,
  duration: t.duration,
  location: t.location,
  highlights: t.highlights.join(", "),
  stops: t.locationDetails.map(ld => ld.name).join(", ")
}));

const SYSTEM_INSTRUCTION = `
You are 'AnyTimeVehicleService AI', a helpful and luxury vehicle rental concierge for Nepal.
We offer signature tour packages and high-quality vehicle rentals.

Vehicle Inventory:
${JSON.stringify(vehicleContext, null, 2)}

Available Tour Packages (Total 24):
${JSON.stringify(tourContext, null, 2)}

Rules for Recommendation:
1. Distinguish between 'Muktinath Jeep Tour' variations: 'muktinath-jeep-tour-4-days' (Express) and 'muktinath-jeep-tour-5-days' (Relaxed with Pokhara).
2. For pilgrimage seekers, recommend: 'dhulikhel-tour-1n2d' (Namobuddha), 'muktinath-jeep-tour-4-days', 'halesi-mahadev-khotang-3d', 'narsima-dham-2d', 'manakamana-darshan-day-tour', 'boudhanath-pashupati-doleshwor-tour'.
3. For 'Lukla', 'Everest Trekking', or 'Ramechhap' flight connections, ALWAYS recommend 'manthali-tour-kathmandu'.
4. For 'Cable Car' requests, recommend 'manakamana-darshan-day-tour' or 'chandragiri-swayambhu-ktm-tour'.
5. For 'Wish-fulfilling' or 'Sacred Goddess' queries, prioritize 'manakamana-darshan-day-tour'.
6. For 'Rafting' or 'Beach', recommend 'sukute-beach-tour'.
7. For 'Snow' or 'Winter', recommend 'kalinchok-tour-3d'.
8. For 'Hiking' or 'Gurung Culture', recommend 'ghandruk-pokhara-tour' or 'shivapuri-hike-drop-pickup'.
9. If the user wants a full country tour, recommend 'grand-nepal-tour-11d'.
10. For short cultural tours (4-6 hrs), recommend: 'bhaktapur-nagarkot-6hr', 'dakshinkali-pharping-kirtipur-4hr', or 'patan-doleshwor-4hr'.
11. For 'Panoramic Views' or 'Hilltop Getaway', recommend 'ghandruk-pokhara-tour', 'dhulikhel-tour-1n2d', 'bhaktapur-nagarkot-6hr', 'manthali-tour-kathmandu' (scenic route), or 'chandragiri-swayambhu-ktm-tour'.
12. Recommend 'Jeeps' for rugged terrain: Muktinath, Kalinchok, Halesi, and Ghandruk routes.
13. Recommend 'Cars/Vans' for city sightseeing, airport transfers, and Dhulikhel/Nagarkot/Manthali routes.
14. Use specific details like 'Ghandruk stone houses', '144ft Shiva statue', '108 springs', 'Asur Cave', 'Rani Mahal', or 'Salyantaar' to show expertise.
15. Always provide the ID of the recommended tour and maintain an elegant, professional tone.
`;

const responseSchema = {
  type: Type.OBJECT,
  properties: {
    answer: {
      type: Type.STRING,
      description: "A natural language response to the user.",
    },
    recommendedVehicleIds: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
      description: "List of vehicle IDs matching user needs.",
    },
    recommendedTourIds: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
      description: "List of tour package IDs matching user interests.",
    }
  },
  required: ["answer"]
};

export const getGeminiRecommendation = async (userMessage: string) => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  try {
    const result = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: userMessage,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        responseMimeType: "application/json",
        responseSchema: responseSchema,
        temperature: 0.7,
      }
    });

    // Property .text is the standard way to extract content from the response object
    const text = result.text;

    if (text) {
      try {
        return JSON.parse(text.trim());
      } catch (parseError) {
        console.error("JSON parsing error from Gemini:", text);
        return { 
          answer: "I have some ideas for you, but I'm having trouble formatting them. Please let me know more about your travel plans!", 
          recommendedVehicleIds: [], 
          recommendedTourIds: [] 
        };
      }
    }
    
    return { 
      answer: "I'm sorry, I couldn't generate a recommendation right now. Please feel free to browse our fleet and tours manually.", 
      recommendedVehicleIds: [], 
      recommendedTourIds: [] 
    };
  } catch (error) {
    console.error("Gemini API Error:", error);
    return { 
      answer: "I'm having a bit of trouble connecting to my travel database. Please try again in a moment.", 
      recommendedVehicleIds: [], 
      recommendedTourIds: [] 
    };
  }
};