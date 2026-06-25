import React from 'react';
import { View } from 'react-native';

export const MapComponent = ({ lat, lng, location }: any) => {
  // Gunakan createElement agar TypeScript/React Native Web tidak komplain dengan tag HTML iframe
  // Menggunakan nama lokasi sebagai query lebih akurat di web daripada koordinat kasarnya
  // Membersihkan detail seperti "(R. 312)" agar pencarian Maps tidak gagal
  const cleanLocation = location ? location.replace(/\s*\(.*?\)\s*/g, '') : '';
  const query = encodeURIComponent(cleanLocation || `${lat},${lng}`);
  const Iframe = React.createElement('iframe', {
    src: `https://maps.google.com/maps?q=${query}&z=15&output=embed`,
    style: { width: '100%', height: '100%', border: 0 },
    allowFullScreen: true,
    loading: "lazy",
    referrerPolicy: "no-referrer-when-downgrade"
  });

  return (
    <View style={{ flex: 1, backgroundColor: '#e2e8f0' }}>
      {Iframe}
    </View>
  );
};
