export const formatCity = (city) => {
  return city.toLowerCase().replace(/\s+/g, "-");
};

export const getCityCode = (city) => {
  const map = {
    bhopal: "BHO",
    indore: "IDR",
    delhi: "DEL",
    mumbai: "BOM",
    lucknow: "LKO",
    jaipur: "JAI"
  };
  return map[city.toLowerCase()] || "DEL";
};

export const generateBookingLinks = (from, to, date = "10/04/2026") => {
  const fromFormatted = formatCity(from);
  const toFormatted = formatCity(to);

  const fromCode = getCityCode(from);
  const toCode = getCityCode(to);

  return {
    bus: `https://www.redbus.in/bus-tickets/${fromFormatted}-to-${toFormatted}`,

    flight: `https://www.makemytrip.com/flight/search?itinerary=${fromCode}-${toCode}-${date}&tripType=O&paxType=A-1_C-0_I-0&intl=false&cabinClass=E`,

    hotel: `https://www.makemytrip.com/hotels/${toFormatted}-hotels.html`,

    train: `https://www.irctc.co.in`
  };
};