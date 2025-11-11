import { Text, View } from "react-native";
import { IconTicket } from "@tabler/icons-react-native";
import { s } from "./styles";
import { colors, fontFamily } from "@/styles/theme"

type Props = {
    code: string
}

export function Coupon({ code }: Props){
    return (
        <View style={s.conatiner}>
            <Text style={s.title}>
                Utilize esse cupo
            </Text>
            <View style={s.content}>
                <IconTicket size={24} color={colors.green.light} />
                <Text style={s.code}>{code}</Text>
            </View>
        </View>
    )
}