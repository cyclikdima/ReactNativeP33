import { Image, View, Text, TouchableOpacity } from "react-native";
import HomeStyle from "./ui/HomeStyle";
import { useContext } from "react";
import { AppContext } from "../../features/context/AppContext";

export default function Home() {
    const { navigate } = useContext(AppContext);
    return <View style={HomeStyle.pageContainer}>
        <TouchableOpacity style={HomeStyle.navItem} onPress={() => navigate({slug: 'calc' })}>
            <Image source={require('../../features/asset/calc.png')} style={HomeStyle.navImage} />
            <Text style={HomeStyle.navText}>калькулятор</Text>
        </TouchableOpacity>
        <TouchableOpacity style={HomeStyle.navItem} onPress={() => navigate({slug: 'rate' })}>
            <Image source={require('../../features/asset/rate.png')} style={HomeStyle.navImage} />
            <Text style={HomeStyle.navText}>курс валют НБУ</Text>
        </TouchableOpacity>
        <TouchableOpacity style={HomeStyle.navItem} onPress={() => navigate({slug: 'anim' })}>
            <Image source={require('../../features/asset/rate.png')} style={HomeStyle.navImage} />
            <Text style={HomeStyle.navText}>анимация</Text>
        </TouchableOpacity>
        <TouchableOpacity style={HomeStyle.navItem} onPress={() => navigate({slug: 'swipe' })}>
            <Image source={require('../../features/asset/swipe.png')} style={HomeStyle.navImage} />
            <Text style={HomeStyle.navText}>свайп</Text>
        </TouchableOpacity>
    </View>
}