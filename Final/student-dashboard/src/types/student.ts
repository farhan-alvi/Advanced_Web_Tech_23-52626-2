
export interface Course {
  courseName: string;
  color: string;
}

export interface Student {
  name: string;
  id: string;
  avatar: string;
  gpa: number;
  major: string;
  courses: Course[];
}
