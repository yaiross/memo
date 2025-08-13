export interface NewTag {
  title: string;
}

export interface Tag {
  id: number;
  departmentId: number;
  title: string;
  createdAt: Date;
}

export interface UpdateTag {
  title: string;
}