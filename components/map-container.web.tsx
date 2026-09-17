import React, { forwardRef } from "react";
import { StyleSheet, Text, View } from "react-native";

import { Place } from "@/constants/places";

export type MapContainerRef = {
  animateToRegion: (region: any, duration?: number) => void;
};

type Props = {
  places: Place[];
  selectedPlaceId: string | null;
  onSelectPlace: (place: Place) => void;
  showsUserLocation: boolean;
  isDarkMode: boolean;
};

export const MapContainer = forwardRef<MapContainerRef, Props>(
  ({ places, selectedPlaceId, isDarkMode }, _ref) => {
    const selectedPlace = places.find((p) => p.id === selectedPlaceId);

    return (
      <View
        style={[
          styles.container,
          { backgroundColor: isDarkMode ? "#1e2225" : "#f1f5f9" },
        ]}
      >
        <Text style={[styles.title, { color: isDarkMode ? "#ecedee" : "#1e293b" }]}>
          🗺️ แผนที่สถานที่สำคัญ (Native Map Preview)
        </Text>
        <Text style={[styles.subtitle, { color: isDarkMode ? "#9ba1a6" : "#64748b" }]}>
          {selectedPlace
            ? `สถานที่ที่เลือก: ${selectedPlace.name} (พิกัด: ${selectedPlace.latitude.toFixed(4)}, ${selectedPlace.longitude.toFixed(4)})`
            : "เลือกสถานที่จากรายการด้านล่าง หรือเปิดผ่านแอป Expo Go บนมือถือเพื่อใช้งานแผนที่แบบอินเทอร์แอคทีฟเต็มรูปแบบ"}
        </Text>
      </View>
    );
  }
);

MapContainer.displayName = "MapContainer";

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: 24,
  },
  title: {
    fontSize: 18,
    fontWeight: "700",
    marginBottom: 8,
    textAlign: "center",
  },
  subtitle: {
    fontSize: 14,
    textAlign: "center",
    lineHeight: 20,
    maxWidth: 480,
  },
});
