import { Text, useWindowDimensions, View } from "react-native";
import CalcStyle from "./ui/CalcStyle";
import CalcButton from "./ui/CalcButton";
import { CalcButtonTypes } from "./model/CalcButtonTypes";
import { useState } from "react";
import { CalcOperations } from "./model/CalcOperations";
import MemoryButton from "./ui/MemoryButton"
const maxDigits = 20;
const dotSymbol = ",";
const minusSymbol = "\u2212";

interface ICalcState {
    expression: string,
    result: string,
    isNeedClear: boolean,
    operation?: CalcOperations,
    prevArgument?: number,
    onesquare?: number,
    expRes: boolean,
    expTwo: boolean, 
    expressionTwo: string,
};

const initCalcState:ICalcState = {
    expression: "",
    result: "0",
    isNeedClear: true,
    expRes: false,
    expTwo: false,
    expressionTwo: "",
}

export default function Calc() {
    const [calcState, setCalcState] = useState<ICalcState>(initCalcState);

    const {height, width } = useWindowDimensions();

    // #region Functions
    const resToNum = (res:string):number => { 
        return Number(res
            .replace(dotSymbol, '.')
            .replace(minusSymbol, '-')
        );
    };

    const numToRes = (num:number):string => {
        return num.toString()
            .replace('.', dotSymbol)
            .replace('-', minusSymbol);
    };

    const percent = () => {
        const res = resToNum(calcState.result);
        if (!calcState.prevArgument) {
            return;
        }
        let per = calcState.prevArgument * res / 100

        setCalcState({
            ...calcState,
            result: numToRes(per),
            expRes: true,
            expressionTwo: numToRes(per),
            isNeedClear: true,

        });
    }

    const trigOperation = (label: string) => {
        const arg = resToNum(calcState.result);
        let res = 0;

        switch (label) {
            case "sqr":
                res = arg * arg;
                break;
            case "√":
                res = Math.sqrt(arg);
                break;
            case "sin":
                res = Math.sin(arg * Math.PI / 180);
                break;
            case "cos":
                res = Math.cos(arg * Math.PI / 180);
                break;
            case "tan":
                res = Math.tan(arg * Math.PI / 180);
                break;
            case "ctg":
                if (Math.tan(arg * Math.PI / 180) == 0) {
                    res = 0
                }
                else {
                    res = 1 / Math.tan(arg * Math.PI / 180);
                }
                break;
        }
        let part = `${label}(${calcState.result})`;
        let partTwo = `${label}(${calcState.result})`;

        if (calcState.expTwo) {
            part = calcState.expression;
            partTwo = `${label}(${calcState.expressionTwo || calcState.result})`;
        } else {
            part = `${label}(${calcState.expression || calcState.result})`;
            partTwo = calcState.expressionTwo;
        }
        setCalcState({
            ...calcState,
            result: numToRes(res),
            expression: part,
            isNeedClear: true,
            expRes: true,
            expressionTwo: partTwo
        });
    };

    const invClick = () => {
        let arg = resToNum(calcState.result);
        arg = 1.0 / arg;
        setCalcState({...calcState,
            result: numToRes(arg),
            expression: `1 / ${calcState.result} =`,
            isNeedClear: true
        });
    };


    const equelClick = () => {
        if (!calcState.operation) return;

        let newExpression = `${calcState.expression}`
        if (!calcState.expRes) {
            newExpression = `${calcState.expression} ${calcState.result}`
        }
        setCalcState({
            ...calcState,
            expression: newExpression,
            operation: undefined,
            prevArgument: undefined,
            result: numToRes(calcState.operation == CalcOperations.add ? calcState.prevArgument! + resToNum(calcState.result)
                : calcState.operation == CalcOperations.sub ? calcState.prevArgument! - resToNum(calcState.result)
                : calcState.operation == CalcOperations.mul ? calcState.prevArgument! * resToNum(calcState.result)
                : calcState.prevArgument! / resToNum(calcState.result)),
            isNeedClear: true,
            expRes: false,
            expTwo: false,
            expressionTwo: `${calcState.expressionTwo} =`
        });
    }



    const operButtonClick = (oper: CalcOperations, symbol: string) => {
        const rem = calcState.result;

        const newExpression = calcState.expression
            ? `${calcState.expression} ${symbol}`
            : `${rem} ${symbol}`;

        setCalcState({
            ...calcState,
            expression: newExpression,
            prevArgument: resToNum(calcState.result),
            operation: oper,
            isNeedClear: true,
            expRes: false,
            expTwo: true,
        });
    }
    
    
    const clearClick = () => {
        setCalcState(initCalcState);
    };

    const clearEntryClick = () => {
       setCalcState({...calcState,
            result: "0",
       });
    };

    const backspaceClick = () => {
        // відкорегувати на залишок символа "-" (він не повинен залишатись сам)
        let len = calcState.result.length;
        let res = len > 1 ? calcState.result.substring(0, len - 1) : "0";
        if(res == minusSymbol) {
            res = '0';
        }
        setCalcState({...calcState,
            result: res,
       });
    }

    const dotClick = (text:string) => {   // десятична точка: додається в кінець АЛЕ якщо її немає раніше
        if(!calcState.result.includes(text)) {
            setCalcState({
                ...calcState,
                result: calcState.isNeedClear || calcState.expression ? "0" + text : calcState.result + text,
                expression: calcState.isNeedClear ? "" : calcState.expression,
                isNeedClear: false,
            });
        }
    };

    const pmClick = () => {   // зміна знаку: додається "-" до початку числа, якщо його немає, інакше прибирається
        if (calcState.result == '0') return;
        if (calcState.isNeedClear) {
            clearClick();
            return;
        }
        let res = calcState.result.startsWith(minusSymbol)
        ? calcState.result.substring(1)
        : minusSymbol + calcState.result;

        setCalcState({...calcState,
            result: res,
        });
    };

    const digitClick = (text:string) => {
        let res = calcState.result;
        if(res == '0' || calcState.isNeedClear) {
            res = '';
        }
        if(res.length < maxDigits + (res.includes(dotSymbol) ? 1 : 0 ) + (res.includes(minusSymbol) ? 1 : 0)) {
            res += text;
        }
        setCalcState({...calcState,
            result: res,
            isNeedClear: false,
        });
    };


    const formatDisplay = (value: string) => {
        let isNegative = value.startsWith(minusSymbol);
        let num = isNegative ? value.substring(1) : value;

        let parts = num.split(dotSymbol);
        let intPart = parts[0];
        let decimalPart = parts.length > 1 ? dotSymbol + parts[1] : "";

        let result = "";
        let count = 0;

        for (let i = intPart.length - 1; i >= 0; i--) {
            result = intPart[i] + result;
            count++;

            if (count % 3 === 0 && i !== 0) {
                result = " " + result;
            }
        }

        return (isNegative ? minusSymbol : "") + result + decimalPart;
    };
    // #endregion


    const resultFontSize = calcState.result.length <= 11 ? 60.0 : 600.0 / calcState.result.length;



    const PortraitVeiw = () => <View style={CalcStyle.pageContainer}>
        <View style={CalcStyle.displey}>
            <Text style={CalcStyle.pageTitle}>Calculator</Text>
            <Text style={CalcStyle.expression}>{calcState.expression} {calcState.expressionTwo}</Text>
            <Text style={[CalcStyle.result, {fontSize: resultFontSize}]}>{formatDisplay(calcState.result)}</Text>
        </View>

        <View style={CalcStyle.keyboard}>
            <View style={CalcStyle.memoryRow}>
                <MemoryButton text="MC" buttonType="enabled"/>
                <MemoryButton text="MR" buttonType="enabled"/>
                <MemoryButton text="M+" buttonType="disabled"/>
                <MemoryButton text="M-" buttonType="disabled"/>
                <MemoryButton text="MS" buttonType="disabled" />
                <MemoryButton text="M`" buttonType="enabled"/>
            </View>
            <View style={CalcStyle.buttonsRow}>
                <CalcButton text="%" onPress={percent}/>
                <CalcButton text="CE" onPress={clearEntryClick} />
                <CalcButton text="C" onPress={clearClick} />
                <CalcButton text={"\u232B"} onPress={backspaceClick}/>
            </View>
             <View style={CalcStyle.buttonsRow}>
                <CalcButton text={"\u00b9/\u2093"} onPress={invClick}/>
                <CalcButton text={"x\u00b2"} onPress={() => trigOperation("sqr")}/>
                <CalcButton text={"\u00B2\u221ax\u0305"} onPress={() => trigOperation("√")}/>
                <CalcButton text={"\u00F7"} onPress={() => operButtonClick(CalcOperations.div, "\u00F7")} />
            </View>
            <View style={CalcStyle.buttonsRow}>
                <CalcButton text="7" buttonType={CalcButtonTypes.digit} onPress={digitClick} />
                <CalcButton text="8" buttonType={CalcButtonTypes.digit} onPress={digitClick} />
                <CalcButton text="9" buttonType={CalcButtonTypes.digit} onPress={digitClick} />
                <CalcButton text={"\u00D7"} onPress={(fase) => operButtonClick(CalcOperations.mul, "\u00D7")} />
            </View>
            <View style={CalcStyle.buttonsRow}>
                <CalcButton text="4" buttonType={CalcButtonTypes.digit} onPress={digitClick} />
                <CalcButton text="5" buttonType={CalcButtonTypes.digit} onPress={digitClick} />
                <CalcButton text="6" buttonType={CalcButtonTypes.digit} onPress={digitClick} />
                <CalcButton text={"\u2212"} onPress={() => operButtonClick(CalcOperations.sub, "\u2212")} />
            </View>
            <View style={CalcStyle.buttonsRow}>
                <CalcButton text="1" buttonType={CalcButtonTypes.digit} onPress={digitClick} />
                <CalcButton text="2" buttonType={CalcButtonTypes.digit} onPress={digitClick} />
                <CalcButton text="3" buttonType={CalcButtonTypes.digit} onPress={digitClick} />
                <CalcButton text={"\uFF0B"} onPress={() => operButtonClick(CalcOperations.add, "\uFF0B")} /> 
            </View>
             <View style={CalcStyle.buttonsRow}>
                <CalcButton text={"\u207a\u2215\u208b"} buttonType={CalcButtonTypes.digit} onPress={pmClick} />
                <CalcButton text="0" buttonType={CalcButtonTypes.digit} onPress={digitClick} />
                <CalcButton text={dotSymbol} buttonType={CalcButtonTypes.digit} onPress={dotClick}/>
                <CalcButton text={"\uFF1D"} buttonType={CalcButtonTypes.equal} onPress={equelClick}/>
            </View>
        </View>
    </View>;

    const LandscapeView = () => <View style={CalcStyle.pageContainer}>
        <View style={CalcStyle.displeyLand}>
            <View style={CalcStyle.displeyLeftLand}>
                <Text style={CalcStyle.pageTitle}>Calculator</Text>
                <Text style={CalcStyle.expression}>{calcState.expression} {calcState.expressionTwo}</Text>
                <View style={CalcStyle.memoryRow}>
                    <MemoryButton text="MC" buttonType="enabled"/>
                    <MemoryButton text="MR" buttonType="enabled"/>
                    <MemoryButton text="M+" buttonType="disabled"/>
                    <MemoryButton text="M-" buttonType="disabled"/>
                    <MemoryButton text="MS" buttonType="disabled" />
                    <MemoryButton text="M`" buttonType="enabled"/>
                </View>
            </View>
            <Text style={[CalcStyle.result, {fontSize: resultFontSize}]}>{formatDisplay(calcState.result)}</Text>
        </View>

        <View style={CalcStyle.keyboardLand}>
            <View></View>
            <View style={CalcStyle.buttonsRow}>
                <CalcButton text="sin" onPress={() => trigOperation("sin")}/>
                <CalcButton text="%" onPress={percent} />
                <CalcButton text="7" buttonType={CalcButtonTypes.digit} onPress={digitClick} />
                <CalcButton text="8" buttonType={CalcButtonTypes.digit} onPress={digitClick} />
                <CalcButton text="9" buttonType={CalcButtonTypes.digit} onPress={digitClick} />
                <CalcButton text={"\u00F7"} onPress={() => operButtonClick(CalcOperations.div, "\u00F7")} />
                <CalcButton text="C" onPress={clearClick} />
            </View>
            <View style={CalcStyle.buttonsRow}>
                <CalcButton text="cos" onPress={() => trigOperation("cos")}/>
                <CalcButton text={"\u00b9/\u2093"} onPress={invClick}/>
                <CalcButton text="4" buttonType={CalcButtonTypes.digit} onPress={digitClick} />
                <CalcButton text="5" buttonType={CalcButtonTypes.digit} onPress={digitClick} />
                <CalcButton text="6" buttonType={CalcButtonTypes.digit} onPress={digitClick} />
                <CalcButton text={"\u00D7"} onPress={(fase) => operButtonClick(CalcOperations.mul, "\u00D7")} />
                <CalcButton text="CE" onPress={clearEntryClick} />
            </View>
            <View style={CalcStyle.buttonsRow}>
                <CalcButton text="tan" onPress={() => trigOperation("tan")}/>
                <CalcButton text={"x\u00b2"} onPress={() => trigOperation("sqr")}/>
                <CalcButton text="1" buttonType={CalcButtonTypes.digit} onPress={digitClick} />
                <CalcButton text="2" buttonType={CalcButtonTypes.digit} onPress={digitClick} />
                <CalcButton text="3" buttonType={CalcButtonTypes.digit} onPress={digitClick} />
                <CalcButton text={"\u2212"} onPress={() => operButtonClick(CalcOperations.sub, "\u2212")} />
                <CalcButton text={"\u232B"} onPress={backspaceClick}/>
            </View>
            <View style={CalcStyle.buttonsRow}>
                <CalcButton text="ctg" onPress={() => trigOperation("ctg")}/>
                <CalcButton text={"\u00B2\u221ax\u0305"} onPress={() => trigOperation("√")}/>
                <CalcButton text={"\u207a\u2215\u208b"} buttonType={CalcButtonTypes.digit} onPress={pmClick} />
                <CalcButton text="0" buttonType={CalcButtonTypes.digit} onPress={digitClick} />
                <CalcButton text={dotSymbol} buttonType={CalcButtonTypes.digit} onPress={dotClick} />
                <CalcButton text={"\uFF0B"} onPress={() => operButtonClick(CalcOperations.add, "\uFF0B")} /> 
                <CalcButton text={"\uFF1D"} buttonType={CalcButtonTypes.equal} onPress={equelClick} />
                
            </View>
        </View>
    </View>

    return width < height ? PortraitVeiw() : LandscapeView();
}

