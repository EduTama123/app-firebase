import { Alert, Button, StyleSheet, Text, TextInput, View } from 'react-native'
import React, { useState } from 'react'
import { ref, set } from 'firebase/database'
import { db } from '../firebase/Config'

export default function GuardarScreen() {

    const [id, setId] = useState("")
    const [titulo, setTitulo] = useState("")
    const [anio, setAnio] = useState(1924)
    const [genero, setGenero] = useState("")

    function guardarPelicula() {

        if (id.trim() != "") {
            //const db = getDatabase();
            set(ref(db, 'peliculas/' + id), {
                titulo: titulo,
                creacion: anio,
                genero: genero
            });
            limpiar()
            Alert.alert("EXITO!", "La película se guardo correctamente")
        } else {
            Alert.alert("ERROR", "El id no puede estar en blanco")
        }
    }

    function limpiar() {
        setId("")
        setTitulo("")
        setAnio(1924)
        setGenero("")
    }

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Guarde los datos</Text>
            <TextInput placeholder='Ingresar ID'
                style={styles.input}
                onChangeText={(texto) => setId(texto)}
                value={id}
            />
            <TextInput placeholder='Ingresar titulo'
                style={styles.input}
                onChangeText={(texto) => setTitulo(texto)}
                value={titulo}
            />
            <TextInput placeholder='Ingresar año'
                style={styles.input}
                onChangeText={(texto) => setAnio(+texto)}
                value={anio.toString()}
            />
            <TextInput placeholder='Ingresar genero'
                style={styles.input}
                onChangeText={(texto) => setGenero(texto)}
                value={genero}
            />
            <Button title='Guardar' onPress={() => guardarPelicula()} />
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