import { MOCK_VEHICLES } from '../constants/vehicles';
import { MOCK_TOURS } from '../constants/tours';

export const getAIContext = () => {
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

  return {
    vehicles: JSON.stringify(vehicleContext),
    tours: JSON.stringify(tourContext)
  };
};