type Session = {
  category: string;
  deliveryType: string;
  duration: string;
  startTime: string; 
  endTime: string;   
  id: string;
  moduleLevel: string;
  name: string;
  team: string;
};



export type ApiResponse = {
  date: string;   
  day: string;
  sessions: Session[];
};
