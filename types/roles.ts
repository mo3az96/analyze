export interface Role {
  id: string;
  name: string;
  permissions: string | number;
  users: { img?: string; name: string }[];
  superAdmin: boolean;
  isActive: boolean;
}

export interface RoleCreateModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export interface Permission {
  id: string;
  label: string;
  checked: boolean;
}

export interface PermissionGroup {
  id: string;
  label: string;
  permissions: Permission[];
}