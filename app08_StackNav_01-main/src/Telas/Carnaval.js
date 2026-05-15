import React from "react";
import { View, Text, Image, ScrollView } from "react-native";
import { estilos } from "../styleSheet/estilos";

function Carnaval() {
  let img1 = require("../img/fig02.png");
  let img2 = require("../img/fig03.png");
  let autor = "Luiz Fernando Corcini";
  let data = "2024";

  return (
    <View style={estilos.Tela_Carnaval_fundo}>
      <View style={estilos.Tela_Carnaval_Area}>
        <View style={estilos.Tela_Tema_Cab}>
          <Image source={img1} style={estilos.Tela_Tema_ImagemCab} />
          <View>
            <Text style={estilos.Tela_Carnaval_Nome}>CARNAVAL</Text>
            <Text style={estilos.Tela_Tema_Titulo}>Curiosidades</Text>
          </View>
        </View>

        <ScrollView style={estilos.Tela_Tema_Corpo}>
          <Text style={estilos.Tela_Carnaval_SubTitulo}>Introducao:</Text>
          <Text style={estilos.Tela_Tema_Texto}>
            O carnaval brasileiro e muito mais do que uma simples festa; e uma
            expressao cultural que impulsiona a economia e o turismo do pais.
            Com seu poder de atrair turistas de todo o mundo e gerar empregos e
            receita, o carnaval se tornou uma peca fundamental no cenario
            economico brasileiro.
          </Text>

          <Text style={estilos.Tela_Carnaval_Destaque}>
            Mas, engana-se quem pensa que o carnaval e uma festa que teve
            origem no Brasil.
          </Text>

          <Text style={estilos.Tela_Carnaval_SubTitulo}>Origens</Text>
          <Text style={estilos.Tela_Tema_Texto}>
            Para dar inicio as controversias, encontramos relatos de
            especialistas que associam os ritos carnavalescos a dez mil anos
            antes de Cristo. Conforme alguns estudiosos, a grande celebracao era
            relacionada aos louvores dos antigos povos para boas colheitas
            agrarias.
          </Text>

          <Text style={estilos.Tela_Carnaval_SubTitulo}>
            Curiosidades: Egito
          </Text>
          <Image source={img2} style={estilos.Tela_Tema_ImagemTexto} />
          <Text style={estilos.Tela_Tema_Texto}>
            Entre piramides e esfinges, a origem do Carnaval pode ser associada
            a antigos rituais e celebracoes populares.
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

export default Carnaval;
