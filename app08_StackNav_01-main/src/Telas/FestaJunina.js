import React from "react";
import { View, Text, Image, ScrollView } from "react-native";
import { estilos } from "../styleSheet/estilos";

function FestaJunina() {
  let img1 = require("../img/fig04.png");
  let img2 = require("../img/fig05.png");
  let autor = "Luiz Fernando Corcini";
  let data = "2024";

  return (
    <View style={estilos.Tela_FestaJunina_fundo}>
      <View style={estilos.Tela_FestaJunina_Area}>
        <View style={estilos.Tela_Tema_Cab}>
          <Image source={img1} style={estilos.Tela_Tema_ImagemCab} />
          <View>
            <Text style={estilos.Tela_FestaJunina_Nome}>FESTA JUNINA</Text>
            <Text style={estilos.Tela_Tema_Titulo}>Curiosidades</Text>
          </View>
        </View>

        <ScrollView style={estilos.Tela_Tema_Corpo}>
          <Text style={estilos.Tela_FestaJunina_SubTitulo}>Introducao:</Text>
          <Text style={estilos.Tela_Tema_Texto}>
            Festas juninas no Brasil, tambem conhecidas como festas de Sao
            Joao por celebrarem a natividade de Sao Joao Batista, sao as
            comemoracoes anuais brasileiras adaptadas do solsticio de verao
            europeu que ocorre no meio do inverno do hemisferio sul.
          </Text>

          <Text style={estilos.Tela_FestaJunina_SubTitulo}>Origens</Text>
          <Text style={estilos.Tela_Tema_Texto}>
            A origem da festa junina e paga, ou seja, e contraria a doutrina
            crista, porque as festas que deram origem as festas juninas
            homenageavam os deuses da natureza e da fertilidade e pediam
            fartura nas safras.
          </Text>

          <Text style={estilos.Tela_FestaJunina_Destaque}>
            Qual e o significado da festa de Sao Joao?
          </Text>
          <Image source={img2} style={estilos.Tela_Tema_ImagemTexto} />
          <Text style={estilos.Tela_Tema_Texto}>
            As festas do mes de junho fazem referencia a tres santos: Santo
            Antonio, Sao Joao e Sao Pedro. A festa de Sao Joao, no dia 24,
            comemora o nascimento de Joao Batista.
          </Text>
        </ScrollView>

        <View style={estilos.Tela_Tema_Rodape}>
          <Text style={estilos.Texto_Rodape}>{autor}</Text>
          <Text style={estilos.Texto_Rodape}>{data}</Text>
        </View>
      </View>
    </View>
  );
}

export default FestaJunina;
