import { useState } from "react";
import { Button, StyleSheet, Text, TextInput, View } from "react-native";

export default function Arith() {
    const [x, setX] = useState<string>("");
    const [y, setY] = useState<string>("");
    // ระบุว่า z เป็นได้ทั้งตัวเลข (number) และข้อความ (string)
    const [z, setZ] = useState<number | string>(0); 
  
    const handleAdd = () => {
        if (x === "" || y === "") return;
        setZ(Number(x) + Number(y));
    };

    const handleSub = () => {
        if (x === "" || y === "") return;
        setZ(Number(x) - Number(y));
    };

    const handleMultiply = () => {
        if (x === "" || y === "") return;
        setZ(Number(x) * Number(y));
    };

    const handleDivide = () => {
        if (x === "" || y === "") return;
        if (Number(y) === 0) {
            setZ("Error (Div by 0)");
            return;
        }
        setZ(Number(x) / Number(y));
    };

    const handleReset = () => {
        setX("");
        setY("");
        setZ(0);
    };

    return (
        <View style={styles.container}>
            
            <View style={styles.resultBox}>
                <Text style={styles.resultText}>Result: {z}</Text>
            </View>
            
            <View>  
                <TextInput 
                    style={styles.input}
                    value={x}
                    onChangeText={setX}
                    placeholder="Enter x"
                    keyboardType="numeric"
                />
                
                <TextInput 
                    style={styles.input}
                    value={y}
                    onChangeText={setY}
                    placeholder="Enter y"
                    keyboardType="numeric"
                />
            </View>
            
            <View style={styles.buttonGroup}> 
                <View style={styles.buttonWrapper}><Button title="Add" onPress={handleAdd} /></View>
                <View style={styles.buttonWrapper}><Button title="Sub" onPress={handleSub} /></View>
                <View style={styles.buttonWrapper}><Button title="Mul" onPress={handleMultiply} /></View>
                <View style={styles.buttonWrapper}><Button title="Div" onPress={handleDivide} /></View>
                <View style={styles.buttonWrapper}><Button title="Reset" onPress={handleReset} color="#EF4444" /></View>
            </View>

        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 40,
        backgroundColor: "#F3F4F6",
        justifyContent: "center",
    },
    resultBox: {
        alignItems: "center",
        marginBottom: 30,
    },
    resultText: {
        fontSize: 32,
        fontWeight: "bold",
        color: "#1F2937",
    },
    input: {
        backgroundColor: "white",
        paddingHorizontal: 20,
        paddingVertical: 15,
        borderRadius: 10,
        fontSize: 18,
        marginBottom: 15, 
        borderWidth: 1,
        borderColor: "#D1D5DB",
    },
    buttonGroup: {
        flexDirection: "row",
        justifyContent: "center",
        flexWrap: "wrap",
        marginTop: 10,
    },
    buttonWrapper: {
        margin: 5,
        minWidth: 70, 
    }
});