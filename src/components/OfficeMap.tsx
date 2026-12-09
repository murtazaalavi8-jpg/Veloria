import {
  AdvancedMarker,
  APILoadingStatus,
  APIProvider,
  InfoWindow,
  Map as GoogleMap,
  Pin,
  useAdvancedMarkerRef,
  useApiLoadingStatus,
} from '@vis.gl/react-google-maps';
import {ExternalLink, MapPin} from 'lucide-react';
import {useState} from 'react';
import {COMPANY_INFO} from '../data/businessData';

const MAPS_DIRECTIONS_URL = `https://www.google.com/maps/search/?api=1&query=${COMPANY_INFO.coordinates.lat},${COMPANY_INFO.coordinates.lng}`;

function OfficeMarkerWithInfo() {
  const [markerRef, marker] = useAdvancedMarkerRef();
  const [infoOpen, setInfoOpen] = useState(true);

  return (
    <>
      <AdvancedMarker
        ref={markerRef}
        position={COMPANY_INFO.coordinates}
        onClick={() => setInfoOpen((prev) => !prev)}
        title={COMPANY_INFO.fullBrandTitle}
      >
        <Pin
          background="#854844"
          borderColor="#5C2F2C"
          glyphColor="#ffffff"
          scale={1.15}
        />
      </AdvancedMarker>

      {infoOpen && marker && (
        <InfoWindow
          anchor={marker}
          maxWidth={270}
          onCloseClick={() => setInfoOpen(false)}
        >
          <div dir="rtl" className="p-1 text-right font-sans">
            <div className="text-sm font-bold text-[#1F1918]">
              {COMPANY_INFO.fullBrandTitle} — کابل
            </div>
            <p className="mt-1 text-xs leading-5 text-[#6B5E5B]">
              {COMPANY_INFO.address}
            </p>
            <a
              href={MAPS_DIRECTIONS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-[#854844] hover:underline"
            >
              <span>مسیریابی در گوگل‌مپس</span>
              <ExternalLink className="h-3 w-3" aria-hidden="true" />
            </a>
          </div>
        </InfoWindow>
      )}
    </>
  );
}

function MapViewportContent() {
  const status = useApiLoadingStatus();

  if (
    status === APILoadingStatus.FAILED ||
    status === APILoadingStatus.AUTH_FAILURE
  ) {
    return (
      <div className="flex h-full w-full flex-col items-center justify-center bg-[#F6ECEA] p-6 text-center">
        <MapPin className="h-8 w-8 text-[#854844]" aria-hidden="true" />
        <p className="mt-3 text-sm font-bold text-[#1F1918]">
          {COMPANY_INFO.fullBrandTitle} — گالری کابل
        </p>
        <p className="mt-1 max-w-md text-xs leading-6 text-[#6B5E5B]">
          {COMPANY_INFO.address}
        </p>
        <a
          href={MAPS_DIRECTIONS_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 inline-flex min-h-[40px] items-center gap-1.5 rounded-lg bg-[#854844] px-4 py-2 text-xs font-semibold text-white hover:bg-[#6E3936]"
        >
          <span>باز کردن موقعیت در گوگل‌مپس</span>
          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
      </div>
    );
  }

  return (
    <GoogleMap
      mapId="DEMO_MAP_ID"
      defaultCenter={COMPANY_INFO.coordinates}
      defaultZoom={15}
      gestureHandling="cooperative"
      internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
      style={{width: '100%', height: '100%'}}
    >
      <OfficeMarkerWithInfo />
    </GoogleMap>
  );
}

export function OfficeMap() {
  const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string | undefined;

  return (
    <div className="overflow-hidden rounded-2xl border border-[#E8DCD8] bg-white">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#F2E9E6] px-5 py-4">
        <div>
          <h3 className="text-base font-bold text-[#1F1918]">
            موقعیت گالری ولوریا در شهر نو کابل روی نقشه گوگل
          </h3>
          <p className="mt-0.5 text-xs text-[#6B5E5B]">
            {COMPANY_INFO.address}
          </p>
        </div>
        <a
          href={MAPS_DIRECTIONS_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[38px] shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg border border-[#E8DCD8] bg-[#FBF8F6] px-3.5 py-1.5 text-xs font-semibold text-[#1F1918] transition-colors hover:bg-[#F5ECEA]"
        >
          <span>مسیریابی مستقیم</span>
          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
      </div>

      <div className="h-[380px] w-full sm:h-[440px]">
        {apiKey ? (
          <APIProvider
            apiKey={apiKey}
            libraries={['marker']}
            language="fa"
            region="AF"
          >
            <MapViewportContent />
          </APIProvider>
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center bg-[#F6ECEA] p-6 text-center">
            <MapPin className="h-8 w-8 text-[#854844]" aria-hidden="true" />
            <p className="mt-3 text-sm font-bold text-[#1F1918]">
              {COMPANY_INFO.fullBrandTitle} — گالری کابل
            </p>
            <p className="mt-1 max-w-md text-xs leading-6 text-[#6B5E5B]">
              {COMPANY_INFO.address}
            </p>
            <a
              href={MAPS_DIRECTIONS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex min-h-[40px] items-center gap-1.5 rounded-lg bg-[#854844] px-4 py-2 text-xs font-semibold text-white hover:bg-[#6E3936]"
            >
              <span>مشاهده روی گوگل‌مپس</span>
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        )}
      </div>
    </div>
  );
}
