import React, { useState } from "react";
import { View, Text, StyleSheet, Pressable } from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { Colors } from "../theme/colors";
import { triggerFireAlert } from "../utils/notifications";
import RoomCard from "./RoomCard";
import FireAlertModal from "./FireAlertModal";
import { fireVibration } from '../utils/haptics';
import * as Haptics from "expo-haptics";


type FloorStatus = "normal" | "warning" | "fire";

interface FloorCardProps {
  floor: string;
  status: FloorStatus;
  temp: string;
  smoke: string;
  alerts: number;
}

export default function FloorCard({
  floor,
  status,
  temp,
  smoke,
  alerts,
}: FloorCardProps) {
  const [expanded, setExpanded] = useState(false);
  const [showWebAlert, setShowWebAlert] = useState(false);

  const dotColor =
    status === "fire"
      ? Colors.red
      : status === "warning"
      ? Colors.yellow
      : Colors.green;

  return (
    <View style={styles.card}>
      {/* ================= HEADER ================= */}
      <Pressable style={styles.header} onPress={() => setExpanded(!expanded)}>
        <View style={styles.headerLeft}>
          <View style={[styles.dot, { backgroundColor: dotColor }]} />
          <Text style={styles.floor}>{floor}</Text>
        </View>

        <MaterialCommunityIcons
          name={expanded ? "chevron-up" : "chevron-down"}
          size={22}
          color={Colors.textSecondary}
        />
        <FireAlertModal
          visible={showWebAlert}
          room="A - 201"
          onClose={() => setShowWebAlert(false)}
        />
      </Pressable>

      {/* ================= STATS ================= */}
      <View style={styles.stats}>
        <View style={styles.statItem}>
          <MaterialCommunityIcons
            name="thermometer"
            size={18}
            color={Colors.blue}
          />
          <Text style={styles.statText}>{temp}</Text>
        </View>

        <View style={styles.statItem}>
          <MaterialCommunityIcons
            name="smoke"
            size={18}
            color={Colors.textSecondary}
          />
          <Text style={styles.statText}>{smoke}</Text>
        </View>

        <View style={styles.statItem}>
          <MaterialCommunityIcons
            name="fire"
            size={18}
            color={alerts > 0 ? Colors.red : Colors.textSecondary}
          />
          <Text style={styles.statText}>{alerts}</Text>
        </View>
      </View>

      {/* ================= DETAIL RUANGAN ================= */}
      {expanded && (
        <View style={styles.expandedSection}>
          <Pressable
            onPress={() => {
              fireVibration();
              triggerFireAlert("A - 201", () => setShowWebAlert(true));
            }}
            style={styles.testButton}
          >
            <MaterialCommunityIcons
              name="bell-alert"
              size={16}
              color={Colors.red}
            />
            <Text style={styles.testButtonText}>Test Fire Alert</Text>
          </Pressable>
          {/* GRID RUANGAN */}
          <View style={styles.roomsGrid}>
            <RoomCard name="A - 201" status="fire" />
            <RoomCard name="A - 202" status="normal" />
            <RoomCard name="A - 203" status="warning" />
            <RoomCard name="A - 204" status="normal" />
          </View>

          {/* LEGEND */}
          <View style={styles.legend}>
            <LegendItem color={Colors.green} label="Normal" />
            <LegendItem color={Colors.yellow} label="Waspada" />
            <LegendItem color={Colors.red} label="Fire Alert" />
          </View>
        </View>
      )}
    </View>
  );
}

/* ================= LEGEND ITEM ================= */
function LegendItem({ color, label }: { color: string; label: string }) {
  return (
    <View style={styles.legendItem}>
      <View style={[styles.legendDot, { backgroundColor: color }]} />
      <Text style={styles.legendText}>{label}</Text>
    </View>
  );
}

/* ================= STYLES ================= */
const styles = StyleSheet.create({
  card: {
    backgroundColor: Colors.cardSoft,
    borderRadius: 20,
    padding: 16,
    marginBottom: 24, // JARAK ANTAR FLOOR CARD
  },

  /* ---------- Header ---------- */
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  headerLeft: {
    flexDirection: "row",
    alignItems: "center",
  },

  dot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    marginRight: 10,
  },

  floor: {
    color: Colors.textPrimary,
    fontSize: 16,
    fontWeight: "600",
  },

  /* ---------- Stats ---------- */
  stats: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 14,
    marginBottom: 16,
  },

  statItem: {
    flexDirection: "row",
    alignItems: "center",
  },

  statText: {
    marginLeft: 6,
    color: Colors.textSecondary,
    fontSize: 13,
  },

  /* ---------- Expanded Section ---------- */
  expandedSection: {
    marginTop: 18, // JARAK DARI STATS KE GRID
  },

  roomsGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    marginBottom: 20, // JARAK GRID KE LEGEND
  },

  /* ---------- Legend ---------- */
  legend: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingTop: 12,
    paddingHorizontal: 8,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
  },

  legendItem: {
    flexDirection: "row",
    alignItems: "center",
  },

  legendDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    marginRight: 6,
  },

  legendText: {
    color: Colors.textSecondary,
    fontSize: 12,
  },

  testButton: {
    flexDirection: "row",
    alignItems: "center",
    alignSelf: "flex-start",
    marginBottom: 16,
    paddingVertical: 6,
    paddingHorizontal: 10,
    borderRadius: 8,
    backgroundColor: "rgba(255,0,0,0.08)",
  },

  testButtonText: {
    marginLeft: 6,
    color: Colors.red,
    fontSize: 13,
    fontWeight: "500",
  },
});
