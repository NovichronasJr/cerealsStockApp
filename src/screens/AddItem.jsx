import { Text, View, TextInput, StyleSheet, Pressable,FlatList } from 'react-native';
import React, { useState } from 'react';

export default function AddItem({ data,setdata}) {
  const [name, setName] = useState('');
  const [stock, setStock] = useState('');
  const [edit,setEdit] = useState(false);
  const [editId,setEditId] = useState(null);
    function handlePress(){
        if(name !== '' && stock !== '' && !edit)
        {
            const size = data.length
            const last_obj = data.sort((a,b)=>a.id-b.id)[size-1]
            const last_id = last_obj.id;
            setdata([...data,{id:last_id+1,name,stock:parseInt(stock,10),unit:'kg'}])
            setName('')
            setStock('')
        }
        else if(name !== '' && stock !== '' && edit)
        {
            setdata(data.map((item)=>(
                item.id === editId?{...item,name,stock}:item
            )))
            setName('')
            setStock('')
            setEditId(null)
            setEdit(false)
        }
    }

    function handleDelete(id){
        const new_data = data.filter((item)=>item.id!=id)
        setdata(new_data);
    }

    function handleEdit(id){
        const obj = data.find((item)=>item.id===id)
        setName(obj.name)
        setStock(String(obj.stock))
        setEditId(id);
        setEdit(true);
    }

  return (
    <View>
      <TextInput
        placeholder="eg.rice.."
        style={styles.input}
        value={name}
        onChangeText={e => setName(e)}
        inputMode="text"
      />
      <TextInput
        placeholder="eg.20"
        style={styles.input}
        value={stock}
        onChangeText={e => setStock(e)}
        keyboardType="numeric"
      />

      <Pressable style={styles.btn} onPress={()=>handlePress()}>
        <Text style={styles.btnText}>{!edit?"Add item":"Apply"}</Text>
      </Pressable>

      <View>
        <View style={[styles.parentView, { marginBottom: 5, justifyContent:'center'}]}>
          <Text style={{fontWeight:500,fontSize:17,textDecorationLine:'underline'}}>In stock items</Text>
        </View>

        <FlatList
          data={data}
          keyExtractor={item => item.id}
          renderItem={({ item }) => {
            return (
              <View
                style={[
                  styles.parentView,
                  {
                    backgroundColor: item.stock < 12 ? '#FFCCCC' : '#D7F6BFFF',
                  },
                ]}
              >
                <View style={{width:60}}><Text style={styles.contentText}>{item.name}</Text></View>
                <Text style={styles.contentText}>{item.stock}</Text>
                <View  style={{flexDirection:'row',gap:16}}>
                    <Pressable onPress={()=>handleEdit(item.id)}>
                        <Text style={{fontSize:16,fontWeight:500}}>Edit</Text>
                    </Pressable>
                    <Pressable onPress={()=>handleDelete(item.id)}>
                        <Text style={{fontSize:16,fontWeight:500}}>Delete</Text>
                    </Pressable>
                </View>
              </View>
            );
          }}
          contentContainerStyle={{ gap: 9 }}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  input: {
    borderWidth: 1,
    padding: 14,
    borderRadius: 4,
    borderColor: '#72C37AFF',
    marginTop: 14,
  },
  btn: {
    justifyContent: 'center',
    alignItems: 'center',
    width: 100,
    height: 45,
    backgroundColor: '#CABFEEFF',
    marginVertical: 13,
    borderRadius: 9,
  },
  btnText: {
    fontSize: 14,
    fontWeight: 500,
  },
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
