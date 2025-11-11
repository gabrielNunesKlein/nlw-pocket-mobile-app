import { StyleSheet } from "react-native";
import { colors, fontFamily } from "@/styles/theme"

export const s = StyleSheet.create({
    conatiner: {
        paddingHorizontal: 32,
        marginBottom: 35
    },
    title: {
        color: colors.gray[500],
        fontFamily: fontFamily.medium,
        marginBottom: 12,
        fontSize: 14
    },
    content: {
        flexDirection: 'row',
        backgroundColor: colors.green.soft,
        paddingHorizontal: 8,
        paddingVertical: 10,
        borderRadius: 8,
        alignItems: "center",
        gap: 16
    },
    code: {
        color: colors.gray[600],
        fontSize: 16,
        fontFamily: fontFamily.semiBold,
        textTransform: "uppercase"
    }
})