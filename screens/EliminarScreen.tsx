import { Alert, Button, StyleSheet, Text, TextInput, View } from 'react-native'
import React, { useState } from 'react'
import { ref, remove, set } from 'firebase/database';
import { db } from '../firebase/Config';

export default function EliminarScreen() {

    const [id, setid] = useState("")


    function eliminarPelicula() {

        if (id.trim() != "") {
            //const db = getDatabase();
            remove(ref(db, 'peliculas/' + id));
        } else {
            Alert.alert("ERROR", "El id no puede estar en blanco")
        }
    }




    return (
        <View style={styles.container}>
            <Text style={styles.title}>EliminarScreen</Text>
            <TextInput
                placeholder='Ingresa el ID'
                style={styles.input}
                onChangeText={(texto) => setid(texto)}
            />

            <Button title='Eliminar' color={'red'} onPress={() => eliminarPelicula} />
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    input: {
        height: 45,
        width: '90%',
        marginBottom: 15,
        paddingHorizontal: 12,
        backgroundColor: '#fff',
        fontSize: 16,
        borderRadius: 8,
        borderWidth: 1,
        borderColor: '#d1d5db',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.1,
        shadowRadius: 2,
        elevation: 2,
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        marginBottom: 20
    }
})