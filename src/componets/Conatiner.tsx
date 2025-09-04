import React, { Children, useState } from 'react'
import dataFolder from '../api/data.json'

type DataFolder={
     id:number,
    title:string,
    isFolder:boolean,
    children?:DataFolder[]

}
type ListProps={
    data:any,
    setData:(data:any)=>void
}


export const List=({data,setData}:ListProps)=>{

    const [active,setActive]=useState<Record<string,boolean>>({})

    
  

    const addNewNode=(id:number|string)=>{
       
        const nameFileOrFolder=prompt('Type name')
         
        function updateData(node:DataFolder[]){
            return  node?.map((item)=>{
                if(item?.id==id){
                    console.log(item?.children ?? [])

                    return {
                        ...item,
                        children:[
                           ...(item?.children ??[]),
                             
                            {id:Date.now().toString(), 
                            title:nameFileOrFolder ?? Date.now().toString(),
                            isFolder:false,
                            
                          },
                        ]
                        

                    }

                }

                if(item?.children && item.isFolder){


                  return  {...item, children:updateData(item?.children)}

                    
                }

                return item

               
                
            })

         }

         setData((pre)=>updateData(pre)) 
    }



    const handleRemove=(id:string|number)=>{
       
        function removeNode(node:DataFolder[]){
            
           return node.filter((item)=>item?.id!==id).map((newItem)=>{
               
             if(newItem?.children){

                return {...newItem,children:removeNode(newItem.children)}
             }
             return newItem

            })


        }

        setData((pre)=>removeNode(pre))

    }

    
    return(
        <div className='folder-container'>
            {data.map((item:DataFolder)=>(
                <div className='folder' key={item?.id}>
                    <div   onClick={()=>setActive((pre)=>{
                            if(item.isFolder){
                                
                              return {...pre,[item.title]:!pre[item.title]}
                            }
                            return {...pre}
                         })}  className={`${active?.[item.title] ?'active':''} title-folder`} >
                        <p  
                        
                         className='item-title' >
                            {item?.title}
                        </p>
                        {item?.isFolder && (
                            <div >
                              {active?.[item.title] ? (
                                  <p >{'^'}</p>
                              ):(
                                 <p className='notActive' >{'^'}</p>
                              )} 

                            </div>
                            
                        )}
                        {item?.isFolder && (
                            <div onClick={()=>addNewNode(item?.id)} className='add'>
                                <p>{'Add'}</p>
                            </div>
                        )}
                       
                            <div onClick={()=>handleRemove(item?.id)} className='remove'>
                                <p>{'Re'}</p>
                            </div>
                    
                    </div>
                   
                    {item?.isFolder && active[item.title] && (
                        <div>
                            <List 
                             data={item?.children}
                             setData={setData}
                             />
                        </div>
                    )}
                </div>
            ))}
        </div>

    )
}
export const Conatiner = () => {

    const [data,setData]=useState(dataFolder)

    console.log(data)
  return (
    <div className='conatiner'>
        <List 
         data={data}
         setData={setData}
         />
    </div>
  )
}
