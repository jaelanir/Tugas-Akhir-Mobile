import { Link } from "expo-router"
import { Dimensions, Image, StyleSheet, Text, View } from "react-native"
import BounceButton from "../../src/components/BounceButton"
import { useThemeColor, useCardStyle } from "../../constants/color"

interface Props {
    id: number
    name: string
    cookTimeMinutes: number
    image: string
}

const { width } = Dimensions.get('window')
const cardWidth = (width - 48) / 2

const RecipeItem = ({ id, name, cookTimeMinutes, image }: Props) => {
    const cardColor = useThemeColor('card');
    const textColor = useThemeColor('textPrimary');
    const subtextColor = useThemeColor('textSecondary');
    const shadowColor = useThemeColor('shadow');
    const cardStyle = useCardStyle();

    return (
        <Link href={`/recipe/${id}`} asChild>
            <BounceButton 
                style={StyleSheet.flatten([
                    styles.container, 
                    cardStyle,
                    { overflow: 'hidden', padding: 0 }
                ])}
            >
                <View style={styles.imageContainer}>
                    <Image source={{ uri: image }} style={styles.image} />
                </View>
                <View style={styles.content}>
                    <Text style={[styles.name, { color: textColor }]} numberOfLines={2}>{name}</Text>
                    <Text style={[styles.time, { color: subtextColor }]}>{cookTimeMinutes} Minutes</Text>
                </View>
            </BounceButton>
        </Link>
    )
}

export default RecipeItem

const styles = StyleSheet.create({
    image: {
        width: "100%",
        height: "100%",
    },
    imageContainer: {
        height: 140,
    },
    container: {
        width: cardWidth,
        borderRadius: 16,
        marginBottom: 16,
        elevation: 6,
        shadowOffset: { width: 0, height: 6 },
        shadowOpacity: 0.15,
        shadowRadius: 10,
        overflow: "hidden",
    },
    content: {
        padding: 12,
    },
    name: {
        fontSize: 15,
        fontWeight: '700',
        marginBottom: 6,
        lineHeight: 20,
    },
    time: {
        fontSize: 13,
        fontWeight: '500',
    },
})
