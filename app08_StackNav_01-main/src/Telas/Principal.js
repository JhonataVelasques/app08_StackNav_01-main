import React from "react";
import { View, Text, Image, TouchableOpacity } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { estilos } from "../styleSheet/estilos";

function Principal() {
  let img1 = require("../img/fig01.png");
  let autor = "New Cleiton";
  let data = "2026";

  const nav = useNavigation();

  function acessaTela(Tela) {
    if (Tela == "C") nav.navigate("Carnaval");
    else if (Tela == "J") nav.navigate("FestaJunina");
    else if (Tela == "H") nav.navigate("Halloween");
  }

  return (
    <View style={estilos.Tela_Principal_fundo}>
      <View style={estilos.Tela_Principal_Cab}>
        <Text style={estilos.Tela_Principal_SubTitulo1}>Tela Principal</Text>
        <Text style={estilos.Tela_Principal_Titulo}>Stack Navigation</Text>
        <Image source={img1} style={estilos.Tela_Principal_Imagem} />
      </View>

      <View style={estilos.Tela_Principal_Corpo}>
        <Text style={estilos.Tela_Principal_SubTitulo3}>Curiosidades</Text>

        <TouchableOpacity
          style={estilos.Tela_Principal_Botoes}
          onPress={() => acessaTela("C")}
        >
          <Text style={estilos.Tela_Principal_TextoBotao}>Carnaval</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={estilos.Tela_Principal_Botoes}
          onPress={() => acessaTela("J")}
        >
          <Text style={estilos.Tela_Principal_TextoBotao}>Festa Junina</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={estilos.Tela_Principal_Botoes}
          onPress={() => acessaTela("H")}
        >
          <Text style={estilos.Tela_Principal_TextoBotao}>Halloween</Text>
        </TouchableOpacity>
      </View>

      <View style={estilos.Tela_Principal_Rodape}>
        <Text style={estilos.Texto_Rodape}>{autor}</Text>
        <Text style={estilos.Texto_Rodape}>{data}</Text>
      </View>
    </View>
  );
}

export default Principal;
