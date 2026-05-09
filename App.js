
import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, Image, ScrollView } from 'react-native';

export default function App() {
  const [loggedIn, setLoggedIn] = useState(false);

  if (!loggedIn) {
    return (
      <View style={{
        flex:1,
        justifyContent:'center',
        alignItems:'center',
        backgroundColor:'#fff'
      }}>
        <Text style={{fontSize:40,fontWeight:'bold'}}>Viora</Text>

        <TextInput
          placeholder="Email"
          style={{
            borderWidth:1,
            width:'80%',
            padding:12,
            marginTop:20,
            borderRadius:10
          }}
        />

        <TextInput
          placeholder="Password"
          secureTextEntry
          style={{
            borderWidth:1,
            width:'80%',
            padding:12,
            marginTop:10,
            borderRadius:10
          }}
        />

        <TouchableOpacity
          onPress={() => setLoggedIn(true)}
          style={{
            backgroundColor:'black',
            padding:15,
            width:'80%',
            marginTop:20,
            borderRadius:10
          }}
        >
          <Text style={{color:'white',textAlign:'center'}}>Log In</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <ScrollView style={{flex:1,backgroundColor:'#fff'}}>
      <View style={{
        flexDirection:'row',
        justifyContent:'space-between',
        padding:20
      }}>
        <Text style={{fontSize:30,fontWeight:'bold'}}>Viora</Text>
        <Text>💬</Text>
      </View>

      <Image
        source={{uri:'https://picsum.photos/500'}}
        style={{width:'100%',height:300}}
      />

      <View style={{padding:15}}>
        <Text style={{fontWeight:'bold'}}>Gautam Chauhan</Text>
        <Text>Welcome to Viora 🚀</Text>
      </View>

      <TouchableOpacity style={{
        margin:20,
        backgroundColor:'black',
        padding:15,
        borderRadius:10
      }}>
        <Text style={{color:'white',textAlign:'center'}}>
          Start Video Call
        </Text>
      </TouchableOpacity>

      <TouchableOpacity style={{
        marginHorizontal:20,
        backgroundColor:'#333',
        padding:15,
        borderRadius:10
      }}>
        <Text style={{color:'white',textAlign:'center'}}>
          Open Chat
        </Text>
      </TouchableOpacity>
    </ScrollView>
  );
}
