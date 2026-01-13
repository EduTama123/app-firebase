import { Button, Image, Modal, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React, { useState } from 'react'

export default function Card(props: any) {
    //console.log(props.pelicula.enlaces.image);

    //useState para controlar el estado del modal
    const [verModal, setverModal] = useState(false)

    return (
        <View style={styles.container}>
            <Text style={styles.tittle}>{props.pelicula.titulo}</Text>
            <Text style={styles.tittle}>{props.pelicula.creacion}</Text>
            <Text style={styles.tittle}>{props.pelicula.genero}</Text>
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        backgroundColor: "#a0e7f7",
        height: 95,
        margin: 5,
        alignItems: 'center',
        borderRadius: 15,
        padding: 10
    },
    tittle: {
        fontSize: 18,
        fontWeight: 'bold',
        textAlign: 'center',
    }
})