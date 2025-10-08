mapboxgl.accessToken = maptoken;
const map = new mapboxgl.Map({
  container: "map",
  style: "mapbox://styles/mapbox/standard", // Use the standard style for the map
  center: coordinates, // center the map on this longitude and latitude
  zoom: 9, // initial zoom level, 0 is the world view, higher values zoom in
});

const marker = new mapboxgl.Marker({ color: "red" })
  .setLngLat(coordinates)
  .addTo(map);
