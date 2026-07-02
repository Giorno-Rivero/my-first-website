import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, Image } from 'react-native';

export default function App() {
  return (
    <><View style={styles.container}>
      <Text>Victor-Rivero</Text>
      <Text>what i have learned from todays class was how to upload code from typescript to git hub. how we would up load our code would be. first we'd type git init in terminal to initalize a new branch called main, than we'd use git add . to add any files needed, then we'd use git commit -m"file name" to commit the changes, next would be to use git remote add origin to point to git repository, finally we'd use git push -u origin to push the code onto yout github account. </Text>
      {/* 1. move text to align with image */}
      <Text style={paragraphstyles.paragraph}>The character i choose is giorno giovanna, as he is my favorite character from JoJos Bizarre Adventure. his dream is to overthrow an corrupt italian mafia gang and to reorganize it to protect the innocent, his stand name is gold experience which can give inorganic objects into living organisms</Text>
      <StatusBar style="auto" />
    </View>

    <Image
        source={{
          uri: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRdrCereJ39-YVtTqW5eJXnv42OfvsbSpKgs9MB2H_Xpw&s=10'
        }}
        style={imagestyles.image} 
    /></>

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
    width: 150,
    height: 150,
    borderRadius: 100,
  }
})

const paragraphstyles = StyleSheet.create({
  paragraph: {
    fontSize: 15,
    textAlign: 'center',
    padding: 30,
  }
})