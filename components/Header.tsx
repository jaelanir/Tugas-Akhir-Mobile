import { Ionicons } from '@expo/vector-icons'
import { useRouter } from 'expo-router'
import { FC } from 'react'
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native'
import React from 'react'
import { MaterialCommunityIcons } from '@expo/vector-icons'
import { useThemeColor } from '../constants/color'

interface Props {
    btnBack?: Boolean
}

const Header: FC<Props> = ({ btnBack = false }) => {
    const router = useRouter();
    const textPrimary = useThemeColor('textPrimary');

    return (
        <View style={styles.header}>
            {btnBack && (
                <TouchableOpacity onPress={() => router.back()}>
                    <Ionicons name='arrow-back' color={textPrimary} size={24} />
                </TouchableOpacity>
            )}
            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                <MaterialCommunityIcons name='chef-hat' color={textPrimary} size={28} />
                <Text style={StyleSheet.flatten([styles.title, { color: textPrimary }])}>Recipe-App</Text>
            </View>
        </View>
    )
}

export default Header

const styles = StyleSheet.create({
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 20,
        paddingTop: 16,
        paddingBottom: 8,
        width: '100%',
    },
    title: {
        fontSize: 22,
        fontWeight: '800',
        letterSpacing: 1,
        marginLeft: 10,
    }
})