import { Text, Pressable, PressableProps } from "react-native"
import { s } from "./styles"
import { categoriesIcons } from "@/utils/categories-icons"
import { colors } from '@/styles/theme'

type Props = PressableProps & {
    iconId: string,
    name: string,
    isSelected?: boolean
}

export function Category({ iconId, isSelected = false, name, ...rest }: Props){
    const Icon = categoriesIcons[iconId]
    return (
        <Pressable style={[s.container, isSelected && s.containerSelected]} {...rest}>
            <Icon size={16} color={colors.gray[isSelected ? 100 : 400]} />
            <Text style={[s.name, isSelected && s.nameSeelected]}>{name}</Text>
        </Pressable>
    )
}