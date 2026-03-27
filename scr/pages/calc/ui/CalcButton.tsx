import { TouchableOpacity } from "react-native";
import { StyleSheet } from "react-native";
import { Text } from "react-native";
import { CalcButtonTypes } from "../model/CalcButtonTypes" 
export default function CalcButton({ buttonType, text, onPress }:
    { buttonType?: CalcButtonTypes, text: string, onPress?: (text:string) => void }
) {
    const containerStyle =
        buttonType == CalcButtonTypes.digit ? CalcButtonStyle.digitContainer
        : buttonType == CalcButtonTypes.equal ? CalcButtonStyle.equalConttainer
        : CalcButtonStyle.funcContainer;
    
    const textStyle =
        buttonType == CalcButtonTypes.digit ? CalcButtonStyle.digitText
        : buttonType == CalcButtonTypes.equal ? CalcButtonStyle.equalText
        : CalcButtonStyle.funcText;
    
    return <TouchableOpacity style={[CalcButtonStyle.container, containerStyle]}
        onPress={() => { if (onPress) onPress(text) }}>
        <Text style={[CalcButtonStyle.text, textStyle]}>{text}</Text>
    </TouchableOpacity>;
}

const CalcButtonStyle = StyleSheet.create({
    container: {
        backgroundColor: "#2C333E",
        borderRadius: 5.0,
        flex: 1,
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        
    },
    digitContainer: {
        backgroundColor: "#353A4E",
    },
    funcContainer: {
        backgroundColor: "#2C333E",
    },
    equalConttainer: {
        backgroundColor: "#45b2e8",
    },
    text: {
        fontSize: 28.0,
    },
    digitText: {
        color: "#D3DBE2",
    },
    funcText: {
        color: "#AAA",
    },
    equalText: {
         color: "#222",
    }
});