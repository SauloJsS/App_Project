import React from "react";

import {
    Text,
    View,
    Image,
    TextInput
} from "react-native";
import { style } from "./styles"; // importar as mudanças de desing feitas no arquivo style
import Logo from "../../assets/logo.png";
import Fundo from "../../assets/fundo.png";
import {Fontisto} from "@expo/vector-icons";
import { themas } from "../../global/themes";
export default function Login (){
    return (
        <View style={style.container}>
            <View style={style.boxTop}> 
                <Image
                    source={Logo}
                    style={style.logo}
                    resizeMode="contain"
                />
                <Text style={style.text}> Ajude a monitorar nossos rios</Text>
                <Text style={style.text2}>Tenha um papel ativo na preservação da qualidade das águas.</Text>
            </View>
            <View style={style.boxMid}>
                <Text style={style.titleInput}>E-mail</Text>
                <View style={style.BoxInput}>
                    <TextInput 
                        style={style.input}
                    /> 
                    <Fontisto
                        name="email"
                         size={20}
                         color={themas.colors.lightBlue}
                    />
                </View>
                <Text style={style.titleInput}>Senha</Text>
                <View style={style.BoxInput}>
                    <TextInput
                        style={style.input}
                    /> 
                    <Fontisto
                        name="locked"
                         size={20}
                         color={themas.colors.lightBlue}
                    />
                </View>
            </View>
            <View style={style.boxBottom}>
            </View>
        </View>
    )
}
