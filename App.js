import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, Image } from 'react-native';

export default function App() {
  return (
    <><View style={styles.container}>
      <Text>Victor-Rivero</Text>
      <Text>what i have learned from todays class was how to upload code from typescript to git hub. how we would up load our code would be. first we'd type git init in terminal to initalize a new branch called main, than we'd use git add . to add any files needed, then we'd use git commit -m"file name" to commit the changes, next would be to use git remote add origin to point to git repository, finally we'd use git push -u origin to push the code onto yout github account. </Text>
      <StatusBar style="auto" />
    </View>

    <Image
        source={{
          uri: 'https://static.wikitide.net/deathbattlewiki/d/df/Portrait.giornogiovanna.png'
        }}
        style={styles.image} /></>

  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#87cefa',
    alignItems: 'center',
    justifyContent: 'center',
    alignItems: 'center',
    justifyContent: 'center',
    alignItems: 'center',
    
  },
});

const imagestyles = StyleSheet.create({
  image: {
    width: 200,
    height: 200,
    bordorRadius:m100,
  }
})