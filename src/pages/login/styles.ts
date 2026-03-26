import { Dimensions, StyleSheet } from "react-native";
import { themas } from "../../global/themes";

 

export const style = StyleSheet.create({
    container:{// É a caixa branca a maior da tela, plano de fundo.
        flex:1,
        alignItems: `center`,
        justifyContent: `center`,
    },
    boxTop:{// São caixas menores, usadas para imagens, caixa de login e etc.
        height:Dimensions.get('window').height/3,
        width:`100%`,
        //backgroundColor: `red`,
        alignItems: `center`,
        justifyContent: `center`,
    },
    boxMid:{
        height:Dimensions.get('window').height/3,
        width:`100%`,
        paddingHorizontal: 20,
        backgroundColor: themas.colors.lightgray,
        borderRadius:40,
        //paddingHorizontal  margens horizontais.
        //pading margem vertical.

    },
    boxBottom:{
        height:Dimensions.get('window').height/4,
        width:`100%`,
        backgroundColor: `blue`
    },
    logo:{
        height:`90%`,
        width: `90%`

    },
    text:{
        fontWeight:`bold`,
        marginTop:-50, //Distância do texto de margem da boxtop.
        fontSize:20, //Tamanho da fonte
        //height:`100%`,
        //width:`80%`,
        //paddingVertical:-50
    },
    text2:{
    

    },
    titleInput:{
        marginLeft:70,
        color:themas.colors.lightBlue,
        marginTop:28
    },
    BoxInput:{ // estilos caixa 
        width:`100%`,
        height:45,
        borderWidth:1,
        borderRadius:10, //Deixa a borda arredondada para a caixa do input.
        marginTop:10,
        flexDirection:`row`,
        alignItems:`center`,
        borderColor:themas.colors.White
    },
    input:{
        height:40,
        width:`90%`,
        borderRadius:10,
        backgroundColor:themas.colors.lightgray
    },

})