import React from 'react';
import MapView, { Marker } from 'react-native-maps';

export const MapComponent = ({ lat, lng, activityName, location }: any) => {
  return (
    <MapView
      style={{ flex: 1 }}
      initialRegion={{
        latitude: lat,
        longitude: lng,
        latitudeDelta: 0.01,
        longitudeDelta: 0.01,
      }}
    >
      <Marker 
        coordinate={{ latitude: lat, longitude: lng }} 
        title={activityName}
        description={location}
      />
    </MapView>
  );
};
