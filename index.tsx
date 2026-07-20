import { useState } from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

const Count = () => {
    const [count, setCount] = useState(0);

    return (
        <View style={styles.container}>
            <Text style={styles.headerTitle}>Counter App</Text>
            
            <View style={styles.counterBox}>
                <Text style={styles.counterText}>{count}</Text>
            </View>
            <View style={styles.buttonContainer}>
                <TouchableOpacity 
                    style={[styles.button, styles.buttonMinus]}
                    onPress={() => setCount(count - 1)}
                    activeOpacity={0.7}
                >
                    <Text style={styles.buttonLabel}>-</Text>
                </TouchableOpacity>
                <TouchableOpacity 
                    style={[styles.button, styles.buttonPlus]}
                    onPress={() => setCount(count + 1)}
                    activeOpacity={0.7}
                >
                    <Text style={styles.buttonLabel}>+</Text>
                </TouchableOpacity>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#F3F4F6", 
        alignItems: "center",
        justifyContent: "center",
    },
    headerTitle: {
        fontSize: 24,
        fontWeight: "600",
        color: "#6B7280",
        marginBottom: 20,
    },
    counterBox: {
        backgroundColor: "#FFFFFF",
        paddingVertical: 30,
        paddingHorizontal: 60,
        borderRadius: 20,
        marginBottom: 40,
        // การใส่เงา
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.1,
        shadowRadius: 10,
        elevation: 5, 
    },
    counterText: {
        fontSize: 80,
        fontWeight: "bold",
        color: "#1F2937",
    },
    buttonContainer: {
        flexDirection: "row", 
        gap: 30, 
    },
    button: {
        width: 70,
        height: 70,
        borderRadius: 35, 
        alignItems: "center",
        justifyContent: "center",
        // การใส่เงาให้ปุ่ม
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.2,
        shadowRadius: 5,
        elevation: 4,
    },
    buttonPlus: {
        backgroundColor: "#10B981",
    },
    buttonMinus: {
        backgroundColor: "#EF4444",
    },
    buttonLabel: {
        fontSize: 36,
        fontWeight: "bold",
        color: "#FFFFFF",
        lineHeight: 40,
    },
});

export default Count;