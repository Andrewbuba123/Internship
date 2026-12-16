const MAP_HALF_SIZE_DEGREES = 0.01;

function buildEmbedUrl({ lat, lon }) {
  const west = lon - MAP_HALF_SIZE_DEGREES;
  const south = lat - MAP_HALF_SIZE_DEGREES;
  const east = lon + MAP_HALF_SIZE_DEGREES;
  const north = lat + MAP_HALF_SIZE_DEGREES;
  return `https://www.openstreetmap.org/export/embed.html?bbox=${west},${south},${east},${north}&layer=mapnik&marker=${lat},${lon}`;
}

function buildDirectionsUrl({ lat, lon }) {
  return `https://www.openstreetmap.org/?mlat=${lat}&mlon=${lon}#map=16/${lat}/${lon}`;
}

export default function MedicationMap({ coordinates, address }) {
  if (!coordinates) {
    return <p className="medication-details__muted">Map is not available</p>;
  }

  return (
    <div className="medication-details__map">
      <iframe
        className="medication-details__map-frame"
        title={`Map: ${address}`}
        src={buildEmbedUrl(coordinates)}
        loading="lazy"
      />
      <a
        className="medication-details__button medication-details__button--outline"
        href={buildDirectionsUrl(coordinates)}
        target="_blank"
        rel="noopener noreferrer"
      >
        Get directions
      </a>
    </div>
  );
}
