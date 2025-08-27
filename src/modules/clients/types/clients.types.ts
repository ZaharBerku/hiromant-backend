//@IMPORTANT - DON'T USE OPERATORS IN INTERFACES (LIKE ? OR !). THIS WILL CAUSE ISSUES WITH TYPEORM

export interface IClient {
  id: string;
  userId: number;
  userName: string;
  firstName: string;
  lastName: string | null;
  phoneNumber: string;
  photoLeftHandUrl: string | null;
  photoRightHandUrl: string | null;
  dateOfBirthday: string | null;
  createdAt: Date;
  updatedAt: Date;
}
