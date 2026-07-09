import React from "react";
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  TextInput,
  Alert,
  Image,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { MaterialCommunityIcons, Ionicons, AntDesign } from "@expo/vector-icons";

import styles from "./styles";
import useHomeController from "./controller";
import { COLORS } from "../../constants/colors";

import QuickAccessCard from "./components/QuickAccessCard";

export default function Home({ navigation }) {
  const {
    userName,
    onPressAvatar,
    quickAccess,
    progressItems,
    tasks,
    goToScreen,
  } = useHomeController(navigation);

  return (
    <SafeAreaView style={styles.container} edges={["top"]}>
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.headerRow}>
          <View>
            <Text style={styles.greeting}>Buenos días,</Text>
            <Text style={styles.userName}>{userName}</Text>
          </View>

          <TouchableOpacity onPress={onPressAvatar} style={styles.avatarWrap}>
            <Image
              source={require("../../assets/logos/studyhub-icon.png")}
              style={styles.avatar}
            />
          </TouchableOpacity>
        </View>

        <View style={styles.searchWrap}>
          <Ionicons name="search" size={20} color={COLORS.subtitle} />
          <TextInput
            placeholder="Buscar tareas, notas..."
            placeholderTextColor={COLORS.subtitle}
            style={styles.searchInput}
            editable={false}
          />
        </View>

        <View style={styles.quickAccessGrid}>
          {quickAccess.slice(0, 2).map((item) => (
            <QuickAccessCard
              key={item.key}
              title={item.title}
              icon={item.icon}
              onPress={() => goToScreen(item.screen)}
            />
          ))}
        </View>

      </ScrollView>

      <TouchableOpacity
        style={styles.fab}
        onPress={() => Alert.alert("Próximamente")}
        activeOpacity={0.9}
      >
        <AntDesign name="plus" size={22} color="white" />
      </TouchableOpacity>
    </SafeAreaView>
  );
}