import { useEffect, useRef, useState } from 'react';
import {
  AdvancedMarker,
  APILoadingStatus,
  APIProvider,
  InfoWindow,
  Map as GoogleMap,
  Pin,
  useAdvancedMarkerRef,
  useApiLoadingStatus,
  useMap,
  useMapsLibrary,
} from '@vis.gl/react-google-maps';
import { ArrowUpRight } from 'lucide-react';
import { CONTACT_INFO } from '../data/clinicData';

const MAPS_API_KEY = import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string | undefined;
const ATTRIBUTION_IDS = ['gmp_mcp_codeassist_v1_aistudio'];

interface ResolvedPlace {
  position: { lat: number; lng: number };
  formattedAddress: string;
}

interface ClinicMapCanvasProps {
  addressQuery: string;
}

function ClinicMapCanvas({ addressQuery }: ClinicMapCanvasProps) {
  const loadingStatus = useApiLoadingStatus();
  const map = useMap();
  const placesLib = useMapsLibrary('places');

  const [resolvedPlace, setResolvedPlace] = useState<ResolvedPlace | null>(null);
  const [infoOpen, setInfoOpen] = useState(true);
  const [searchError, setSearchError] = useState<string | null>(null);
  const [markerRef, marker] = useAdvancedMarkerRef();

  const lastFetchedKeyRef = useRef<string | null>(null);
  const inFlightRef = useRef<{ key: string; promise: Promise<ResolvedPlace | null> } | null>(null);

  useEffect(() => {
    if (!placesLib || !addressQuery) return;
    if (lastFetchedKeyRef.current === addressQuery) return;

    let cancelled = false;

    const runLookup = async (): Promise<ResolvedPlace | null> => {
      const response = await placesLib.Place.searchByText({
        textQuery: addressQuery,
        fields: ['displayName', 'formattedAddress', 'location'],
        language: 'pt-BR',
        region: 'BR',
        maxResultCount: 1,
      });

      const firstPlace = response.places?.[0];
      if (!firstPlace?.location) {
        return null;
      }

      const loc = firstPlace.location;
      const lat = typeof loc.lat === 'function' ? loc.lat() : Number(loc.lat);
      const lng = typeof loc.lng === 'function' ? loc.lng() : Number(loc.lng);

      return {
        position: { lat, lng },
        formattedAddress: firstPlace.formattedAddress || CONTACT_INFO.fullAddress,
      };
    };

    const existing = inFlightRef.current;
    const promise =
      existing && existing.key === addressQuery ? existing.promise : runLookup();

    if (!existing || existing.key !== addressQuery) {
      inFlightRef.current = { key: addressQuery, promise };
    }

    promise
      .then((place) => {
        if (cancelled) return;
        lastFetchedKeyRef.current = addressQuery;
        if (place) {
          setResolvedPlace(place);
          setSearchError(null);
        } else {
          setSearchError('Não foi possível localizar o marcador automaticamente.');
        }
      })
      .catch((err: unknown) => {
        if (cancelled) return;
        lastFetchedKeyRef.current = addressQuery;
        const msg = err instanceof Error ? err.message : String(err);
        if (
          msg.includes('429') ||
          msg.includes('RESOURCE_EXHAUSTED') ||
          msg.includes('OVER_QUERY_LIMIT')
        ) {
          window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
        }
        setSearchError('Não foi possível carregar o marcador do endereço no momento.');
      });

    return () => {
      cancelled = true;
    };
  }, [placesLib, addressQuery]);

  useEffect(() => {
    if (!map || !resolvedPlace) return;
    map.panTo(resolvedPlace.position);
    map.setZoom(17);
  }, [map, resolvedPlace]);

  if (
    loadingStatus === APILoadingStatus.FAILED ||
    loadingStatus === APILoadingStatus.AUTH_FAILURE
  ) {
    return (
      <div className="w-full h-[300px] sm:h-[380px] lg:h-[440px] bg-[#E9EEF2] p-8 flex flex-col justify-between">
        <div>
          <p className="font-mono text-[12px] text-[#236A9B]">Mapa indisponível no momento</p>
          <p className="mt-2 font-display font-bold text-[20px] text-[#102D4C]">
            {CONTACT_INFO.street}
          </p>
          <p className="mt-1 text-[14px] text-[#102D4C]/75">
            {CONTACT_INFO.neighborhoodCity} · {CONTACT_INFO.cep}
          </p>
        </div>
        <a
          href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(CONTACT_INFO.mapQuery)}`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 text-[14px] font-semibold text-[#102D4C] hover:text-[#236A9B] border-b border-[#102D4C] pb-1 w-fit"
        >
          <span>Abrir no Google Maps</span>
          <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
        </a>
      </div>
    );
  }

  return (
    <div className="relative w-full h-[300px] sm:h-[380px] lg:h-[440px] bg-[#E9EEF2]">
      <GoogleMap
        mapId="DEMO_MAP_ID"
        defaultCenter={{ lat: -23.95, lng: -46.55 }}
        defaultZoom={9}
        gestureHandling="cooperative"
        streetViewControl={false}
        mapTypeControl={false}
        fullscreenControl={true}
        internalUsageAttributionIds={ATTRIBUTION_IDS}
        className="w-full h-full"
      >
        {resolvedPlace && (
          <>
            <AdvancedMarker
              ref={markerRef}
              position={resolvedPlace.position}
              title="Clínica Itamed"
              onClick={() => setInfoOpen((prev) => !prev)}
            >
              <Pin
                background="#102D4C"
                borderColor="#236A9B"
                glyphColor="#FFFFFF"
                scale={1.15}
              />
            </AdvancedMarker>

            {infoOpen && marker && (
              <InfoWindow
                anchor={marker}
                onCloseClick={() => setInfoOpen(false)}
                maxWidth={260}
              >
                <div className="p-1 text-[#102D4C]">
                  <p className="font-display font-bold text-[14px] text-[#102D4C]">
                    Clínica Itamed
                  </p>
                  <p className="mt-1 text-[12px] leading-[1.45] text-[#102D4C]/80">
                    {resolvedPlace.formattedAddress}
                  </p>
                  <a
                    href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(CONTACT_INFO.mapQuery)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-flex items-center gap-1 text-[12px] font-semibold text-[#236A9B] hover:underline"
                  >
                    <span>Traçar rota</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </div>
              </InfoWindow>
            )}
          </>
        )}
      </GoogleMap>

      {searchError && (
        <div className="absolute bottom-3 left-3 right-3 bg-white/95 border border-[#102D4C]/20 px-4 py-2.5 text-[12px] text-[#102D4C]">
          {searchError}
        </div>
      )}
    </div>
  );
}

export function ClinicMap() {
  if (!MAPS_API_KEY) {
    return (
      <div className="w-full h-[300px] sm:h-[380px] lg:h-[440px] bg-[#E9EEF2] p-8 flex flex-col justify-between">
        <div>
          <p className="font-mono text-[12px] text-[#236A9B]">Localização da unidade</p>
          <p className="mt-2 font-display font-bold text-[20px] text-[#102D4C]">
            {CONTACT_INFO.street}
          </p>
          <p className="mt-1 text-[14px] text-[#102D4C]/75">
            {CONTACT_INFO.neighborhoodCity} · {CONTACT_INFO.cep}
          </p>
        </div>
        <a
          href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(CONTACT_INFO.mapQuery)}`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 text-[14px] font-semibold text-[#102D4C] hover:text-[#236A9B] border-b border-[#102D4C] pb-1 w-fit"
        >
          <span>Abrir endereço no Google Maps</span>
          <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
        </a>
      </div>
    );
  }

  return (
    <APIProvider
      apiKey={MAPS_API_KEY}
      libraries={['places', 'marker']}
      language="pt-BR"
      region="BR"
    >
      <ClinicMapCanvas addressQuery={CONTACT_INFO.mapQuery} />
    </APIProvider>
  );
}
