import { StyleSheet } from "react-native";
import Colors from "../../../features/config/Colors";

const SwipeStyle = StyleSheet.create({
    pageContainer: {
        alignItems: "center",
    },
    gameField: {
        backgroundColor: "#555",
        display: "flex",
        flexDirection: "row",
        flexWrap: "wrap",
    },
    tileContainer: {
        alignItems: "stretch",
        justifyContent: "space-between"
    },
    tile: {
        flex: 1,
        backgroundColor: "#444",
        alignItems: "center",
        justifyContent: "center",
        margin: 2.0,
    },
    tileText: {
        color: Colors.primaryTextColor,
        fontSize: 30.0,
    },
    tileTextInPlace: {
        color: Colors.successTextColor,
        fontSize: 30.0,
    },

    difficultyContainer: {
        marginVertical: 10.0,  
    },
    difficultySelector: {
        backgroundColor: "#555",
    },
    difficultyItem: {
        flex: 1,
        alignItems: "center",
        justifyContent: "center",
    },
    difficultyItemSelected: {
        flex: 1,
        backgroundColor: "#444",
        alignItems: "center",
        justifyContent: "center",
        color: "#000"
    },
    centeredView: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    modalView: {
        height: 400.0,
        width: 300.0,
        margin: 20,
        backgroundColor: '#333',
        borderRadius: 20,
        padding: 35,
        alignItems: 'center',
        shadowColor: '#333',
        shadowOffset: {
        width: 0,
        height: 2,
        },
        shadowOpacity: 0.25,
        shadowRadius: 4,
        elevation: 5,
    },
    button: {
        borderRadius: 20,
        padding: 10,
        elevation: 2,
        width: "100%",
        height: 60,
        margin: 10,
        
    },
    buttonOpen: {
        backgroundColor: '#F194FF',
        
    },
    buttonClose: {
        backgroundColor: '#2196F3',
    },
    textStyle: {
        color: 'white',
        fontWeight: 'bold',
        textAlign: 'center',
        fontSize: 25,
    },
    modalText: {
        color: "#fff",
        fontSize: 50,
        marginBottom: 15,
        textAlign: 'center',
    },
    modalTitle: {
        color: "#fff",
        fontSize: 50,
        marginBottom: 10,
        textAlign: 'center',
        fontWeight: "bold",
    },
});

export default SwipeStyle;