import { Text, View,StyleSheet,FlatList} from 'react-native'
import React from 'react'


export default function AllItems({data}){
    return(
            <View>
                <View style={[styles.parentView,{marginBottom:5}]}>
                    <Text style={[styles.contentText,{fontWeight:500}]}>name</Text>
                    <Text style={[styles.contentText,{fontWeight:500}]}>stock</Text> 
                </View>
                
                    <FlatList
                        data={data}
                        keyExtractor={(item)=>item.id}
                        renderItem={({item})=>{
                            return (
                                <View style={[styles.parentView,{backgroundColor:item.stock<12?'#FFCCCC':'#D7F6BFFF'}]}>
                                    <Text style={styles.contentText}>{item.name}</Text>
                                    <Text style={styles.contentText}>{item.stock}</Text>
                                </View>
                            )
                        }}
                        contentContainerStyle={{gap:9}}
                        
                    />
            </View>
    )
}

const styles = StyleSheet.create({
    parentView:{
        flexDirection:'row',
        justifyContent:'space-between',
        alignItems:'center',
        paddingHorizontal:12,
        height:40,
        borderRadius:4,
    },

    contentText:{
        fontSize:18,
    }
});