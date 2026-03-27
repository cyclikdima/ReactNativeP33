import { StyleSheet } from "react-native";
import Colors from "../../features/config/Colors";

const AppContentStyle = StyleSheet.create({
    
    container: {
        flex: 1,
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        width: "100%",
    },
    topBar: {
        backgroundColor: "#333",
        height: 50.0,
        width: "100%",
        display: "flex",
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
    },
    topBarBack: {
        fontSize: 42.0,
        color: Colors.primaryTextColor,
        marginLeft: 10.0,
        marginTop: -10.0,
    },
    topBarIcon: {
        height: 42.0,
        marginHorizontal: 10.0,
        width: 42.0,
    },
    topBarTitle: {
        color: Colors.primaryTextColor,
        flex: 1,
        fontSize: 16.0,
        fontWeight: 700,
        textAlign: "center",
    },



    pageWidget: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
    },
    productsRow: {
        width: "100%",
        flexDirection: "row",
        justifyContent: "space-evenly",
        marginBottom: 20,
    },
    boxProduct: {
        height: 200,
        width: 180,
        backgroundColor: "#ddd"
    },
    productImage: {
        width: "100%",
        height: "80%",
        backgroundColor: "#222"
    },
    productTitle: {
        flex: 1,
        fontSize: 15.0,
        fontWeight: 700,
        textAlign: "center",
    },
    text: {
        color: Colors.primaryTextColor
    },




    bottomBar: {
        backgroundColor: "#333",
        height: 60.0,
        width: "100%",
        display: "flex",
        flexDirection: "row",
        justifyContent: "space-evenly",
        alignItems: "center",
    },
    bottomBarIcon: {
        tintColor: "#bbb",
        height: 42.0,
        width: 42.0,
    }
})

export default AppContentStyle;