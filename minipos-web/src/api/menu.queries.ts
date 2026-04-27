import { useQuery } from "@tanstack/react-query";

import { menuApi } from "./menu";

const keys = {
    byRole: (roleId: number) => ["menu", roleId] as const,
};

export function useMenuOptions(roleId: number | null) {
    return useQuery({
        queryKey: roleId === null ? ["menu", "guest"] : keys.byRole(roleId),
        queryFn: () => menuApi.listByRole(roleId as number),
        enabled: roleId !== null,
    });
}
