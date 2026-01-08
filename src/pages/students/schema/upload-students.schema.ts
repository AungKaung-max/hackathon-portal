export type RawStudent = {
  fullName: string;
  email: string;
  phoneNumber: string;
  status: string;
};

/*
"Group A": [
    {
      "fullName": "John Doe",
      "email": "johndoe@gmail.com,
      "phoneNumber": "1234567890",
      "status": "studying"
    },
    {
      "fullName": "Jane Smith",
      "email": "janesmith@gmail.com",
      "phoneNumber": "0987654321",
      "status": "studying"
    }
],
"Groups B": [
    {
      "fullName": "Alice Johnson",
      "email": "alicejohnson@gmail.com",
      "phoneNumber": "1122334455",
      "status": "studying"
    }
],

*/

export type UploadStudentsPayload = {
  groupName: string;
  students: RawStudent[];
};
