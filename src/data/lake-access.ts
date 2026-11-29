/**
 * The ways down to Lake Hāwea, for the map in the guide. Coordinates are [lat, lng].
 * The alley's start is the point Stuart gave (from Google Maps); the lines follow OpenStreetMap's gravel path
 * and Hawea Esplanade Road, and the house is its LINZ address point (180 Capell Avenue).
 * Place names are not translated.
 */
export type LatLng = [number, number];

export const lakeAccess = {
  house: { name: 'The Nest', at: [-44.61360, 169.26659] as LatLng },
  alley: {
    name: 'Lakeview Terrace beach access',
    start: [-44.61070232280252, 169.26705801698438] as LatLng,
    path: [
      [-44.61080, 169.26710],
      [-44.61072, 169.26711],
      [-44.61018, 169.26714],
      [-44.61007, 169.26705],
      [-44.60986, 169.26701],
      [-44.60969, 169.26703],
      [-44.60954, 169.26703],
    ] as LatLng[],
  },
  scotts: { name: 'Scott’s Beach', at: [-44.60941, 169.26176] as LatLng },
  esplanade: {
    name: 'The Esplanade',
    road: [
      [-44.61083, 169.27548],
      [-44.61077, 169.27548],
      [-44.61033, 169.27546],
      [-44.61022, 169.27542],
      [-44.61017, 169.27535],
      [-44.61013, 169.27523],
      [-44.61011, 169.27503],
      [-44.61012, 169.27465],
      [-44.61011, 169.27442],
      [-44.61007, 169.27426],
      [-44.60998, 169.27405],
      [-44.60993, 169.27385],
      [-44.60987, 169.27358],
      [-44.60985, 169.27336],
      [-44.60990, 169.27313],
      [-44.60994, 169.27293],
      [-44.60996, 169.27277],
      [-44.60997, 169.27263],
      [-44.60995, 169.27245],
      [-44.60994, 169.27227],
      [-44.60994, 169.27202],
      [-44.60997, 169.27179],
      [-44.61001, 169.27154],
      [-44.61007, 169.27137],
      [-44.61010, 169.27124],
      [-44.61012, 169.27109],
      [-44.61014, 169.27098],
      [-44.61019, 169.27085],
      [-44.61027, 169.27071],
      [-44.61042, 169.27046],
      [-44.61047, 169.27037],
      [-44.61048, 169.27031],
      [-44.61049, 169.27023],
      [-44.61047, 169.26969],
      [-44.61048, 169.26957],
      [-44.61051, 169.26954],
      [-44.61093, 169.26949],
      [-44.61099, 169.26948],
    ] as LatLng[],
  },
};

const maps = 'https://www.google.com/maps/search/?api=1&query=';
/** "Directions" links for the three cards. */
export const lakeDirections = {
  alley: maps + lakeAccess.alley.start.join(','),
  scotts: maps + lakeAccess.scotts.at.join(','),
  esplanade: maps + encodeURIComponent('Hawea Esplanade Road, Lake Hawea'),
};
