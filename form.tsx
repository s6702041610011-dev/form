import { useState } from "react";
import { SafeAreaView, ScrollView, StyleSheet, Switch, Text, TextInput, View } from "react-native";
import { Dropdown } from "react-native-element-dropdown";
import { RadioButton } from "react-native-paper";

export default function Form() {
    const depts = [
        { label: 'Please Select Department', value: '', index: 0 },
        { label: 'Civil Engineering', value: 'CE', index: 1 },
        { label: 'Computer Education', value: 'CED', index: 2 },
        { label: 'Electrical Engineering', value: 'EE', index: 3 },
        { label: 'Mechanical Engineering', value: 'ME', index: 4 },
    ];
    
    const [data, setData] = useState({
        name: "",
        gender: 'Male', 
        dept: '',
        comment: '',
        isAgree: false,
    });

    return (
        <SafeAreaView style={styles.safeArea}>
            <ScrollView contentContainerStyle={styles.container}>
                
                {/* หัวข้อฟอร์มแบบน่ารัก */}
                <Text style={styles.headerText}>My Profile</Text>

                {/* ส่วนแสดงผลข้อมูล - กล่องพาสเทล */}
                <View style={styles.displayCard}>
                    <Text style={styles.displayTitle}>SUMMARY</Text>
                    <View style={styles.divider} />
                    <Text style={styles.displayText}><Text style={styles.displayLabel}>NAME:</Text> {data.name || '---'} </Text>
                    <Text style={styles.displayText}><Text style={styles.displayLabel}>GENDER:</Text> {data.gender || '---'}</Text>
                    <Text style={styles.displayText}><Text style={styles.displayLabel}>DEPT:</Text> {data.dept || '---'}</Text>
                    <Text style={styles.displayText}><Text style={styles.displayLabel}>COMMENT:</Text> {data.comment || '---'}</Text>
                    <Text style={styles.displayText}><Text style={styles.displayLabel}>AGREE:</Text> {data.isAgree ? 'YES' : 'NO'}</Text>
                </View>

                {/* ส่วนกรอกชื่อ */}
                <View style={styles.inputGroup}>
                    <Text style={styles.label}>Name</Text>
                    <TextInput 
                        style={styles.input}
                        value={data.name}
                        onChangeText={(text) => setData({ ...data, name: text })}
                        placeholder='Enter Your Name' 
                        placeholderTextColor="#BDBDBD" 
                    />
                </View>

                {/* ส่วนเลือกเพศ */}
                <View style={styles.inputGroup}>
                    <Text style={styles.label}>Gender</Text>
                    <RadioButton.Group 
                        value={data.gender}
                        onValueChange={value => setData({ ...data, gender: value })}
                    >
                        <View style={styles.radioContainer}>
                            <View style={styles.radioItem}>
                                <RadioButton value="Male" color="#A0C4FF" uncheckedColor="#D3D3D3" />
                                <Text style={styles.radioText}>Male</Text>
                            </View>
                            <View style={styles.radioItem}>
                                <RadioButton value="Female" color="#FFADAD" uncheckedColor="#D3D3D3" />
                                <Text style={styles.radioText}>Female</Text>
                            </View>
                        </View>
                    </RadioButton.Group>
                </View>

                {/* ส่วนเลือกแผนก */}
                <View style={styles.inputGroup}>
                    <Text style={styles.label}>Department</Text>
                    <Dropdown 
                        style={styles.dropdown}
                        placeholderStyle={styles.dropdownPlaceholder}
                        selectedTextStyle={styles.dropdownSelectedText}
                        itemTextStyle={styles.dropdownItemText}
                        containerStyle={styles.dropdownContainerList}
                        activeColor="#FFF0F5" 
                        data={depts}
                        maxHeight={300}
                        labelField="label"
                        valueField="value"
                        placeholder="Select Department"
                        onChange={item => setData({ ...data, dept: item.value })}
                        value={data.dept}
                    />
                </View>

                {/* ส่วนกรอกความคิดเห็น */}
                <View style={styles.inputGroup}>
                    <Text style={styles.label}>Comment</Text>
                    <TextInput 
                        style={styles.comment}
                        multiline
                        value={data.comment}
                        onChangeText={(text) => setData({ ...data, comment: text })}
                        placeholder='Enter Your Comment' 
                        placeholderTextColor="#BDBDBD"
                    />
                </View>

                {/* ส่วนยืนยัน */}
                <View style={styles.switchContainer}>
                    <Text style={styles.switchLabel}>Do you agree?</Text>
                    <Switch 
                        trackColor={{ true: '#BDB2FF', false: '#EAEAEA' }}
                        thumbColor={data.isAgree ? '#FFFFFF' : '#FFFFFF'}
                        value={data.isAgree}
                        onValueChange={(value) => setData({ ...data, isAgree: value })} 
                    />
                </View>
                
            </ScrollView>
        </SafeAreaView>
    );
}

// ตกแต่งโทนพาสเทล
const styles = StyleSheet.create({
    safeArea: {
        flex: 1,
        backgroundColor: '#FFF5F6', // พื้นหลังสีชมพูพาสเทลอ่อนมากๆ
    },
    container: {
        flexGrow: 1,
        paddingHorizontal: 25,
        paddingVertical: 30,
    },
    headerText: {
        fontSize: 32,
        fontWeight: 'bold',
        color: '#FFADAD', // สีชมพูพีช
        textAlign: 'center',
        marginBottom: 25,
        textShadowColor: '#FFE5E5',
        textShadowOffset: { width: 1, height: 1 },
        textShadowRadius: 3,
    },
    displayCard: {
        backgroundColor: '#FFFFFF',
        padding: 25,
        borderRadius: 20,
        borderWidth: 2,
        borderColor: '#A0C4FF', // ขอบสีฟ้าพาสเทล
        marginBottom: 35,
        // เงาแบบนุ่มๆ
        shadowColor: '#A0C4FF',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.2,
        shadowRadius: 10,
        elevation: 3, 
    },
    displayTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#A0C4FF',
        textAlign: 'center',
        letterSpacing: 2,
    },
    divider: {
        height: 1,
        backgroundColor: '#E4F1FF',
        marginVertical: 15,
    },
    displayLabel: {
        color: '#BDB2FF', // สีม่วงพาสเทล
        fontWeight: 'bold',
    },
    displayText: {
        color: '#666666', // สีเทาเข้มให้อ่านง่าย
        fontSize: 16,
        marginBottom: 8,
    },
    inputGroup: {
        marginBottom: 25,
    },
    label: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#FFB5A7', 
        marginBottom: 10,
    },
    input: {
        height: 55,
        backgroundColor: '#FFFFFF',
        borderWidth: 2,
        borderColor: '#FFD6A5', // ขอบสีส้ม/เหลืองพาสเทล
        borderRadius: 15,
        paddingHorizontal: 20,
        color: '#555555',
        fontSize: 16,
        shadowColor: '#FFD6A5',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 5,
        elevation: 2,
    },
    radioContainer: {
        flexDirection: 'row',
        justifyContent: 'space-around',
        backgroundColor: '#FFFFFF',
        padding: 10,
        borderRadius: 15,
        borderWidth: 2,
        borderColor: '#FFD6A5',
    },
    radioItem: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    radioText: {
        color: '#555555',
        fontSize: 16,
        marginLeft: 5,
    },
    dropdown: {
        height: 55,
        backgroundColor: '#FFFFFF',
        borderWidth: 2,
        borderColor: '#FFD6A5',
        borderRadius: 15,
        paddingHorizontal: 20,
    },
    dropdownPlaceholder: {
        color: '#BDBDBD',
    },
    dropdownSelectedText: {
        color: '#555555',
        fontSize: 16,
    },
    dropdownContainerList: {
        backgroundColor: '#FFFFFF',
        borderColor: '#FFD6A5',
        borderWidth: 1,
        borderRadius: 10,
    },
    dropdownItemText: {
        color: '#555555',
    },
    comment: {
        height: 120,
        backgroundColor: '#FFFFFF',
        borderWidth: 2,
        borderColor: '#FFD6A5',
        borderRadius: 15,
        paddingHorizontal: 20,
        paddingTop: 15,
        color: '#555555',
        fontSize: 16,
        textAlignVertical: 'top',
    },
    switchContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        backgroundColor: '#FFFFFF',
        padding: 20,
        borderRadius: 15,
        borderWidth: 2,
        borderColor: '#BDB2FF', // ขอบสีม่วงพาสเทล
        marginBottom: 40,
        shadowColor: '#BDB2FF',
        shadowOffset: { width: 0, height: 3 },
        shadowOpacity: 0.15,
        shadowRadius: 8,
        elevation: 2,
    },
    switchLabel: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#BDB2FF',
    }
});