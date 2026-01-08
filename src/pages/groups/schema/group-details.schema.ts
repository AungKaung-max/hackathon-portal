export type Student = {
  id: string;
  fullName: string;
  base64: string | null;
  email: string;
  phoneNumber: string;
  status: string;
  imageName: string | null;
};

export type Teacher = {
  id: string;
  fullName: string;
  position: string;
  description: string;
  base64: string | null;
  imageName: string | null;
};

export type GetGroupByIdResponse = {
  id: string;
  name: string;
  students: Student[];
  teachers: Teacher[];
};
