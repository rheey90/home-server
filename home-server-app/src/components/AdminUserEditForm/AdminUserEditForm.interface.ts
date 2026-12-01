export interface AdminUserEditFormProps {
  id: string;
  isActive: boolean;
  role: string;
  page: number;
  onClose: () => void;
}

export interface RoleOption {
  id: number;
  value: string;
  role: string;
}
