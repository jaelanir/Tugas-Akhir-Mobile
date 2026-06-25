import { Link, useLocalSearchParams } from 'expo-router'
import React from 'react'
import { Text, View, StyleSheet } from 'react-native'
import Header from '../../components/Header'
import GradientBackground from '../components/GradientBackground'
import { detailRecipeStyles as styles } from '../constants/Colors'
import { useThemeColor } from '../../constants/color'

const DetailRecipe = () => {
    const { id } = useLocalSearchParams()
    const textPrimary = useThemeColor('textPrimary')
    const primary = useThemeColor('primary')

    return (
        <GradientBackground style={styles.container}>
            <View style={{ flex: 1 }}>
                <Header btnBack={true} />
                <Text style={StyleSheet.flatten([styles.title, { color: textPrimary }])}>Detail Recipe : {id}</Text>
                <Link href="/(tabs)/recipe" style={StyleSheet.flatten([styles.backLink, { color: primary }])}>Kembali</Link>
            </View>
        </GradientBackground>
    )
}

export default DetailRecipe