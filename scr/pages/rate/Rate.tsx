    rate: {}
import { Touchable, TouchableOpacity, View } from "react-native";
import RateStyle from "./ui/RateStyle";
import { Text } from "react-native";
import { useEffect, useState } from "react";
import INbuRate from "../../entities/NbuRate/model/INbuRate";
import NbuRateApi from "../../entities/NbuRate/api/NbuRateApi"
import { ScrollView } from "react-native";
import DatePicker from 'react-native-date-picker'

export default function Rate() {
    const [rates, setRates] = useState<Array<INbuRate>>([]);
    const [date, setDate] = useState<Date>(new Date());
    const [open, setOpen] = useState(false)

    const formatDate = (date: Date) => {
        const y = date.getFullYear();
        const m = String(date.getMonth() + 1).padStart(2, '0');
        const d = String(date.getDate()).padStart(2, '0');
        return `${y}${m}${d}`;
    };


    useEffect(() => {
        const data1 = formatDate(date);
        NbuRateApi.getRatesByDate(data1).then(setRates);
    }, [date])

    return <View style={RateStyle.pageContainer}>
        <View>
            <Text style={RateStyle.pageTitle}>курсивалют НБУ</Text>
            <TouchableOpacity onPress={() => setOpen(true)}>
                <Text style={RateStyle.pageTitle}>{date.toLocaleDateString()}</Text>
            </TouchableOpacity>
        </View>
        <ScrollView>
            {rates.map((rate, i) => <View key={rate.cc} style={[RateStyle.rateLine,
            (i & 1 ? RateStyle.rateLineOdd : RateStyle.rateLineEven)]}>
                <Text style={RateStyle.rateCc}>{rate.cc}</Text>
                <Text style={RateStyle.rateTxt}>{rate.txt}</Text>
                <Text style={RateStyle.rateRate}>{rate.rate}</Text>
            </View>)}
        </ScrollView>
        
        <DatePicker
            modal
            mode="date"
            open={open}
            date={date}
            onConfirm={(date) => {
                setOpen(false)
                setDate(date)
            }}
            onCancel={() => {
            setOpen(false)  
            }}
        />
    </View>
}