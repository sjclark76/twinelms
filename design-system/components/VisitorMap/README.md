# VisitorMap

The world map of where guests come from. Golden `nest-pin`s mark guests' home towns; the single clay `nest-pin-home` marks The Nest. A white stat pill sits top left, and tapping a pin shows a `nest-pin-label` with the town and visit count.

The real map uses Leaflet with OpenStreetMap tiles, styled toward lake-mist water and fern land. The form below it asks for a town only, says plainly what is shown, and uses the warm button: the one clay action on that screen.

In the built page the stat pill sits top left and the zoom buttons top right, so they never overlap. The town field suggests towns as the guest types (an accessible combobox: arrow keys, Enter, Escape), searching GeoNames town data stored as static files on our own site (credited under the field); Nominatim's usage policy doesn't allow search-as-you-type, so it only geocodes towns that are typed rather than picked. A "See the list of towns" disclosure under the map gives screen-reader users the same information as the pins.

The home page's "Where's home for you?" card shows a small preview of the same map (5:2, at least 200px tall) under its text and button. It can't be panned, zoomed or focused and its pins have no popups; tapping it opens the map page, and the card's clay button stays the one action. Leaflet loads only when the card nears the screen.

Pins show popularity by size and number, never colour alone: a town's pin grows gently with its visits (1 visit is 18px, 10 or more is about 29px) and towns with 2 or more visits show the count on the pin (`nest-pin-count`). Bigger pins sit underneath smaller ones so nearby towns stay tappable.

## Lake access map (guide page)

The guide's "Getting to the lake" section reuses the map styling (`.nest-map`, `src/styles/leaflet-theme.css`) for a small street-level map: The Nest (clay pin), Scott's Beach (tussock pin), the beach access (a solid `lake` line) and the Esplanade (a softer `slate` line), each with a white label. Coordinates live in `src/data/lake-access.ts`; the script is `src/scripts/map/lake-access.ts` and only loads Leaflet when the map nears the screen. Three cards below the map give each way in words, with a Directions link, so the map is never the only source.

## Most recent home towns (map page)

Under the map, three pill-shaped chips (`lake-tint`, ink text) name the towns most recently added or visited again, newest first. The API returns just the place (`recent` in `GET /api/towns`), never a time, and the list updates straight away when a guest adds a town. The home page's "Where's home for you?" card shows the same list (white chips) under its small map.
