import React, { forwardRef, useImperativeHandle, useRef } from "react";
import { StyleSheet, Text, View } from "react-native";
import MapView, { Marker, Region } from "react-native-maps";

import { DEFAULT_REGION, Place } from "@/constants/places";

export type MapContainerRef = {
  animateToRegion: (region: Region, duration?: number) => void;
};

type Props = {
  places: Place[];
  selectedPlaceId: string | null;
  onSelectPlace: (place: Place) => void;
  showsUserLocation: boolean;
  isDarkMode: boolean;
};

export const MapContainer = forwardRef<MapContainerRef, Props>(
  ({ places, selectedPlaceId, onSelectPlace, showsUserLocation, isDarkMode }, ref) => {
    const internalMapRef = useRef<MapView>(null);

    useImperativeHandle(ref, () => ({
      animateToRegion: (region: Region, duration = 500) => {
        internalMapRef.current?.animateToRegion(region, duration);
      },
    }));

    return (
      <MapView
        ref={internalMapRef}
        initialRegion={DEFAULT_REGION}
        style={styles.map}
        showsUserLocation={showsUserLocation}
        showsMyLocationButton={false}
      >
        {places.map((place) => {
          const isSelected = place.id === selectedPlaceId;
          return (
            <Marker
              key={place.id}
              identifier={place.id}
              coordinate={{
                latitude: place.latitude,
                longitude: place.longitude,
              }}
              title={place.name}
              description={place.description}
              onPress={() => onSelectPlace(place)}
              tracksViewChanges={false}
            >
              <View
                style={[
                  styles.labelBubble,
                  isSelected
                    ? styles.labelBubbleSelected
                    : isDarkMode
                    ? styles.labelBubbleDark
                    : styles.labelBubbleLight,
                ]}
              >
                <Text
                  style={[
                    styles.labelText,
                    isSelected
                      ? styles.labelTextSelected
                      : isDarkMode
                      ? styles.labelTextDark
                      : styles.labelTextLight,
                  ]}
                >
                  {place.name}
                </Text>
              </View>
            </Marker>
          );
        })}
      </MapView>
    );
  }
);

MapContainer.displayName = "MapContainer";

const styles = StyleSheet.create({
  map: {
    flex: 1,
  },
  labelBubble: {
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 5,
    shadowColor: "#000000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 4,
  },
  labelBubbleLight: {
    backgroundColor: "#ffffff",
    borderWidth: 1,
    borderColor: "#e0e0e0",
  },
  labelBubbleDark: {
    backgroundColor: "#242c30",
    borderWidth: 1,
    borderColor: "#3a4449",
  },
  labelBubbleSelected: {
    backgroundColor: "#0a7ea4",
    borderWidth: 1,
    borderColor: "#0284c7",
  },
  labelText: {
    fontSize: 12,
    fontWeight: "600",
  },
  labelTextLight: {
    color: "#11181c",
  },
  labelTextDark: {
    color: "#ecedee",
  },
  labelTextSelected: {
    color: "#ffffff",
  },
});
