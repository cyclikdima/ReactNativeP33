import { Keyboard, StyleSheet } from "react-native";
import Colors from "../../../features/config/Colors";

const CalcStyle = StyleSheet.create({
    keyboardLand: {
        flex: 3,
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-around",
        gap: 4.0,
        marginHorizontal: 6.0,
        marginVertical: 3.0
    },
    displeyLand: {
        flex: 1,
        display: "flex",
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
    },
    displeyLeftLand:{
        flex: 1,
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
    },

    displey:{
        flex: 1,
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
    },
    keyboard: {
        flex: 4,
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-around",
        gap: 4.0,
        marginHorizontal: 6.0,
    },
    pageContainer: {
        flex: 1,
        backgroundColor: "#1B2125",
        width: "100%"
    },
    pageTitle: {
        fontWeight: 600,
        color: Colors.primaryTextColor
    },
    
    expression: {
        color: "#afafaf",
        fontSize: 16.0,
        textAlign: "right",
        marginRight: 10.0,
    },
    result: {
        flex: 1,
        color: "#F7FFFF",
        //fontSize: 48.0,
        textAlign: "right",
        marginRight: 10.0,
        marginVertical: 10.0,
    },
    memoryRow: {
        display: "flex",
        flexDirection: "row",
        justifyContent: "space-between",
        gap: 5.0,
        marginHorizontal: 10.0,
        
    },
    buttonsRow: {
        flex: 1,
        display: "flex",
        flexDirection: "row",
        justifyContent: "space-around",
        gap: 4.0,
        
    },

});

export default CalcStyle;