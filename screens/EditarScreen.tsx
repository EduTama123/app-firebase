import { Alert, Button, StyleSheet, Text, TextInput, View } from 'react-native'
import React, { useState } from 'react'
import { ref, set, update } from 'firebase/database'
import { db } from '../firebase/Config'

export default function EditarScreen() {

    const [id, setId] = useState("")
    const [titulo, setTitulo] = useState("")
    const [anio, setAnio] = useState(1924)
    const [genero, setGenero] = useState("")

    function editarPelicula() {

        if (id.trim() != "") {
            //const db = getDatabase();
            update(ref(db, 'peliculas/' + id), {
                titulo: titulo,
                creacion: anio,
                genero: genero
            });
            limpiar()
            Alert.alert("EXITO!", "La película se editó correctamente")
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
            <Text style={styles.title}>Editar los datos</Text>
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
            <Button title='Editar' color={'green'} onPress={() => editarPelicula()} />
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
    }
    ,
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        marginBottom: 20
    }
})