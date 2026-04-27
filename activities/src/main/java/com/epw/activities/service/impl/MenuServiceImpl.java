package com.epw.activities.service.impl;

import java.util.List;
import java.util.Map;

import org.springframework.stereotype.Service;

import com.epw.activities.dto.MenuOptionResponse;
import com.epw.activities.entity.Role;
import com.epw.activities.exception.ResourceNotFoundException;
import com.epw.activities.service.MenuService;

@Service
public class MenuServiceImpl implements MenuService {

    private static final Map<Integer, List<MenuOptionResponse>> MENU_BY_ROLE = Map.of(
            Role.USER.getId(), List.of(
                    new MenuOptionResponse("customers", "Customers"),
                    new MenuOptionResponse("departments", "Departments")),
            Role.ADMIN.getId(), List.of(
                    new MenuOptionResponse("customers", "Customers"),
                    new MenuOptionResponse("departments", "Departments"),
                    new MenuOptionResponse("tmo", "TMO")));

    @Override
    public List<MenuOptionResponse> getMenuByRoleId(Integer roleId) {
        List<MenuOptionResponse> menuOptions = MENU_BY_ROLE.get(roleId);
        if (menuOptions == null) {
            throw new ResourceNotFoundException("No existe un menu configurado para el rol " + roleId);
        }
        return menuOptions;
    }
}
