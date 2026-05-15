import React from "react";
import { View, Text, Image, ScrollView } from "react-native";
import { estilos } from "../styleSheet/estilos";

function Halloween() {
  let img1 = require("../img/fig06.png");
  let img2 = require("../img/fig07.png");
  let img3 = require("../img/fig08.png");
  let autor = "Luiz Fernando Corcini";
  let data = "2024";

  return (
    <View style={estilos.Tela_Halloween_fundo}>
      <View style={estilos.Tela_Halloween_Area}>
        <View style={estilos.Tela_Tema_Cab}>
          <Image source={img1} style={estilos.Tela_Tema_ImagemCab} />
          <View>
            <Text style={estilos.Tela_Halloween_Nome}>HALLOWEEN</Text>
            <Text style={estilos.Tela_Tema_Titulo}>Curiosidades</Text>
          </View>
        </View>

        <ScrollView style={estilos.Tela_Tema_Corpo}>
          <Text style={estilos.Tela_Halloween_SubTitulo}>Introducao:</Text>
          <Text style={estilos.Tela_Tema_Texto}>
            O significado de Halloween esta relacionado ao sentido da propria
            data em si. De acordo com Tupa Guerra, o nome teria vindo da
            expressao All Hallows Eve, que, em traducao direta, significa a
            vespera de todos os santos.
          </Text>

          <Text style={estilos.Tela_Halloween_SubTitulo}>Origens</Text>
          <Image source={img2} style={estilos.Tela_Tema_ImagemFaixa} />
          <Text style={estilos.Tela_Tema_Texto}>
            Os historiadores apontam que a provavel origem do Halloween tenha
            sido um festival praticado pelos celtas chamado Samhain.
          </Text>

          <View style={estilos.Tela_Halloween_LinhaImagem}>
            <Image source={img3} style={estilos.Tela_Halloween_ImagemMenor} />
            <Text style={estilos.Tela_Halloween_Destaque}>
              Curiosidades: Bruxas
            </Text>
          </View>

          <Text style={estilos.Tela_Tema_Texto}>
            Bruxas sempre aparecem como simbolo do Halloween. Pesquisas mostram
            que, antigamente, eram associadas a historias e tradicoes populares.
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

export default Halloween;
