"use client";
import { GoogleMap, Marker, LoadScript } from "@react-google-maps/api";

const containerStyle = {
  width: "100%",
  height: "300px", // cao hơn iframe trước
};

const center = {
  lat: 10.84207, // vĩ độ
  lng: 106.77412, // kinh độ
};

export default function MyMap() {
  return (
    <LoadScript googleMapsApiKey={process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY}>
      <GoogleMap
        mapContainerStyle={containerStyle}
        center={center}
        zoom={16} // zoom mặc định
      >
        <Marker position={center} />
      </GoogleMap>
    </LoadScript>
  );
}