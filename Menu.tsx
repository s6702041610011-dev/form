import { useRouter } from "expo-router";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function Menu() {
    const router = useRouter();

    return (
        <View style={styles.menuContainer}>
            <TouchableOpacity style={styles.menuButton} onPress={() => router.push("/")}>
                <Text style={styles.menuText}>Home</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.menuButton} onPress={() => router.push("/arith")}>
                <Text style={styles.menuText}>Calculator</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.menuButton} onPress={() => router.push("/form")}>
                <Text style={styles.menuText}>Form</Text>
            </TouchableOpacity>
        </View>
    );
}

const styles = StyleSheet.create({
    menuContainer: {
        flexDirection: "row",
        justifyContent: "space-around",
        backgroundColor: "#1F2937", 
        paddingVertical: 15,
        paddingBottom: 25, 
        borderTopWidth: 1,
        borderTopColor: "#D1D5DB",
    },
    menuButton: {
        padding: 10,
        alignItems: "center",
    },
    menuText: {
        color: "white",
        fontSize: 16,
        fontWeight: "bold",
    }
});