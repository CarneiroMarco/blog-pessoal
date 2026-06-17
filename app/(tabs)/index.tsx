import { Image } from 'expo-image';
import { Platform, StyleSheet } from 'react-native';
import { Collapsible } from '@/components/ui/collapsible';
import ParallaxScrollView from '@/components/parallax-scroll-view';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Link } from 'expo-router';
import { ExternalLink } from '@/components/external-link';

export default function HomeScreen() {
  return (
    <ParallaxScrollView
      headerBackgroundColor={{ light: '#dca1a1', dark: '#471d1d' }}
      headerImage={
        <Image
          source={require('@/assets/images/Corinthians_simbolo.png')}
          style={styles.reactLogo}
        />
      }>
      <ThemedView style={styles.titleContainer}>   
      <ThemedText type='title'>Bem Vindo ao meu blog</ThemedText>
      </ThemedView>
        
        <Collapsible title="Hobbies">
                <ExternalLink href="https://docs.expo.dev/router/introduction">
                  <ThemedText type="link">Learn more</ThemedText>
                </ExternalLink>
              </Collapsible>
         
             <Collapsible title="Gastronomia">
                <ThemedText>
                  Eu gosto de uma comida mineira bem teperada, um churrasco e uma sobremesa que envolva chocolate
                </ThemedText>
                <ExternalLink href="https://docs.expo.dev/router/introduction">
                  <ThemedText type="link">Learn more</ThemedText>
                </ExternalLink>
              </Collapsible>


              <Collapsible title="Arte">
                <ThemedText>
                   Meu estilo de arte favorito é a música e eu sou uma pessoa bem eclética, escuto desde de rock à pagode e samba
                </ThemedText>
                <ExternalLink href="https://docs.expo.dev/router/introduction">
                  <ThemedText type="link">Learn more</ThemedText>
                </ExternalLink>
              </Collapsible>


            <Collapsible title="Viagens">
                <ThemedText>
                  Sou uma pessoa bem viajada, conheço 5 países, e pode se dizer que é uma paixão minha
                </ThemedText>
                <ExternalLink href="https://docs.expo.dev/router/introduction">
                  <ThemedText type="link">Learn more</ThemedText>
                </ExternalLink>
              </Collapsible>   


              <Collapsible title="Profissão">
                <ThemedText>
                  Meu sonho é ser um empresario na área de mecânica
                </ThemedText>
                <ExternalLink href="https://docs.expo.dev/router/introduction">
                  <ThemedText type="link">Learn more</ThemedText>
                </ExternalLink>
              </Collapsible>   

           
            
    </ParallaxScrollView>
  );
}

const styles = StyleSheet.create({
  titleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  stepContainer: {
    gap: 8,
    marginBottom: 8,
  },
  reactLogo: {
    height: 220,
    width: 290,
    bottom: 0,
    left: 0,
    position: 'absolute',
  },
});
