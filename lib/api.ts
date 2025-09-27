import { RunResponse } from "@/types/run";
import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:8000", 
});


export const fetchRuns = async (provider?:string,model?:string, query?:string) : Promise<RunResponse[]>=> {
    const params: Record<string,string> ={};
    if (provider) params.provider = provider;
    if (model) params.model = model;
    if (query) params.query = query;

    const response = await api.get("/results", { params });
    return response.data;

};
export const fetchQueries = async (): Promise<string[]> => {
  const response = await api.get("/queries");
  return response.data; 
};
export default api;
