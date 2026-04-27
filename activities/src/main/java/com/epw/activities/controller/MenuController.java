package com.epw.activities.controller;

import java.util.List;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.epw.activities.dto.MenuOptionResponse;
import com.epw.activities.service.MenuService;

@RestController
@RequestMapping("/api/menu")
public class MenuController {

    private final MenuService menuService;

    public MenuController(MenuService menuService) {
        this.menuService = menuService;
    }

    @GetMapping("/{id_rol}")
    public List<MenuOptionResponse> getMenuByRole(@PathVariable("id_rol") Integer roleId) {
        return menuService.getMenuByRoleId(roleId);
    }
}
