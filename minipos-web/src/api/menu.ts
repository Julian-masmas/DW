import { http } from "./http";

export type MenuOption = {
    name: string;
    content: string;
};

export const menuApi = {
    listByRole: (roleId: number) => http<MenuOption[]>(`/api/menu/${roleId}`),
};
