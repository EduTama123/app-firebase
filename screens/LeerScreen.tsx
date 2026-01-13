import { FlatList, StyleSheet, Text, View } from 'react-native'
import React, { useEffect, useState } from 'react'
import { ref, onValue } from "firebase/database";
import { db } from '../firebase/Config';
import Card from '../components/Card';

export default function LeerScreen() {
    //funcion useEstate para la coleccion
    const [peliculas, setpeliculas] = useState([]);
    //funcion useEfect para leer la coleccion
    useEffect(() => {
        leerPelicula()
    }, [])

    //funcion para leer la coleccion de peliculas por el atributo id
    function leerPelicula() {
        const starCountRef = ref(db, 'peliculas/');
        onValue(starCountRef, (snapshot) => {
            const data = snapshot.val();

            let arrayData: any = Object.keys(data).map(id => ({
                id, ...data[id]
            }))
            setpeliculas(arrayData);
            //console.log(peliculas);
        });
    }


    return (
        <View style={styles.container}>
            <Text style={styles.title}>LeerScreen</Text>
            <FlatList
                data={peliculas}
                renderItem={({ item }) =>
                    <Card pelicula={item} />
                }
            />
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        marginBottom: 5,
        marginTop: 5
    }
})