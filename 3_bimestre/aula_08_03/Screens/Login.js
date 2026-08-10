import {View, Text, TextImput, Button, Image } from 'react-native';

export default function Login ({navigation}) {

    return(

        <view>

         <image 
          source={{
            url:
            'https:reactnative.dev/docs/assets/p_cat1.png'
        
          }}

          style={{width: 200,heigth: 200}}
          />

          <text>Digite o seu e-mail</text>

          <textimput placeholder="beltrano@hotmail.com"/>

          <text>Senha</text>
          <textimput placeholder="123@abc"/>
          <Button
          tittle="Entrar"
          onPress={() => navigation.navigate('homne')}/>

          

        </view>
    );
};