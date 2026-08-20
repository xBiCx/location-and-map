import * as Location from "expo-location";
import { useCallback, useEffect, useRef, useState } from "react";
import { FlatList, Pressable, StyleSheet, Text, View } from "react-native";
import MapView, { Marker } from "react-native-maps";
import { SafeAreaView } from "react-native-safe-area-context";

import { DEFAULT_REGION, PLACES, Place } from "@/constants/places";
import { Colors } from "@/constants/theme";
import { useColorScheme } from "@/hooks/use-color-scheme";

type Coordinates = { latitude: number; longitude: number };

async function getCurrentCoordinates(): Promise<Coordinates> {
  const permission = await Location.requestForegroundPermissionsAsync();

  if (permission.status !== "granted")
    throw new Error("Location permission denied");

  const position = await Location.getCurrentPositionAsync({
    accuracy: Location.Accuracy.Balanced,
  });

  return {
    latitude: position.coords.latitude,
    longitude: position.coords.longitude,
  };
}

export default function HomeScreen() {
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme ?? "light"];
  const mapRef = useRef<MapView>(null);
  const [selectedPlaceId, setSelectedPlaceId] = useState<string | null>(null);

  useEffect(() => {
    getCurrentCoordinates().catch(() => {});
  }, []);

  const handleSelectPlace = useCallback((place: Place) => {
    setSelectedPlaceId(place.id);
    mapRef.current?.animateToRegion(
      {
        latitude: place.latitude,
        longitude: place.longitude,
        latitudeDelta: 0.05,
        longitudeDelta: 0.05,
      },
      500,
    );
  }, []);

  return (
    <SafeAreaView
      style={[styles.container, { backgroundColor: colors.background }]}
      edges={["top"]}
    >
      <MapView
        ref={mapRef}
        initialRegion={DEFAULT_REGION}
        style={styles.map}
        showsUserLocation={true}
        onMarkerPress={(event) => setSelectedPlaceId(event.nativeEvent.id)}
      >
        {PLACES.map((place) => {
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
            >
              <View
                style={[
                  styles.labelBubble,
                  isSelected && styles.labelBubbleSelected,
                ]}
              >
                <Text
                  style={[
                    styles.labelText,
                    isSelected && styles.labelTextSelected,
                  ]}
                >
                  {place.name}
                </Text>
              </View>
            </Marker>
          );
        })}
      </MapView>

      <View style={styles.listHeader}>
        <Text style={[styles.listTitle, { color: colors.text }]}>
          สถานที่สำคัญ
        </Text>
      </View>
      <FlatList
        data={PLACES}
        keyExtractor={(item) => item.id}
        style={styles.list}
        renderItem={({ item }) => {
          const isSelected = item.id === selectedPlaceId;
          return (
            <Pressable
              onPress={() => handleSelectPlace(item)}
              style={({ pressed }) => [
                styles.row,
                pressed && styles.rowPressed,
                isSelected && { backgroundColor: colors.tint },
              ]}
            >
              <Text
                style={[
                  styles.rowTitle,
                  { color: isSelected ? "#ffffff" : colors.text },
                ]}
              >
                {item.name}
              </Text>
              <Text
                style={[
                  styles.rowDescription,
                  { color: isSelected ? "#ffffff" : colors.icon },
                ]}
              >
                {item.description}
              </Text>
            </Pressable>
          );
        }}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  map: {
    flex: 1,
  },
  labelBubble: {
    backgroundColor: "#ffffff",
    borderRadius: 6,
    paddingHorizontal: 8,
    paddingVertical: 4,
    shadowColor: "#000000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.2,
    shadowRadius: 2,
    elevation: 3,
  },
  labelBubbleSelected: {
    backgroundColor: "#0a7ea4",
  },
  labelText: {
    color: "#11181c",
    fontSize: 13,
    fontWeight: "600",
  },
  labelTextSelected: {
    color: "#ffffff",
  },
  listHeader: {
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 8,
  },
  listTitle: {
    fontSize: 18,
    fontWeight: "700",
  },
  list: {
    maxHeight: "45%",
  },
  row: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: "#d0d0d0",
  },
  rowPressed: {
    opacity: 0.7,
  },
  rowTitle: {
    fontSize: 16,
    fontWeight: "600",
  },
  rowDescription: {
    fontSize: 13,
    marginTop: 2,
  },
});
