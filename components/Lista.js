import React from "react";
import { View, Text, Image, StyleSheet, FlatList, Button } from "react-native";


function Listax(){
    // simular um objeto de dados // array, matriz, vetor, lista
    const produtos = [
        { id:1, nome:"Notebook", fabricante:'Intel', preco:4500.00},
        { id:2, nome:"Notebook", fabricante:'Asus', preco: 3500.00},
        { id:3, nome:"Notebook", fabricante:'Dell', preco:7500.00},
        { id:4, nome:"Notebook", fabricante:'NotChrome', preco:1500.00},
    ]
    return (
        <View style={css.caixa }>
            <Text style={css.lista}> Lista de Produtos</Text>
            <FlatList
            data={produtos}
            renderItem={(item)=>{
                return(
                    <View style={css.itemLista}>
                        <Text>Id: {item.id}</Text>
                        <Text>Nome: {item.nome}</Text>
                        <Text>fabricante: {item.fabricante}</Text>
                        <Text>preco: {item.preco}</Text>
                        <View style={{width:"30%"}}>
                         <Button
                        title="Descrição"
                        onPress={()=>{Alert.alert("Ver")}}
                        />
                        </View>
                        </View>
                       
                )
            }}

            />
        </View>
    )
}

const css = StyleSheet.create(
    {
        "caixa":{
                marginTop: 20, 
                width: '90%'},
                "lista":{
                    backgroundColor:"yellow",
                    height: 50,
                    marginBottom: 10,
                    justifyContent: 'center',
                    alignItems: 'center'
                },
                "itemLista" :{
                    backgroundColor:"#33bbcc",
                    border: '1px solid #000',
                    
                }
    }
)