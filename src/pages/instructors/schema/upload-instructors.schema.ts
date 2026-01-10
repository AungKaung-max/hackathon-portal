export type RawInstructor = {
  fullName: string;
  position: string;
  description: string;
  phoneNumber: string;
  group: string | null;
};

/*
"Group A": [
    {
      "fullName": "John Smith",
      "position": "Senior Instructor",
      "description": "Experienced in React",
      "phoneNumber": "1234567890"
    },
    {
      "fullName": "Jane Doe",
      "position": "Instructor",
      "description": "Specializes in Backend",
      "phoneNumber": "0987654321"
    }
],
"Group B": [
    {
      "fullName": "Bob Johnson",
      "position": "Lead Instructor",
      "description": "Full stack expert",
      "phoneNumber": "1122334455"
    }
],
*/

export type UploadInstructorsPayload = RawInstructor[];
