export interface Student {
  id: string;       
  name: string;      
  birthday: string; 
  email: string;
  status: "active" | "inactive";
  role: string[];  
}
