import { StyleSheet } from "react-native";
import Colors from "../../../features/config/Colors";

const RateStyle = StyleSheet.create({
    pageContainer: {
        flex: 1,
        display: "flex",
        flexDirection: "column",
        width: "100%",
    },
    pageTitle: {
        color: Colors.primaryTextColor,
        
        fontWeight: 600,
        textAlign: "center",
        fontSize: 20.0,
        marginVertical: 10.0,
    },

    searchInput: {
        backgroundColor: "#333",
        borderRadius: 10,
        borderWidth: 1,
        borderColor: "#777",
        padding: 17,
        width: "90%",
        fontSize: 20.0,
        color: Colors.primaryTextColor,
    },

    rateLine: {
        display: "flex",
        flexDirection: "row",
        alignItems: "center",
        height: 35,
        margin: 3,
        borderRadius: 10,
        borderWidth: 2,
        padding: 3,
        
        
    },

    rateLineOdd: {
        backgroundColor: "#444",
        borderColor: "#333",
    },
    rateLineEven: {
        backgroundColor: "#333",
        borderColor: "#444",
    },
    rateCc: {
        flex: 1,
        fontSize: 20,
        color: Colors.primaryTextColor
    },
    rateTxt: {
        flex: 5,
        fontSize: 16,
        color: Colors.primaryTextColor
        
    },
    rateRate: {
        flex: 2,
        fontSize: 20,
        color: Colors.primaryTextColor
    },

    

});

export default RateStyle;