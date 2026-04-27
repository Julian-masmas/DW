package com.epw.activities.service;

import java.util.List;

import com.epw.activities.dto.MenuOptionResponse;

public interface MenuService {

    List<MenuOptionResponse> getMenuByRoleId(Integer roleId);
}
