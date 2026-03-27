import { Image, View, Text, TouchableOpacity, Pressable } from "react-native";
import AnimStyle from "./ui/AnimStyle"
import { useContext, useRef } from "react";
import { Animated } from "react-native";

let fadeOutValue = new Animated.Value(1);

export default function Anim() {
    const fadeOutPress = () => {
        Animated.timing(fadeOutValue, {
            toValue: 0.09,
            useNativeDriver: true,
            duration: 500,
        }).start();
    };
    const blinkValue = useRef(new Animated.Value(1.0)).current;
    const blinkPress = () => {
        Animated.sequence([
            Animated.timing(blinkValue, {
                toValue: 0.0,
                useNativeDriver: true,
                duration: 500,
            }),
            Animated.timing(blinkValue, {
                toValue: 1.0,
                useNativeDriver: true,
                duration: 500,
            })
        ]).start();
    };

    const scaleValue = useRef(new Animated.Value(1.0)).current;
    const scalePress = () => {
        Animated.timing(scaleValue, {
            toValue: 0.8,
            useNativeDriver: true,
            duration: 300,
        }).start();
    };

    const scale2Value = useRef(new Animated.Value(1.0)).current;
    const scale2Press = () => {
        Animated.timing(scale2Value, {
            toValue: 1.5,
            useNativeDriver: true,
            duration: 300,
        }).start();
    };

    const rareValue = useRef(new Animated.Value(1.0)).current;
    const rarePress = () => {
        Animated.sequence([
            Animated.timing(rareValue, {
                toValue: 1.1,
                useNativeDriver: true,
                duration: 300,
            }),
            Animated.timing(rareValue, {
                toValue: 0.9,
                useNativeDriver: true,
                duration: 300,
            }),
            Animated.timing(rareValue, {
                toValue: 1.0,
                useNativeDriver: true,
                duration: 300,
            }),
        ]).start();
    };

    const rot1Value = useRef(new Animated.Value(1.0)).current;

    let isClick = false;
    const rot1Press = () => {
        Animated.sequence([
            Animated.timing(rot1Value, {
                toValue: 1.5,
                duration: 400,
                useNativeDriver: true,
            }),
            Animated.timing(rot1Value, {
                toValue: 1,
                duration: 400,
                useNativeDriver: true,
            }),
        ]).start(() => {
            if (isClick) {
                rot1Press();
            }
        })
    };
 
    const clickRot1Press = () => {
        isClick = isClick ? false : true;
        if (isClick) {
            rot1Press();
        }
       
        
    };

    return <View style={AnimStyle.pageContainer}>
        <Text style={AnimStyle.pageTitle}>Анимацыя</Text>
        <View style={AnimStyle.row}>
            
            <Pressable style={AnimStyle.anim} onPress={fadeOutPress}>
                <Animated.View style={[AnimStyle.block, { opacity: fadeOutValue }]}>
                    <View style={AnimStyle.demo}></View>
                    <Text style={AnimStyle.subtitle}>Прозористь</Text>
                </Animated.View>
            </Pressable>
            <Pressable style={AnimStyle.anim} onPress={blinkPress}>
                <Animated.View style={[AnimStyle.block, { opacity: blinkValue }]}>
                    <View style={AnimStyle.demo}></View>
                    <Text style={AnimStyle.subtitle}>Прозористь</Text>
                </Animated.View>
            </Pressable>
        </View>
        <View style={AnimStyle.row}>
            <Pressable style={AnimStyle.anim} onPress={scalePress}>
                <Animated.View style={[AnimStyle.block,
                    { transform: [{scale: scaleValue}] }]}>
                    <View style={AnimStyle.demo}></View>
                    <Text style={AnimStyle.subtitle}>маштаб</Text>
                </Animated.View>
            </Pressable>
            <Pressable style={AnimStyle.anim} onPress={scale2Press}>
                <Animated.View style={[AnimStyle.block,
                    {
                        transform: [
                            { scaleX: scale2Value },
                            {
                                scaleY: scale2Value.interpolate({
                                    inputRange: [1, 1.5],
                                    outputRange: [1, 1 / 1.5],
                            })}
                        ]
                    }]}>
                    <View style={AnimStyle.demo}></View>
                    <Text style={AnimStyle.subtitle}>маштаб</Text>
                </Animated.View>
            </Pressable>

            
        </View>
        <View style={AnimStyle.row}>
            <Pressable style={AnimStyle.anim} onPress={rarePress}>
                <Animated.View style={[AnimStyle.block,
                    { transform: [{scale: rareValue}] }]}>
                    <View style={AnimStyle.demo}></View>
                    <Text style={AnimStyle.subtitle}>маштаб</Text>
                </Animated.View>
            </Pressable>
            <Pressable style={AnimStyle.anim} onPress={clickRot1Press}>
                <Animated.View style={[AnimStyle.block,
                    {transform: [
                            { scale: rot1Value }]
                    }]}>
                    <View style={AnimStyle.demo}></View>
                    <Text style={AnimStyle.subtitle}>маштаб</Text>
                </Animated.View>
            </Pressable>
        </View>
    </View>
}

/*
keytool -genkey -v -keystore dev_key.keystore -alias  dev_key_alias -keyalg RSA -keysize 2048 -validity 10000'

mv dev_key.keystore /android/app
*/