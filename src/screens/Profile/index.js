import { View, Text, Image, TouchableOpacity } from "react-native";

import styles from "./styles";
import useProfileController from "./controller";

export default function Profile({ navigation }) {
  const { user, handleLogout } = useProfileController(navigation);

  return (
    <View style={styles.container}>

      {user?.photoURL ? (

        <Image
          source={{ uri: user.photoURL }}
          style={styles.photo}
        />

      ) : (

        <View style={styles.photoPlaceholder}>
          <Text style={styles.initial}>
            {user?.displayName?.charAt(0) || "U"}
          </Text>
        </View>

      )}

      <Text style={styles.name}>
        {user?.displayName || "Usuario"}
      </Text>

      <Text style={styles.email}>
        {user?.email}
      </Text>

      <TouchableOpacity
        style={styles.logout}
        onPress={handleLogout}
      >
        <Text style={styles.logoutText}>
          Cerrar sesión
        </Text>
      </TouchableOpacity>

    </View>
  );

}