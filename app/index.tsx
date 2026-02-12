import React from "react";
import { StyleSheet, Text, TouchableOpacity, View, Image, ScrollView } from "react-native";

const home = () => {
  return (
    <ScrollView style={Styles.body}>
      <View style={Styles.header} >
        <View style={[Styles.headerContent, { backgroundColor: 'darkred', padding: 10 }]} >
          <Image source={require('../assets/images/img-logo.png')} style={{ width: 200, height: 100, marginBottom: 5 }} />
         <View style={Styles.containerBotao} >
          <TouchableOpacity ><Text style={Styles.textoBotao}>Inicio</Text></TouchableOpacity>
          <TouchableOpacity ><Text style={Styles.textoBotao}>Contato</Text></TouchableOpacity> </View>
          <Text style={Styles.title} >Portal de Notícias</Text></View>


        <View style={Styles.main}>
          <Text style={{ marginBottom: 10 }}>Bem-vindo ao Portal de Notícias!</Text>
          <Text style={{ fontWeight: 'bold', fontSize: 18, padding: 10 }}>Ultimas Notícias</Text>
          <View style={Styles.card}>
            <View style={Styles.noticiaPrincipal}>
              <Image source={require('../assets/images/enem.jpeg')} style={{ width: 250, height: 200, borderRadius: 8 }} />
              <Text style={Styles.noticiaTitulo}>EXAME NACIONAL</Text>
              <Text style={Styles.noticiaConteudo}>Gabarito do 2º dia de Enem 2025 é divulgado; veja as questões
                anuladas</Text>
            </View>
          </View>
          
          <View style={Styles.cardsMenores}>

            <View style={Styles.cardEsporte}>

            <View style={Styles.titulo}>ESPORTE</View>
            <Text style={Styles.conteudo}>Quando o Brasil joga de novo? Veja calendário da Seleção até a
              Copa</Text> 
            <Text style={Styles.link}>Veja mais ⮕ </Text>
              </View>
        
               
            <View style={Styles.cardMeioAmbiente}>
            <View style={Styles.titulo}>MEIO AMBIENTE</View>
            <Text style={Styles.conteudo}>Como funciona fundo que quer usar lógica do mercado financeiro para proteger florestas</Text>
            <Text style={Styles.link}>Veja mais ⮕ </Text>
            </View>

            </View>
            </View>
            </View>
          <View style={Styles.footer}>
            <Text style={{ color: 'white', textAlign: 'center' }}>Email Redação: redacao@overbo.com.br | CNPJ: 00.000.000/0001-00 | Telefone: (11) 5555-2025</Text>
            <Text style={{ color: 'white', textAlign: 'center' }}>© 2025 O Verbo. Todos os direitos reservados.</Text>
      </View>

    </ScrollView>

  );
};

const Styles = StyleSheet.create({
  body: {
    flex: 1,
  },

  header: {
    width: '100%',
  },

  headerContent: {
    alignItems: 'center'
  },
  
  title: {
    color: '#fff',
    fontSize: 24,
    fontWeight: 'bold',
  },

  containerBotao: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: '60%',
    marginBottom: 10,
  },

  textoBotao:{
    color: '#fff',
    fontSize: 16,
    margin:5,
  },

  main: {
    margin: 0,
    flex: 1,
    marginTop: 20,
    alignItems: 'center',
  },

  noticiaPrincipal: {
    marginTop: 10,
    alignItems: 'center',
  },

  card: {
    backgroundColor: '#fff',
    borderRadius: 8,
    shadowColor: '#000', //cor da borda da sombra
    shadowOffset: { width: 0, height: 2 }, // deslocamento da sombra
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 5,
    padding: 10,
    width: 350,
    alignItems: 'center',
  },

  noticiaTitulo: {
    marginTop: 5,
    fontSize: 18,
    fontWeight: 'bold',
  },

  noticiaConteudo: {
    marginTop: 10,
    fontSize: 14,
    textAlign: 'center',
  },

  conteudo: {
    marginTop: 10,
    fontSize: 14,
    textAlign: 'center',
    marginBottom: 10,
  },

  cardEsporte: {
    width: '48%',
    backgroundColor: '#fff',
    borderRadius: 8,
    shadowColor: '#000', //cor da borda da sombra
    shadowOffset: { width: 0, height: 2 }, // deslocamento da sombra
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 5,
    padding: 15,
   
  },

  cardMeioAmbiente: {
    width: '48%',
    backgroundColor: '#fff',
    borderRadius: 8,
    shadowColor: '#000', //cor da borda da sombra
    shadowOffset: { width: 0, height: 2 }, // deslocamento da sombra
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 5,
    padding: 15,
    
  },

  cardsMenores: {
    flexDirection: 'row',     
    justifyContent: 'space-between', // Espaça os cards para as extremidades
    paddingHorizontal: 10,     // Margem nas laterais
    marginTop: 10,             // Espaço em relação ao card de cima
    width: '100%',
  },

  titulo: {
    justifyContent: 'center',
    margin: 10,
    fontSize: 14,
    textAlign: 'center',
    
  },

  link: {
    color: "darkred",
    fontWeight: "bold",
    fontSize: 14,
  },

  footer: {
    marginTop: 20,
    padding: 10,
    alignItems: 'center',
    textAlign: "center",
    backgroundColor: "darkred",
  },
});

export default home;