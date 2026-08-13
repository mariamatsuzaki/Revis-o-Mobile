import { Text, View, StyleSheet, Pressable } from "react-native"; //importa +as funções
import {router} from "expo-router"; //importa o router

export default function login() { //criação da função login

 function entrar(){ //função entrar
  router.navigate("/home"); //ser direcionado para home
 }
 return(
  <View>
   <Pressable onPress={entrar}> //pressionar o botão
    <Text>Entrar</Text> //exibe um texto
   </Pressable>
  </View>
 );
 }


