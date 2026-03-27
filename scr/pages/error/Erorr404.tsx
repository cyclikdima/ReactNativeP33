import { View } from "react-native";
import { Text } from "react-native";
import Error404Style from "./ui/Error404Style";

export default function Error404() {
    return <View style={Error404Style.pageContainer}>
        <Text style={Error404Style.text}>Error 404</Text>
    </View>
}