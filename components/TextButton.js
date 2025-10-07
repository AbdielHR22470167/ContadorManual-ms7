import { Pressable, StyleSheet, Text, View } from "react-native";

export default function TextButton(props) {
    
    function onTabHandler(){
        props.onTab()
    }

    return (
        <View>
         <Pressable onPress={onTabHandler}>
            <View style={style.buttonContainer}>
                <Text style= {style.textStyle}>
                    {props.title}
                </Text>
            </View>
         </Pressable>

        </View>
    );
    
}

const style = StyleSheet.create({
    buttonContainer: {
        paddingVertical: 8,
        paddingHorizontal: 16,
        backgroundColor: 'green',
    },
   textStyle: {
       color: 'white',
       fontSize: 20,
       fontFamily: ''
   }
});