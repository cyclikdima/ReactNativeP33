import { View, Text, Pressable, Alert} from "react-native";
import SwipeStyle from "./ui/SwipeStyle";
import { useWindowDimensions } from "react-native";
import { TouchableWithoutFeedback } from "react-native";
import { GestureResponderEvent } from "react-native";
import { ReactNode, useEffect, useRef, useState } from "react";
import { Animated } from "react-native";
import { MoveDirection } from "./model/MoveDirection";
import { Modal } from "react-native";

const minSwipeLength = 30.0;
const minSwipeVelocity = 100.0 / 400.0;

interface IModelButton{
    title: string,
    onPress: () => void,
    style?: Object,
}

interface IModelData {
    title: string,
    message: string,
    buttons?: Array<IModelButton>
}

export default function Swipe() {
    const { width, height } = useWindowDimensions();
    const shortestSide = Math.min(width, height);
    const fieldSize = 0.96 * shortestSide;
    const tileSize = fieldSize / 4.0;
    const [text, setText] = useState<string>("");
    const [field, setField] = useState<Array<number>>([
        1, 2, 3, 0,
        5, 6, 7, 4,
        9, 10, 11, 8,
        13,14,15,12])//Array.from({ length: 16 }, (_, i) => (i) % 16));
    const [difficulty, setDifficulty] = useState<number>(1);
    const continueGame = useRef<boolean>(false);
    const [modalData, setModalData] = useState<IModelData|null>(null);

    const [moving, setMoving] = useState<number | null>(null);
    const translateX = useRef(new Animated.Value(1.0)).current;
    const translateY = useRef(new Animated.Value(1.0)).current;

    const translateDiff = useRef(new Animated.Value(0)).current;
    


    const makeMove = (direction: MoveDirection) => {
        let emptyTitleIndex = field.findIndex(i => i == 0);
        let otherTitleIndex;
        let anim;
        let isX = true;
        switch (direction) {
            case MoveDirection.right:
                otherTitleIndex = emptyTitleIndex % 4 == 3 ? -1 : emptyTitleIndex + 1;
                anim = -tileSize;
                isX = true;
                break;
            case MoveDirection.left:
                otherTitleIndex = emptyTitleIndex % 4 == 0 ? -1 : emptyTitleIndex - 1;
                anim = tileSize;
                isX = true;
                break;
            case MoveDirection.up:
                otherTitleIndex = emptyTitleIndex < 4 ? -1 : emptyTitleIndex - 4;
                anim = tileSize;
                isX = false;
                break;
            case MoveDirection.down:
                otherTitleIndex = emptyTitleIndex > 11 ? -1 : emptyTitleIndex + 4;
                anim = -tileSize;
                isX = false;
                break;
        }
        if (otherTitleIndex == -1) {
            setText("рух неможливий");
            return;
        }
        setTimeout(() => {
            setMoving(otherTitleIndex);
            Animated.timing(isX ? translateX : translateY, {
                toValue: anim,
                duration: 150,
                useNativeDriver: true,
            }).start(() => {
            
                field[emptyTitleIndex] = field[otherTitleIndex];
                field[otherTitleIndex] = 0;
                setField([...field])

                setTimeout(() => {
                    Animated.timing(isX ? translateX : translateY, {
                        toValue: 0,
                        duration: 0,
                        useNativeDriver: true,
                    }).start()
                    setMoving(null);
                }, 0);
            })
        }, 0.2)
    }

    const onSwipeRight = () => makeMove(MoveDirection.right);
    const onSwipeLeft = () => makeMove(MoveDirection.left);
    const onSwipeTop = () => makeMove(MoveDirection.up);
    const onSwipeBottom = () => makeMove(MoveDirection.down);

    const isPortrait = width < height;

    const gameOver = () => { 
        setModalData({
            title: "Victory",
            message: "Good!",
            buttons: [{
                title: "New Game",
                onPress: () => {
                    continueGame.current = false;
                    setField([1, 2, 3, 0,
                        5, 6, 7, 4,
                        9, 10, 11, 8,
                        13, 14, 15, 12]);
                    setDifficulty(1);
                },
                style: SwipeStyle.buttonOpen
            },{
                title: "Cobtinue",
                onPress: () => {
                    if (difficulty < 4) {
                    setDifficulty(difficulty + 1);
                    }
                    else {
                        continueGame.current = true;
                    }
                
                }
            }]
        })
    }
    const gameOverAlert = () => {
        Alert.alert('Victory', 'You win\nStart new game or continue', [{
            text: 'New Game',
            onPress: () => {
                continueGame.current = false;
            },
            style: "cancel",
        }, {
            text: "Continue",
            onPress: () => {
                if (difficulty < 4) {
                    setDifficulty(difficulty + 1);
                }
                else {
                    continueGame.current = true;
                }
                
            }
        }
        ])
    }

    useEffect(() => {
        let vic = true
        for (let i = 0; i < 4 * difficulty; i += 1){
            if (field[i] != (i + 1) % 16) {
                vic = false;
            }
        }
        if (vic && !continueGame.current) {
            gameOver();
        }
    }, [field])


    return <View style={{flexDirection: width < height ? "column" : "row", alignItems: "center",  justifyContent: "space-between"}}>
        <Text>Swipe: {text}</Text>

        <Swipeable
            onSwipeRight={onSwipeRight}
            onSwipeLeft={onSwipeLeft}
            onSwipeTop={onSwipeTop}
            onSwipeBottom={onSwipeBottom}
        >
            <View style={[SwipeStyle.gameField, { width: fieldSize, height: fieldSize, backgroundColor: "#555",}]}>
                {field.map((i, index) => {
                const isMoving = index == moving;
                const isOnPlace = i - 1 == index
                return (
                    <View key={index} style={[SwipeStyle.tileContainer, {width: tileSize, height: tileSize}]}>
                        {i !== 0 && (
                            <Animated.View style={[
                                    SwipeStyle.tile,
                                    isMoving && { transform: [{ translateX }, { translateY }] }
                                ]}>
                                <Text style={isOnPlace ? SwipeStyle.tileTextInPlace : SwipeStyle.tileText}>{i}</Text>
                            </Animated.View>
                        )}
                    </View>
                );
            })}
            </View>
        </Swipeable>
        <View style={[SwipeStyle.difficultyContainer, {
            marginTop: isPortrait ? 40.0 : 0,
            marginLeft: isPortrait ? 0 : 40.0,
        }]}>
            <View style={[SwipeStyle.difficultySelector,
                {
                    flexDirection: isPortrait ? "row" : "column", 
                    height: isPortrait ? tileSize : fieldSize,
                    width: isPortrait ? fieldSize : tileSize,
                }
            ]}>

                <Pressable onPress={() => setDifficulty(1)} style={[difficulty == 1 ? [SwipeStyle.difficultyItemSelected, {backgroundColor: "#191"}] : SwipeStyle.difficultyItem]}>
                    <Text style={SwipeStyle.tileText}>1</Text>
                </Pressable>
                <Pressable onPress={() => setDifficulty(2)} style={[difficulty == 2 ? [SwipeStyle.difficultyItemSelected, {backgroundColor: "#991"}] : SwipeStyle.difficultyItem]}>
                    <Text style={SwipeStyle.tileText}>2</Text>
                </Pressable>
                <Pressable onPress={() => setDifficulty(3)} style={[difficulty == 3 ? [SwipeStyle.difficultyItemSelected, {backgroundColor: "#951"}] : SwipeStyle.difficultyItem]}>
                    <Text style={SwipeStyle.tileText}>3</Text>
                </Pressable>
                <Pressable onPress={() => setDifficulty(4)} style={[difficulty == 4 ? [SwipeStyle.difficultyItemSelected, {backgroundColor: "#911"}] : SwipeStyle.difficultyItem]}>
                    <Text style={SwipeStyle.tileText}>4</Text>
                </Pressable>
            </View>
        </View>    

        <Modal
          animationType="slide"
          transparent={true}
          visible={modalData != null}
          onRequestClose={() => {
              setModalData(null);
          }}>
            <View style={SwipeStyle.centeredView}>
                <View style={SwipeStyle.modalView}>
                    <Text style={SwipeStyle.modalTitle}>{modalData?.title}</Text>
                    <Text style={SwipeStyle.modalText}>{modalData?.message}</Text>
                    {modalData?.buttons 
                        ? modalData.buttons.map(btn => <Pressable
                        style={[SwipeStyle.button, btn.style ?? SwipeStyle.buttonClose]}
                        onPress={() => { setModalData(null), btn.onPress() }}>
                        <Text style={SwipeStyle.textStyle}>{btn.title}</Text>
                    </Pressable>) : <Pressable
                        style={[SwipeStyle.button, SwipeStyle.buttonClose]}
                        onPress={() => setModalData(null)}>
                        <Text style={SwipeStyle.textStyle}>Hide Modal</Text>
                    </Pressable>}
                    
                </View>
            </View>
        </Modal>
    </View>
}

function Swipeable({ onSwipeRight, onSwipeLeft, onSwipeTop, onSwipeBottom, onUrecognize,children }:
    {
        onSwipeRight?: () => void,
        onSwipeLeft?: () => void,
        onSwipeTop?: () => void,
        onSwipeBottom?: () => void,
        onUrecognize?: (reason:string) => void,
        children: ReactNode
    }) {
    const eventBegin = useRef<GestureResponderEvent | null>(null);

    const onGestureBegin = (event: GestureResponderEvent) => {
        eventBegin.current = event;
    };
    function onGestureEnd(event: GestureResponderEvent) {
        const e1 = eventBegin.current

        if (e1) {
            const dx = event.nativeEvent.pageX - e1.nativeEvent.pageX;
            const dy = event.nativeEvent.pageY - e1.nativeEvent.pageY;
            const dt = event.nativeEvent.timestamp - e1.nativeEvent.timestamp;


            const lenX = Math.abs(dx);
            const lenY = Math.abs(dy);
            if (lenX > 2 * lenY) {
                if (lenX < minSwipeLength) {
                    if(onUrecognize) onUrecognize("Horizontal: too short")
                }
                else if (lenX / dt < minSwipeVelocity) {
                    if(onUrecognize) onUrecognize("Horizontal: too slow")
                }
                else if (dx < 0) {
                    if(onSwipeLeft) onSwipeLeft();
                } else {
                    if(onSwipeRight) onSwipeRight();
                }
            }
            else if (lenY > 2 * lenX) {
                if (lenY < minSwipeLength) {
                    if(onUrecognize) onUrecognize("Vertical: too short")
                }
                else if (lenY / dt < minSwipeVelocity) {
                    if(onUrecognize) onUrecognize("Vertical: too slow")
                }
                else if (dy < 0) {
                    if(onSwipeTop) onSwipeTop();
                }
                else {
                    if(onSwipeBottom) onSwipeBottom();
                }
            }
            else {
                if(onUrecognize) onUrecognize("Diagonal");
            }
        }
    }
    return <TouchableWithoutFeedback onPressIn={onGestureBegin} onPressOut={onGestureEnd}>
            {children}
    </TouchableWithoutFeedback>
    
}