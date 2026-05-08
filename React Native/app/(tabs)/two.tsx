// app/(tabs)/index.tsx

import { WebView } from 'react-native-webview';
import React from 'react';
import {
  View,
  Text,
  Image,
  ScrollView,
  TouchableOpacity,
  Linking,
  StyleSheet,
  StatusBar,
} from 'react-native';
import { useFonts } from 'expo-font';

const HomeScreen = () => {

  const [fontsLoaded] = useFonts({
    Bubblegum: require('@/assets/fonts/Bubblegum.ttf'),
  });

  if (!fontsLoaded) {
    return null;
  }

  const openYouTube = (url: string) => {
    Linking.openURL(url);
  };

  return (
    <View style={styles.background}>
      <StatusBar barStyle="light-content" translucent backgroundColor="#000" />

      {/* Header Principal (o que você quer manter) */}
      <View style={styles.header}>
        <Text style={styles.title}>DJ MARSHMELLO</Text>

        <View style={styles.nav}>
          
          
         
          
        </View>
      </View>

      <ScrollView contentContainerStyle={styles.container}>
        

        {/* Imagem Happier */}
        <TouchableOpacity
          style={styles.imageContainer}
          onPress={() => openYouTube('https://youtu.be/m7Bc3pLyij0')}
        >
         
        </TouchableOpacity>

        

<TouchableOpacity
  onPress={() =>
    Linking.openURL('https://open.spotify.com/intl-pt/album/6opKASPALOkPwCfHvqIS9H?si=gTrkNm_VRAKTRr6Fu9M5Jg')
  }
>
  <Image
    source={require('@/assets/images/Joytime1.png')}
    style={{
      width: 250,
      height: 250,
      borderRadius: 20,
    }}
  />
</TouchableOpacity>



        <Text style={styles.videoTitle}>
          Joytime I - Spotify
        </Text>

        {/* Rodapé */}
        <Text style={styles.footer}>
          -
        </Text>

        <TouchableOpacity
  onPress={() =>
    Linking.openURL('https://open.spotify.com/intl-pt/album/6opKASPALOkPwCfHvqIS9H?si=gTrkNm_VRAKTRr6Fu9M5Jg')
  }
>
  <Image
    source={require('@/assets/images/Joytime2.png')}
    style={{
      width: 250,
      height: 250,
      borderRadius: 20,
    }}
  />
</TouchableOpacity>



        <Text style={styles.videoTitle}>
          Joytime II - Spotify
        </Text>






        <Text style={styles.footer}>
          -
        </Text>

        <TouchableOpacity
  onPress={() =>
    Linking.openURL('https://open.spotify.com/intl-pt/album/662MMKEWOxGXbPXQIcgBlW?si=0R-xW-C5Sdeb05qTlhsNxQ')
  }
>
  <Image
    source={require('@/assets/images/Joytime3.png')}
    style={{
      width: 250,
      height: 250,
      borderRadius: 20,
    }}
  />
</TouchableOpacity>



        <Text style={styles.videoTitle}>
          Joytime III - Spotify
        </Text>


  



      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  background: {
    flex: 1,
    backgroundColor: '#000000',
  },
  header: {
    backgroundColor: '#1C1C1C',        // preto mais escuro / cinza escuro
    paddingVertical: 15,
    paddingHorizontal: 15,
  },
  title: {
    fontFamily: 'Bubblegum',
    fontSize: 36,
    color: '#FFFFFF',
    textAlign: 'center',
    marginBottom: 12,
    textShadowColor: '#000',
    textShadowOffset: { width: 2, height: 2 },
    textShadowRadius: 4,
  },
  nav: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: 14,
  },
  navText: {
    fontFamily: 'Bubblegum',
    fontSize: 16,
    color: '#F0F8FF',
  },
  sectionTitle: {
    fontFamily: 'Bubblegum',
    fontSize: 20,
    color: '#FFFFFF',
    textAlign: 'center',
    marginVertical: 20,
    paddingHorizontal: 20,
  },
  container: {
    alignItems: 'center',
    paddingBottom: 50,
  },
  imageContainer: {
    marginVertical: 10,
  },
  happierImage: {
    width: 220,
    height: 220,
    borderWidth: 4,
    borderColor: '#fff',
    borderRadius: 20,
  },
  videoContainer: {
    marginTop: 25,
    position: 'relative',
  },
  thumbnail: {
    width: 340,
    height: 190,
    borderRadius: 12,
  },
  playButton: {
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: [{ translateX: -30 }, { translateY: -30 }],
    fontSize: 60,
    color: '#fff',
    textShadowColor: 'rgba(0,0,0,0.8)',
    textShadowOffset: { width: 3, height: 3 },
    textShadowRadius: 6,
  },
  videoTitle: {
    fontFamily: 'Bubblegum',
    fontSize: 18,
    color: '#FFFFFF',
    textAlign: 'center',
    marginTop: 15,
    paddingHorizontal: 20,
  },
  footer: {
    fontFamily: 'Bubblegum',
    fontSize: 15,
    color: '#AAAAAA',
    textAlign: 'center',
    marginTop: 70,
  },
});

export default HomeScreen;