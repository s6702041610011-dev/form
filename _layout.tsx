import { Stack } from "expo-router";
import { StyleSheet, View } from "react-native";
import Menu from "./Menu"; // นำเข้า Component เมนูที่เราสร้างไว้

export default function RootLayout() {
  return (
    <View style={styles.container}>
      {/* ส่วนเนื้อหาหลัก ใช้ Stack เพื่อให้ยังคงมี Header แบบเดิม */}
      <View style={styles.content}>
        <Stack />
      </View>

      {/* แถบเมนูด้านล่างสุด */}
      <Menu />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    flex: 1, // ดันให้เนื้อหา Stack กินพื้นที่ด้านบนทั้งหมด และเว้นที่ด้านล่างให้เมนู
  },
});