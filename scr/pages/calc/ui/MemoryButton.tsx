import { TouchableOpacity } from "react-native";
import { StyleSheet } from "react-native";
import { Text } from "react-native";
import { MemoryButtonTypes } from "../model/MemoryButtonTypes" 
export default function CalcButton({ buttonType, text }:
    { buttonType?: MemoryButtonTypes, text: string }
) {
    
    const textStyle =
        buttonType == MemoryButtonTypes.disabled
            ? MemoryButtonStyle.disabledText
            : MemoryButtonStyle.enabledText;
    
    return <TouchableOpacity style={MemoryButtonStyle.container}>
        <Text style={[MemoryButtonStyle.text, textStyle]}>{text}</Text>
    </TouchableOpacity>;
}

const MemoryButtonStyle = StyleSheet.create({
    container: {
        borderRadius: 5.0,
        flex: 1,
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        padding: 5.0,
        
    },
    text: {
        fontSize: 18.0,
    },
    disabledText: {
        color: "#D3DBE2",
    },
    enabledText: {
        color: "#828282",
    },
});