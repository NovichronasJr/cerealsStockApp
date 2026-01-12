import React,{useState} from "react";
import { View,Text,StyleSheet, Pressable } from "react-native";
import AllItems from './AllItems'
import Stock from './Stock'
import AddItem from './AddItem'


export default function Home(){
    const [view,setView] = useState('items');
    const [data,setData] = useState([
            {id:1004,name:'wheat',stock:10, unit:'kg'},
            {id:1005,name:'rice',stock:10, unit:'kg'},
            {id:1006,name:'pulse',stock:5, unit:'kg'},
            {id:1007,name:'corn',stock:16,unit:'kg'},])

    return (
        <View style={styles.container}>
            <Text style={styles.headText}>Dashboard</Text>
            <View style={styles.buttonContainer}>
                <Pressable style={[styles.pButton,view==='items'?{backgroundColor:'#72C37AFF'}:null]} onPress={()=>{setView('items')}}>
                    <Text style={[styles.buttonText,view==='items'?{color:'white'}:null]} >All items</Text>
                </Pressable>
                <Pressable style={[styles.pButton,view==='stock'?{backgroundColor:'#72C37AFF'}:null]} onPress={()=>{setView('stock')}}>
                    <Text style={[styles.buttonText,view==='stock'?{color:'white'}:null]}>Low stock</Text>
                </Pressable>
                <Pressable style={[styles.pButton,view==='add'?{backgroundColor:'#72C37AFF'}:null]} onPress={()=>{setView('add')}}>
                    <Text style={[styles.buttonText,view==='add'?{color:'white'}:null]}>Create</Text>
                </Pressable>
            </View>
            <View style={{flex:1}}>
                {view === 'items' && <AllItems data={data}/>}
                {view === 'stock' && <Stock data={data.filter((item)=>item.stock<12)}/>}
                {view === 'add' && <AddItem data={data} setdata={setData}/>}
            </View>
        </View>
    )
}

const styles = StyleSheet.create({
    container:{
        width:"100%",
        height:"100%",
        backgroundColor:"#ffffff",
        padding:'4%',
    },

    headText:{
        fontSize:22,
        marginBottom:10,
    },

    pButton:{
        width:100,
        height:50,
        borderColor:'lightblue',
        borderWidth:2,
        borderRadius:10,
        marginVertical:10,
    },

    buttonContainer: {
        width:'83%',
        flexDirection: "row",
        justifyContent: "space-between",
        marginBottom: 10,
      },

    buttonText:{
        fontSize:14,
        color:'green',
        textAlign:'center',
        marginVertical:12
    }


})

