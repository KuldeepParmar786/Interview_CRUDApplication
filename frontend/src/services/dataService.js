import axios from 'axios';

const baseURL='http://localhost:3000';

const getData=async()=>{
    const response=await axios.get(baseURL)
    return response.data
}

const deleteData=async(id)=>{
   axios.delete(id)
}

export default {getData,deleteData}