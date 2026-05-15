import { StyleSheet } from "react-native";

const estilos = StyleSheet.create({
  Tela_Principal_fundo: {
    flex: 1,
    backgroundColor: "#d9d9d9",
    alignItems: "center",
    paddingTop: 10,
  },
  Tela_Principal_Cab: {
    width: "88%",
    flex: 5,
    backgroundColor: "#ffffff",
    alignItems: "center",
    justifyContent: "center",
    borderTopLeftRadius: 18,
    borderTopRightRadius: 18,
  },
  Tela_Principal_Corpo: {
    width: "88%",
    flex: 3,
    backgroundColor: "#ffffff",
    alignItems: "center",
    justifyContent: "flex-start",
    borderTopWidth: 1,
    borderTopColor: "#d0d0d0",
    paddingTop: 18,
  },
  Tela_Principal_Rodape: {
    width: "88%",
    flex: 1,
    backgroundColor: "#ffffff",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-around",
    borderBottomLeftRadius: 18,
    borderBottomRightRadius: 18,
  },
  Tela_Principal_Titulo: {
    fontSize: 28,
    color: "#111111",
  },
  Tela_Principal_SubTitulo1: {
    fontSize: 18,
    color: "#111111",
  },
  Tela_Principal_SubTitulo2: {
    fontSize: 14,
    color: "#111111",
    marginBottom: 16,
  },
  Tela_Principal_SubTitulo3: {
    fontSize: 22,
    color: "#111111",
    marginBottom: 8,
  },
  Tela_Principal_Imagem: {
    width: 210,
    height: 210,
    resizeMode: "contain",
  },
  Tela_Principal_Botoes: {
    width: 125,
    borderWidth: 2,
    borderColor: "#a00000",
    borderRadius: 20,
    paddingVertical: 4,
    marginTop: 8,
    alignItems: "center",
  },
  Tela_Principal_TextoBotao: {
    color: "#111111",
    fontSize: 12,
  },

  Tela_Carnaval_fundo: {
    flex: 1,
    backgroundColor: "#8b0000",
    padding: 8,
  },
  Tela_FestaJunina_fundo: {
    flex: 1,
    backgroundColor: "#8b0000",
    padding: 8,
  },
  Tela_Halloween_fundo: {
    flex: 1,
    backgroundColor: "#8b0000",
    padding: 8,
  },
  Tela_Carnaval_Area: {
    flex: 1,
    backgroundColor: "#ffffff",
    borderRadius: 18,
    overflow: "hidden",
  },
  Tela_FestaJunina_Area: {
    flex: 1,
    backgroundColor: "#ffffff",
    borderRadius: 18,
    overflow: "hidden",
  },
  Tela_Halloween_Area: {
    flex: 1,
    backgroundColor: "#ffffff",
    borderRadius: 18,
    overflow: "hidden",
  },
  Tela_Tema_Cab: {
    height: 125,
    backgroundColor: "#ffffff",
    borderBottomWidth: 1,
    borderBottomColor: "#777777",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 10,
  },
  Tela_Tema_Corpo: {
    flex: 1,
    backgroundColor: "#ffffff",
    paddingHorizontal: 24,
    paddingTop: 22,
  },
  Tela_Tema_Rodape: {
    height: 28,
    backgroundColor: "#ffffff",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-around",
  },
  Tela_Tema_ImagemCab: {
    width: 100,
    height: 80,
    resizeMode: "contain",
    marginRight: 18,
  },
  Tela_Tema_ImagemTexto: {
    width: 130,
    height: 90,
    resizeMode: "contain",
    alignSelf: "center",
    marginBottom: 12,
  },
  Tela_Tema_ImagemFaixa: {
    width: "100%",
    height: 70,
    resizeMode: "contain",
    marginBottom: 16,
  },
  Tela_Tema_Titulo: {
    color: "#111111",
    fontSize: 26,
    fontWeight: "bold",
  },
  Tela_Tema_Texto: {
    color: "#111111",
    fontSize: 13,
    textAlign: "justify",
    lineHeight: 19,
    marginBottom: 14,
  },
  Texto_Rodape: {
    fontSize: 11,
    color: "#111111",
  },

  Tela_Carnaval_Nome: {
    color: "#8b0000",
    fontSize: 12,
    textAlign: "center",
  },
  Tela_Carnaval_SubTitulo: {
    color: "#8b0000",
    fontSize: 17,
    marginBottom: 12,
  },
  Tela_Carnaval_Destaque: {
    color: "#8b0000",
    fontSize: 18,
    lineHeight: 26,
    marginVertical: 12,
  },

  Tela_FestaJunina_Nome: {
    color: "#8b0000",
    fontSize: 12,
    textAlign: "center",
  },
  Tela_FestaJunina_SubTitulo: {
    color: "#8b0000",
    fontSize: 17,
    marginBottom: 12,
  },
  Tela_FestaJunina_Destaque: {
    color: "#8b0000",
    fontSize: 18,
    lineHeight: 26,
    marginVertical: 12,
  },

  Tela_Halloween_Nome: {
    color: "#8b0000",
    fontSize: 12,
    textAlign: "center",
  },
  Tela_Halloween_SubTitulo: {
    color: "#8b0000",
    fontSize: 17,
    marginBottom: 12,
  },
  Tela_Halloween_Destaque: {
    color: "#8b0000",
    fontSize: 18,
    lineHeight: 26,
    width: 140,
  },
  Tela_Halloween_LinhaImagem: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    marginVertical: 10,
  },
  Tela_Halloween_ImagemMenor: {
    width: 95,
    height: 80,
    resizeMode: "contain",
    marginRight: 18,
  },
});

export { estilos };
