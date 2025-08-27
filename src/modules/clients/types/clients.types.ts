export interface IClient {
  id: number;
  userId: number;
  userName: string;
  firstName: string;
  lastName: string | null;
  phoneNumber: string;
  photoLeftHand: string | null;
  photoRightHand: string | null;
  dateOfBirthday: string | null;
  createdAt: Date;
  updatedAt: Date;
}
